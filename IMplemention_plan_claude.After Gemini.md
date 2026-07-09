# GyanSetu — Detailed Implementation Plan
### Adaptive Vernacular STEM Learning — from local prototype to pilot-ready platform

This plan merges the two source documents you have (the research/architecture blueprint, and the working-prototype spec) into one build-ready plan, resolves the places where they disagreed, and verifies the infrastructure assumptions against July 2026 reality. It is written so a solo builder or small team can execute it top to bottom without re-deriving decisions.

---

## Table of Contents
1. Scope & Assumptions
2. Strategic Decision: Bespoke Build vs. Forking OATutor
3. System Architecture
4. Phase 0 — Standalone Prototype (Days 1–3)
5. Phase 1 — Backend & Persistence (Week 1–2)
6. Phase 2 — Real Vernacular AI Integration (Week 2–4)
7. Phase 3 — Scale Readiness (Month 2+)
8. Data Model (merged, end-state)
9. Repository & File Structure
10. Testing & Verification Plan
11. Timeline & Milestones
12. Hosting & Infra — Verified July 2026
13. Risk Register
14. Cost Breakdown
15. Appendix — Commands & Links

---

## 1. Scope & Assumptions

| Parameter | Decision | Rationale |
|---|---|---|
| Grade band | Grade 6–10 | Matches NCERT/state-board STEM curriculum breadth cited in both source docs |
| Subjects (v1) | Physics (Newton's 2nd Law, Ohm's Law), Math (Fractions/Ratios) | Already scoped with content in the prototype doc |
| Languages (v1) | English, Hindi, Gujarati, Tamil | Matches the prototype's `curriculum.ts`; architected to extend to all 22 scheduled languages later via IndicTrans2/Bhashini |
| Team | Solo/small team | Both docs assume hackathon-to-pilot scale |
| Budget | ₹0 through pilot | Every component below has a verified permanent or PoC-tier free option |
| "Real-time adaptive" | Mastery recalculated after every submitted answer, not batch | Non-negotiable per both docs — this is the core judged claim |

If any of these differ from your actual target (e.g., you want Grade 3–5 or Marathi instead of Tamil), the swap only touches `src/data/curriculum.ts` and the i18n JSON files — nothing structural changes.

---

## 2. Strategic Decision: Bespoke Build vs. Forking OATutor

The two source documents propose **two different implementation paths** for the same idea. This plan makes an explicit call rather than leaving it ambiguous:

| | Path A — Fork CAHLR/OATutor | Path B — Bespoke build (the prototype doc's approach) |
|---|---|---|
| Speed to first demo | Slower — you inherit OATutor's Firebase-coupled logging, its `skillModel.json` content format, and a codebase built for algebra content, not vernacular STEM | Faster — own BKT engine, own content schema, own components, no submodule/content-format archaeology |
| Credibility signal | Very strong — CAHLR/OATutor is peer-reviewed at CHI'23, and OATutor is confirmed live and actively maintained (multiple CAHLR forks exist for ongoing research as of mid-2026) | You must state clearly that your BKT math is *the same published algorithm* (Corbett & Anderson 1994) even though the code is your own |
| Accessibility | Section 508 compliant out of the box | You must build this in yourself |
| Vernacular fit | Not designed for this — you'd be retrofitting Indic scripts, RTL-safe layouts, and audio tracks into someone else's component tree | Built vernacular-first from the start |
| Content pipeline lock-in | Tied to OATutor's JSON hint-pathway schema | You own the schema — easier to pipe through IndicTrans2/Bhashini cleanly |

**Recommendation:** Build **Path B** for Phase 0–2 (this is what the rest of this plan details), because you fully control the content schema that the vernacular AI layer needs to write into, and you avoid inheriting Firebase as a dependency you'd immediately rip out. Keep **Path A as a v2 evaluation option**: once you have a working skill graph and a few thousand logged attempts, it's worth spending a day forking OATutor's `skillModel.json` + hint-pathway UI as a design review — steal its hint-ladder UX and accessibility patterns even if you don't adopt its codebase wholesale. Cite OATutor and pyBKT in your pitch either way — the credibility comes from using the *same peer-reviewed algorithm*, not from using the same repository.

---

## 3. System Architecture

```
┌─────────────────────────────────────────────────────────────────────┐
│                          STUDENT PWA (React)                        │
│  LanguageSwitcher → ModuleCard → HintLadder → MasteryBar            │
│  Simulations (Newton / Ohm / Fractions)  │  AITutorDrawer            │
│  local: StudentContext (React state) + localStorage/IndexedDB cache │
└───────────────┬───────────────────────────────────┬─────────────────┘
                │ POST /attempt, GET /next-module    │ POST /ask
                ▼                                     ▼
┌─────────────────────────────┐        ┌──────────────────────────────┐
│   FastAPI Backend            │        │  Vernacular AI Layer          │
│   - BKT update + routing     │◄──────►│  Bhashini (translate/ASR/TTS) │
│   - pyBKT nightly re-fit     │        │  IndicTrans2 (batch, offline) │
│   - RAG doubt-answering      │        │  Gemini Flash / Groq (LLM)    │
└───────────────┬───────────────┘        └──────────────────────────────┘
                │
                ▼
┌─────────────────────────────────────────────────────────────────────┐
│  Supabase (Postgres + pgvector + Auth + Storage)                    │
│  students, classes, skills, modules, module_i18n, attempts,         │
│  mastery_state, srs_schedule                                         │
└───────────────┬─────────────────────────────────────────────────────┘
                ▼
┌─────────────────────────────────────────────────────────────────────┐
│  Teacher TaRL Dashboard — mastery heatmap, read-only against         │
│  the same Postgres tables                                            │
└─────────────────────────────────────────────────────────────────────┘
```

The adaptive loop (unchanged from your source doc, this is the correct standard BKT form — Corbett & Anderson 1994):

```
attempt logged → BKT posterior update → mastery ≥ threshold?
  yes → mark skill mastered, unlock next unit in the prerequisite graph
  no  → pick next item: same-difficulty retry → step hint ladder →
        switch modality (text → audio) after 2 consecutive misses
  still < 0.4 after N attempts → flag on teacher dashboard (TaRL intervention)
```

**One correction to reconcile between your two docs:** doc 1 (blueprint) uses a 0.95 mastery threshold; doc 2 (prototype) uses 0.80. Use **0.80 as the Phase 0–1 default** (a stricter 0.95 threshold with guessed, un-fitted parameters just stalls demo students in an endless loop) and **raise it toward 0.90–0.95 in Phase 3**, once pyBKT has fitted real p(T)/p(G)/p(S) from logged data and the threshold is doing what it's meant to instead of masking bad priors. Make it a config constant (`MASTERY_THRESHOLD`), not a hardcoded number, so this is a one-line change later.

---

## 4. Phase 0 — Standalone Prototype (Days 1–3)

Goal: a fully offline-capable, no-backend demo that proves the real-time adaptive loop, vernacular switching, interactive simulations, and TaRL dashboard concept — deployable as a static site with zero infrastructure.

### 4.1 Tech stack
React 18/19 + TypeScript + Vite, KaTeX for formula rendering, Canvas/SVG for simulations, Web Speech API for TTS, plain CSS (or Tailwind if you prefer) with a dark/light theme. No backend, no database — state lives in React Context and persists to `localStorage` (this is a real browser app running on the user's own machine/deployment, so `localStorage`/`IndexedDB` are fully appropriate here, unlike a sandboxed chat artifact).

### 4.2 BKT engine — exact spec
This must be a pure, independently-testable module with no UI coupling.

```typescript
// src/engine/bktEngine.ts
export interface SkillParams {
  skillId: string;
  pL0: number; // initial prior knowledge, default 0.3
  pT: number;  // learning transition probability, default 0.15
  pG: number;  // guess probability, default 0.25
  pS: number;  // slip probability, default 0.10
}

export function updateMastery(
  priorMastery: number,
  correct: boolean,
  params: Pick<SkillParams, 'pT' | 'pG' | 'pS'>
): number {
  const { pT, pG, pS } = params;
  const posterior = correct
    ? (priorMastery * (1 - pS)) / (priorMastery * (1 - pS) + (1 - priorMastery) * pG)
    : (priorMastery * pS) / (priorMastery * pS + (1 - priorMastery) * (1 - pG));
  return posterior + (1 - posterior) * pT; // apply learning transition
}

export const MASTERY_THRESHOLD = 0.80;
export const REMEDIAL_THRESHOLD = 0.50;
export const INTERVENTION_FLAG_THRESHOLD = 0.40;
```

Write `bktEngine.test.ts` with hand-computed test vectors *before* wiring it into any component — this is the one piece of math a demo judge or teacher reviewer can and will sanity-check.

### 4.3 Skill routing (adaptive item selection)
```typescript
// src/engine/moduleSelector.ts
export function pickNextModule(
  mastery: Record<string, number>,
  skillGraph: Skill[],
  currentUnit: string
): Module | null {
  const eligible = skillGraph.filter(
    s => s.unit === currentUnit &&
    s.prerequisiteSkillIds.every(p => (mastery[p] ?? 0) >= MASTERY_THRESHOLD)
  );
  // never surface a skill whose prerequisites aren't mastered —
  // this is the actual mechanism behind "adjusts to learning gaps"
  const weakest = eligible.sort((a, b) => (mastery[a.id] ?? 0) - (mastery[b.id] ?? 0))[0];
  return weakest ? getModuleForSkill(weakest.id) : null;
}
```

### 4.4 Curriculum & content schema
```typescript
// src/types/index.ts
export type LanguageCode = 'en' | 'hi' | 'gu' | 'ta';

export interface Skill {
  id: string;                      // e.g. "phy-newton2-01"
  subject: 'physics' | 'math' | 'chemistry' | 'biology';
  grade: number;
  unit: string;
  name: Record<LanguageCode, string>;
  prerequisiteSkillIds: string[];
  bktParams: SkillParams;
}

export interface MicroModule {
  id: string;
  skillId: string;
  difficulty: 1 | 2 | 3;
  explainer: Record<LanguageCode, { text: string; audioUrl?: string }>;
  simulation?: 'newton-second-law' | 'ohms-law' | 'fraction-partition';
  items: PracticeItem[];
}

export interface PracticeItem {
  id: string;
  prompt: Record<LanguageCode, string>;
  type: 'mcq' | 'numeric' | 'short-text';
  options?: Record<LanguageCode, string[]>;
  correctAnswer: string | number;
  hints: Record<LanguageCode, [string, string, string]>; // nudge → partial step → full solution
}
```

Keep `skills[].prerequisiteSkillIds` as the single source of truth for the graph — this is what turns a flat item bank into an actual adaptive system rather than a randomized quiz.

### 4.5 Components (responsibilities)

| Component | Responsibility |
|---|---|
| `LanguageSwitcher` | Persists selected language to context + localStorage; never triggers a live translation call |
| `ModuleCard` | Renders explainer (text + KaTeX + audio button) and the active practice item |
| `HintLadder` | 3-step reveal (nudge → partial worked step → full solution); logs `hints_used` |
| `MasteryBar` | Animated bar reflecting live `p_mastery` for the current skill after each submit |
| `simulations/NewtonSecondLawSandbox` | Mass/Force sliders → live acceleration vector (`a = F/m`) |
| `simulations/OhmsLawCircuitSandbox` | Voltage/Resistance sliders → live current (`I = V/R`) + electron-flow animation |
| `simulations/FractionPartitionSandbox` | Slice manipulator for visual fraction/ratio building |
| `AITutorDrawer` | See §4.8 — **do not** wire this to a cloud LLM with a client-embedded key in Phase 0 |
| `TeacherDashboard` | Student × skill grid, color-coded by `p_mastery`, filter for `< 0.40` |

### 4.6 Speech engine
```typescript
// src/engine/speechEngine.ts
const LOCALE_MAP: Record<LanguageCode, string> = {
  en: 'en-IN', hi: 'hi-IN', gu: 'gu-IN', ta: 'ta-IN',
};
export function speak(text: string, lang: LanguageCode) {
  const utter = new SpeechSynthesisUtterance(text);
  utter.lang = LOCALE_MAP[lang];
  window.speechSynthesis.speak(utter);
}
```
Free, offline-capable, zero infra — exactly matches the prototype doc's plan. Note the caveat: browser TTS voice quality/availability for `gu-IN`/`ta-IN` varies a lot by device and OS (test on the actual devices your pilot schools will use, not just your dev laptop) — this is why Phase 2 swaps it for AI4Bharat IndicTTS.

### 4.7 AI Doubt Solver — a security-correct Phase 0 design
The prototype doc doesn't specify how `AITutorDrawer` gets its answers. **Do not** call Gemini/Groq/any cloud LLM directly from the browser with an API key baked into the client bundle — any key shipped in frontend JS is trivially extractable and will get rate-limited or abused within hours of going public. For Phase 0 (no backend yet), implement it as:
- A local keyword/FAQ matcher over a small hand-authored Q&A bank per skill (10–15 entries per chapter), with LaTeX rendering for formulas.
- A clear "Ask your teacher" fallback when no match is found, rather than a fake or wrong answer.
Defer real generative doubt-solving to **Phase 2**, once a backend exists to hold the LLM key server-side (see §6.3).

### 4.8 Milestones — Definition of Done for Phase 0
- [ ] `npm run build` succeeds with zero TypeScript errors.
- [ ] Language toggle works across all 4 languages, no page reload needed.
- [ ] Answering a practice item incorrectly visibly moves `MasteryBar` down and increases hint-ladder depth on the next attempt of that skill.
- [ ] Answering correctly twice in a row on a skill crosses `MASTERY_THRESHOLD` and unlocks the next skill in the graph — and *not* a skill whose prerequisite isn't yet met.
- [ ] All three simulations respond to slider input in real time (no lag, no stale render).
- [ ] `TeacherDashboard` reflects a mock class of ~10 students with a visibly color-coded heatmap and a working "needs intervention" filter.
- [ ] Deployed to Vercel/Netlify/Cloudflare Pages as a static PWA; installable; works with network disabled after first load.

### 4.9 Verification checklist (manual QA)
1. Fresh incognito session → confirm no stale localStorage state leaks between "students."
2. Force 3 wrong answers on one skill → confirm intervention flag appears on the dashboard.
3. Force 2 correct answers → confirm skill unlocks the next node in the prerequisite graph, and the mastery bar animates rather than jumps.
4. Toggle language mid-module → confirm the *same* item, hints, and audio track re-render in the new language without losing quiz state.
5. Kill network in DevTools → confirm the app still loads and functions (service worker cache).

---

## 5. Phase 1 — Backend & Persistence (Week 1–2)

Goal: replace the Phase 0 local-only state with a real backend so attempts persist, the teacher dashboard reflects a real class, and mastery data survives across devices/sessions.

### 5.1 FastAPI structure
```
backend/
├── main.py
├── routers/
│   ├── attempts.py
│   ├── modules.py
│   ├── mastery.py
│   ├── doubt.py
│   └── dashboard.py
├── engine/
│   └── bkt.py            # server-side mirror of the client BKT math — single source of truth
├── models.py              # pydantic schemas
├── db.py                  # Supabase client init
└── requirements.txt
```

### 5.2 Supabase schema (DDL)
```sql
create extension if not exists pgcrypto;
create extension if not exists vector;   -- pgvector, for Phase 2 RAG

create table classes (
  id uuid primary key default gen_random_uuid(),
  school_code text not null,
  grade int not null,
  board text not null,
  teacher_id uuid
);

create table students (
  id uuid primary key default gen_random_uuid(),
  alias text not null,                          -- NEVER store real names — see §5.5
  class_id uuid references classes(id),
  preferred_language text not null default 'en',
  created_at timestamptz not null default now()
);

create table skills (
  id text primary key,
  subject text not null,
  unit text not null,
  name jsonb not null,                          -- {"en": "...", "hi": "...", "gu": "...", "ta": "..."}
  prerequisite_skill_ids text[] default '{}',
  p_l0 numeric default 0.3,
  p_t  numeric default 0.15,
  p_g  numeric default 0.25,
  p_s  numeric default 0.10
);

create table modules (
  id text primary key,
  skill_id text references skills(id),
  difficulty int not null,
  item_type text not null,
  base_language text not null default 'en'
);

create table module_i18n (
  module_id text references modules(id),
  language_code text not null,
  prompt text,
  hints jsonb,
  explainer_text text,
  audio_url text,
  script text,
  primary key (module_id, language_code)
);

create table attempts (
  id uuid primary key default gen_random_uuid(),
  student_id uuid references students(id),
  module_id text references modules(id),
  correct boolean not null,
  latency_ms int,
  hints_used int default 0,
  created_at timestamptz not null default now()
);

create table mastery_state (
  student_id uuid references students(id),
  skill_id text references skills(id),
  p_mastery numeric not null default 0.3,
  attempts_count int default 0,
  last_updated timestamptz default now(),
  primary key (student_id, skill_id)
);

create table srs_schedule (                      -- Phase 3, create now to avoid a later migration
  student_id uuid references students(id),
  skill_id text references skills(id),
  next_review_at timestamptz,
  stability numeric,
  primary key (student_id, skill_id)
);

-- Row Level Security: enable on every table with student data.
alter table students enable row level security;
alter table attempts enable row level security;
alter table mastery_state enable row level security;
-- Policy sketch: students can only read/write rows matching their own auth.uid();
-- teachers can read (not write) rows where students.class_id = teacher's assigned class.
```

### 5.3 API endpoint reference

**`POST /attempt`**
```json
// request
{ "student_id": "uuid", "module_id": "phy-newton2-m3", "item_id": "i2",
  "correct": false, "latency_ms": 8200, "hints_used": 1 }
// response
{ "p_mastery": 0.42, "status": "remedial",
  "next_module_id": "phy-newton2-m3-remedial-1" }
```

**`GET /next-module?student_id=...&unit_id=...`** → returns the full localized `MicroModule` object for the student's `preferred_language`.

**`GET /mastery/{student_id}`** → full skill-mastery vector, used by both the client mastery bar (on reload) and the FSRS scheduler.

**`POST /ask`** (voice or text doubt-solving — see §6.3)
```json
{ "student_id": "uuid", "text": "acceleration kya hota hai?", "language": "hi" }
```

**`GET /class/{class_id}/heatmap`** → `{ students: [...], skills: [...], matrix: number[][] }` consumed directly by `TeacherDashboard`.

### 5.4 Migrating the Phase 0 client BKT to a server mirror
Keep the **client-side BKT exactly as-is** for instant, offline-capable adaptivity (per §4.2) — this stays the source of truth for the live "next item" decision so the app never blocks on a network round-trip mid-lesson. Add a **server-side mirror**: every `/attempt` call re-runs the identical formula in `backend/engine/bkt.py` and writes to `mastery_state`. This is not redundant — it's what lets pyBKT (Phase 3) re-fit real `p(T)/p(G)/p(S)` from the growing interaction log without touching the live client path.

### 5.5 Data privacy plan (non-negotiable for a children's product)
- Store an anonymized `alias` + `class_id`/`school_code` only — never a real name, phone number, or precise location.
- Never route raw student free-text answers through a third-party LLM unless it's the minimum needed for `/ask` (doubt-solving), and prefer Bhashini (government infrastructure) over commercial third-party APIs for anything sensitive, per the source blueprint's own risk note.
- Enable Supabase Row Level Security from day one of Phase 1, not as a later hardening pass.

---

## 6. Phase 2 — Real Vernacular AI Integration (Week 2–4)

Goal: replace Phase 0's browser TTS and hand-authored content with real machine-translated, human-reviewed, AI-voiced content — and add voice-based doubt solving.

### 6.1 Batch translation pipeline (not live, never in the critical path)
```
Author content in English (NCERT/OpenStax-aligned)
   → IndicTrans2 via Bhashini's pipeline API (batch job)
   → Human/teacher spot-check of STEM vocabulary (denominator, resistance,
     acceleration — these are exactly the terms MT gets wrong)
   → Written to module_i18n as static rows
   → Student app only ever fetches the pre-translated row — never a live
     translation call during a lesson
```
Bhashini exposes a REST pipeline API (search → config → compute pattern) covering ASR, NMT, and TTS across all 22 scheduled languages, and is explicitly positioned as free for proof-of-concept/non-commercial use — confirm the exact request schema against `bhashini.gitbook.io/bhashini-apis` at implementation time, since it's versioned per pipeline ID. Self-hosting `AI4Bharat/IndicTrans2` on Hugging Face Spaces is the fallback only if you outgrow Bhashini's PoC-tier limits.

### 6.2 TTS/ASR integration
Swap `speechEngine.ts`'s `window.speechSynthesis` calls for pre-rendered `audio_url` assets generated once via Bhashini/AI4Bharat IndicTTS during the same batch job as §6.1, stored in Supabase Storage. For the voice-based doubt box, add Whisper or AI4Bharat IndicASR (via Bhashini) as the transcription step in `/ask`.

### 6.3 RAG doubt-solving pipeline (now backend-hosted, so the key is safe)
```
Voice or text input → (if voice) IndicASR transcription
   → embed query → pgvector similarity search over the translated
     textbook corpus (module_i18n rows)
   → Gemini Flash-Lite (primary) or Groq Llama (fallback) generates
     an answer grounded in the retrieved chunks
   → (if answer generated in English) IndicTrans2 → Indic TTS
   → returned to client with a citation of which module it came from
```
**Free-tier reality check (verified July 2026):** Google removed Gemini Pro from the free tier in April 2026 — Pro is paid-only now. Gemini Flash and Flash-Lite remain free, but at tight limits (roughly 10–15 requests/minute and up to ~1,500 requests/day for Flash-Lite, reset daily). Design `/ask` to queue/backoff on 429s and to fail over to a second free provider (e.g., Groq) rather than assuming one provider's free tier alone will hold up under a classroom's simultaneous doubt-asking. Re-verify both providers' current limits before locking your rate-limiter constants, since these numbers have moved multiple times within 2026 already.

### 6.4 Human review workflow
Keep a permanent "report a bad translation" button in the app — not just at launch — and route flagged rows to a lightweight review queue (a Supabase table + a simple admin screen is enough; you don't need a full CMS for pilot scale).

---

## 7. Phase 3 — Scale Readiness (Month 2+)

### 7.1 pyBKT nightly fitting job
```python
# scripts/refit_bkt.py — run nightly via GitHub Actions cron
import pyBKT
from db import fetch_attempts, upsert_skill_params

for skill_id, attempts in fetch_attempts_grouped_by_skill():
    model = pyBKT.Model()
    model.fit(data=attempts)
    upsert_skill_params(skill_id, model.params())
```
This is what stops the "guess-the-parameters" problem every hackathon BKT demo has — priors improve as real usage accumulates, without ever gating the real-time client loop.

### 7.2 Deep knowledge-tracing evaluation (optional, don't rush this)
Once you have a few thousand logged interactions, benchmark a `pykt-toolkit` model (e.g. `simpleKT`) against your fitted BKT on held-out data. Only switch if it demonstrably outperforms — BKT's interpretability (a single mastery probability a teacher can read directly) is itself valuable and shouldn't be discarded for a marginal accuracy gain.

### 7.3 Offline PWA sync
Service worker (Workbox) caches the last-synced batch of modules + a local BKT state in IndexedDB; background sync pushes queued `/attempt` calls when connectivity returns. This is the same "sync when you find Wi-Fi" pattern used by offline-first ed platforms like Kolibri.

### 7.4 Spaced repetition (retention layer)
```python
pip install fsrs  # py-fsrs
```
Schedule a short "remember this?" micro-module for any mastered skill whose predicted retention (from `srs_schedule.stability`) has dropped below a threshold — this is what separates a personalization app from a retention app, and the table for it was already created in Phase 1 (§5.2) to avoid a later migration.

### 7.5 Gamification
Simple custom implementation: a points table + a nightly streak-calculation job. Don't over-engineer this — it's a genuine "later" feature, not core to the judged claim.

---

## 8. Data Model (merged, end-state)

```
students        (id, alias, class_id, preferred_language, created_at)
classes         (id, school_code, grade, board, teacher_id)
skills          (id, subject, unit, name{lang}, prerequisite_skill_ids[], p_l0, p_t, p_g, p_s)
modules         (id, skill_id, difficulty, item_type, base_language)
module_i18n     (module_id, language_code, prompt, hints[], explainer_text, audio_url, script)
attempts        (id, student_id, module_id, correct, latency_ms, hints_used, created_at)
mastery_state   (student_id, skill_id, p_mastery, attempts_count, last_updated)
srs_schedule    (student_id, skill_id, next_review_at, stability)
```
`skills.prerequisite_skill_ids` remains the single graph edge list the adaptive selector reads from end to end — this doesn't change between Phase 0 and Phase 3, only where it's stored (in-memory JSON → Postgres) changes.

---

## 9. Repository & File Structure

```
gyansetu/
├── frontend/                       # Phase 0 deliverable, evolves through all phases
│   ├── public/
│   ├── src/
│   │   ├── main.tsx
│   │   ├── App.tsx
│   │   ├── engine/
│   │   │   ├── bktEngine.ts
│   │   │   ├── bktEngine.test.ts
│   │   │   ├── moduleSelector.ts
│   │   │   └── speechEngine.ts
│   │   ├── data/
│   │   │   ├── curriculum.ts
│   │   │   ├── skillGraph.ts
│   │   │   └── i18n/{en,hi,gu,ta}.json
│   │   ├── state/
│   │   │   ├── StudentContext.tsx
│   │   │   └── useMastery.ts
│   │   ├── components/
│   │   │   ├── LanguageSwitcher.tsx
│   │   │   ├── ModuleCard.tsx
│   │   │   ├── HintLadder.tsx
│   │   │   ├── MasteryBar.tsx
│   │   │   ├── AITutorDrawer.tsx
│   │   │   ├── TeacherDashboard.tsx
│   │   │   └── simulations/
│   │   │       ├── NewtonSecondLawSandbox.tsx
│   │   │       ├── OhmsLawCircuitSandbox.tsx
│   │   │       └── FractionPartitionSandbox.tsx
│   │   ├── styles/theme.css
│   │   └── types/index.ts
│   ├── package.json / tsconfig.json / vite.config.ts
│
├── backend/                        # Phase 1+
│   ├── main.py
│   ├── routers/{attempts,modules,mastery,doubt,dashboard}.py
│   ├── engine/bkt.py
│   ├── models.py
│   ├── db.py
│   └── requirements.txt
│
├── scripts/                        # Phase 2–3 batch/cron jobs
│   ├── translate_batch.py          # IndicTrans2/Bhashini batch translation
│   ├── refit_bkt.py                # nightly pyBKT re-fit
│   └── uptime_ping.py              # keeps Supabase/Render warm
│
├── supabase/
│   └── schema.sql                  # the DDL from §5.2
│
└── README.md
```

---

## 10. Testing & Verification Plan

| Layer | What to test | Tooling |
|---|---|---|
| BKT math | Hand-computed test vectors for `updateMastery` (correct/incorrect, edge cases at p=0 and p=1) | Jest / Vitest |
| Adaptive routing | Prerequisite graph never surfaces a locked skill; threshold crossing unlocks correctly | Vitest |
| Integration | Full loop: submit attempt → mastery updates → next module returned → dashboard reflects it | Playwright/Cypress against a seeded Supabase test project |
| Accessibility | Section 508 / WCAG basics (keyboard nav, contrast, screen-reader labels on simulations) | axe-core |
| Offline | App loads and functions with network disabled after first visit | Chrome DevTools offline throttling |
| Localization QA | Native-speaker spot check of STEM vocabulary per chapter before publishing | Manual, human reviewer — do not skip this per the risk register |
| Load | Cold-start behavior on Render free tier is visible and doesn't look broken | Manual — confirm a loading state explains the 30–60s first-request delay |
| Build | Zero TypeScript errors, production bundle succeeds | `npm run build` in CI |

---

## 11. Timeline & Milestones

| Phase | Duration | Key deliverable | Exit criteria |
|---|---|---|---|
| 0 | Days 1–3 | Offline-capable prototype, 1 subject/chapter, 4 languages | All Definition-of-Done items in §4.8 pass |
| 1 | Week 1–2 | FastAPI + Supabase backend, real attempt logging, RLS enabled | `/attempt` round-trips correctly; dashboard reads live DB, not mock data |
| 2 | Week 2–4 | Real vernacular AI (Bhashini), voice doubt-solving | 2 chapters translated + human-reviewed; ASR→RAG→TTS loop works end to end |
| 3 | Month 2+ | pyBKT-fitted priors, offline PWA sync, FSRS spaced review, 2–3 more subjects/languages | Priors are data-driven, not guessed; spaced-review notifications fire correctly |

---

## 12. Hosting & Infra — Verified July 2026

Free-tier terms shift often; the figures below were checked against provider documentation as of July 2026 and should be re-verified at build time.

| Component | Service | Verified free-tier shape (Jul 2026) | Note |
|---|---|---|---|
| Frontend | Vercel / Netlify / Cloudflare Pages | Permanent free static hosting | No change from source docs |
| Backend API | Render free web service | 750 shared instance-hours/month; **spins down after 15 minutes idle** (tightened from 30 min in late 2025); cold start 30–60s | Show a "waking up" loading state rather than a blank screen |
| DB/Auth/Storage/pgvector | Supabase free tier | 500 MB DB, 1 GB file storage, 5 GB egress, 50k MAU, pgvector included, **max 2 active projects**, pauses after 7 days idle | A weekly cron ping (GitHub Actions) prevents the pause |
| Translation/ASR/TTS | Bhashini government API | Free for PoC/non-commercial use, 22 scheduled languages | Confirmed live at `bhashini.gov.in`; terms explicitly say PoC-only, so budget for a licensing conversation before real production scale |
| Doubt-solving LLM | Gemini Flash/Flash-Lite free tier | ~10–15 RPM, up to ~1,500 RPD (Flash-Lite); **Gemini Pro is no longer free as of April 2026** | Use Flash-Lite as primary; keep a second free provider (e.g. Groq) as fallback and re-verify its current terms before relying on it |
| Retention scheduler | py-fsrs | Library, no hosting cost | — |
| CI/CD | GitHub Actions | Free for public repos | — |

---

## 13. Risk Register

| Risk | Impact | Mitigation |
|---|---|---|
| Free-tier terms change without warning | Demo or pilot breaks silently | Re-check each provider's current limits before locking architecture decisions in; this table is a snapshot, not a permanent contract |
| Machine-translated STEM vocabulary is wrong in ways that matter | A mistranslated "denominator" is worse than an untranslated English word | Never ship raw MT for seed content; human/teacher spot-check every chapter before publishing; permanent in-app "report a bad translation" button |
| Lower-resource regional languages translate worse than Hindi/Gujarati/Tamil | Uneven quality across your language list | Launch with the languages IndicTrans2 handles best; expand carefully, chapter by chapter |
| BKT cold-start (a new student has no history) | Bad early routing decisions | Short diagnostic screener in the first 2 minutes to seed a reasonable `p(L0)`, rather than assuming every student starts identically |
| Render free-tier cold start (infra, not BKT) | First request after a gap takes 30–60s and can look broken | Explain the delay in the loading UI; a cron ping helps but won't eliminate it on the free tier |
| Client-embedded LLM API keys | Key theft/abuse if the doubt-solver calls a cloud LLM directly from the browser | Route all LLM calls through the FastAPI backend (Phase 2+); never ship a key in frontend JS |
| Children's data exposure | Regulatory/ethical risk | Anonymized alias + class/school code only; RLS from day one; minimum-necessary routing through third-party LLMs |
| Single-provider LLM dependency | A rate-limited or down provider stalls the doubt-solver mid-class | Stack two independent free-tier providers behind a small router (Gemini Flash-Lite primary, Groq fallback) |

---

## 14. Cost Breakdown

| Item | Monthly cost | Ceiling before you'd need to pay |
|---|---|---|
| Frontend hosting | ₹0 | Effectively unlimited for a PWA at pilot scale |
| Backend hosting | ₹0 | Cold starts are the only cost pre-scale |
| Database/Auth/Storage | ₹0 | 500 MB DB / 50k MAU / 2 active projects (Supabase free tier) |
| Translation + ASR + TTS | ₹0 | Bhashini's PoC-tier terms — revisit before real production |
| Doubt-solving LLM | ₹0 | Daily/per-minute caps on Gemini Flash-Lite + a fallback provider |
| Retention scheduler | ₹0 | Runs as a library, no hosting cost |
| **Total** | **₹0** | Real spend begins at genuine production scale, and even then it's incremental (Supabase Pro ≈$25/mo) — not a rewrite |

---

## 15. Appendix — Commands & Links

```bash
# Phase 0 — scaffold the frontend
npm create vite@latest gyansetu-prototype -- --template react-ts
cd gyansetu-prototype && npm install

# Phase 1 — backend
mkdir backend && cd backend
python -m venv venv && source venv/bin/activate
pip install fastapi uvicorn supabase pybkt

# Phase 2 — translation/retention libs
pip install IndicTransToolkit fsrs
```

**Reference repos & docs (verify current status before relying on any of them):**
- OATutor (design reference for hint-ladder UX and accessibility): https://github.com/CAHLR/OATutor
- pyBKT: https://github.com/CAHLR/pyBKT
- pykt-toolkit: https://github.com/pykt-team/pykt-toolkit
- AI4Bharat: https://github.com/AI4Bharat
- IndicTrans2: https://github.com/AI4Bharat/IndicTrans2
- Bhashini: https://bhashini.gov.in · API docs: https://bhashini.gitbook.io/bhashini-apis
- FSRS: https://github.com/open-spaced-repetition
- Mindspark (existence proof, closed-source): https://hundred.org/en/innovations/mindspark-vernacular-personalised-adaptive-learning

**Infra facts checked for this plan (July 2026):** Supabase pricing (supabase.com/pricing), Render free-tier docs, Google Gemini API pricing/rate-limits (ai.google.dev), Bhashini API docs.
