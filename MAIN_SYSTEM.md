GyanSetu — Adaptive Vernacular STEM Learning
A free / open-source technical blueprint for "Translate & personalize STEM into real-time-adaptive micro-modules"
("GyanSetu" = "bridge of knowledge" — a placeholder name, rename freely. Assumptions stated below so you can adjust fast.)
0. Assumptions & scope (read this first)
You didn't give me grade band, board, or target languages, so I'm anchoring the blueprint on the most common version of this problem statement (it matches the pattern of real SIH/state-hackathon "Education" PS entries almost exactly — vernacular + STEM + rural + adaptive):

* Learners: Grade 6–10, NCERT/state-board Math & Science, government/low-fee schools with patchy connectivity.

* Languages: Hindi + Gujarati as the worked examples throughout (you're in Ahmedabad, and both are top-tier supported in AI4Bharat's stack), architected to extend to all 22 scheduled Indian languages for free.

* Team context: solo/small team, hackathon or post-hackathon MVP, ₹0 infra budget, 24–72 hours to a demo, months to a pilot.

* "Real-time" = mastery is recalculated after every single submitted answer, not in a nightly batch job.

Everything below is built to be forked, not written from scratch — every core piece maps to a real, live, open-source repo.
1. What already exists — the research pass
I searched GitHub and the wider web across five axes (adaptive/personalization engines, vernacular NLP for Indian languages, offline-first ed platforms, knowledge-gap/mastery detection, and micro-learning/retention tooling) and kept re-narrowing until a consistent pattern emerged: nobody has combined these five pieces for Indian-language STEM specifically — but every individual piece already exists, is maintained, and is free. That's the opening.
1.1 Direct precedent (proof the core idea works at scale)
Project What it is Why it matters here Mindspark (Educational Initiatives / EkStep) Deployed-at-scale Indian platform using Bayesian Knowledge Tracing to adapt math + vernacular-language instruction to each child's level via a screening test, then continuous adjustment. Reported in HundrED's innovation database. This is the existence proof: BKT-driven adaptive vernacular learning already improves outcomes in Indian classrooms. It's closed-source/commercial — GyanSetu is the open-source version of this idea.
1.2 Adaptive / personalization engines (open source)
Repo License What to take from it CAHLR/OATutor MIT This is the core fork. A complete Intelligent Tutoring System: React frontend, client-side Bayesian Knowledge Tracing, adaptive item selection ("pick items to master the weakest skill"), hint ladders, skill-tagged content (skillModel.json), deployable to GitHub Pages with zero backend. Peer-reviewed at CHI'23. Comes pre-loaded with an OpenStax-derived algebra content library (Creative Commons) as a working example. CAHLR/pyBKT MIT-style, open Python implementation of BKT + variants (forgetting, item-difficulty, individualized priors) with fit/predict/cross-validate routines. Use this server-side to fit real BKT parameters from your logged interaction data instead of guessing them, and to power the teacher dashboard's mastery numbers. Peer-reviewed at EDM'21. pykt-team/pykt-toolkit Open Benchmark library for 10+ deep-learning knowledge-tracing models (DKT, SAKT, simpleKT, DIMKT...). Not for v1 — this is your v2 upgrade path once you've logged enough interactions that a neural model would out-perform BKT. mwasifanwar/eduadapt-ai Open Reinforcement-learning-based path recommendation using performance + engagement signals. Reference architecture for a v3 "optimal path" layer on top of BKT mastery scores.
1.3 Vernacular / Indian-language AI (open source)
Repo / Service License What to take from it AI4Bharat/IndicTrans2 MIT (models + data) This is the localization backbone. Open-source NMT covering all 22 scheduled Indian languages, built by IIT Madras with MeitY backing. Handles English↔Indic and Indic↔Indic. This is what turns one English micro-module into Hindi, Gujarati, Tamil, Bengali... for free. AI4Bharat's wider stack (github.com/AI4Bharat) Mostly Apache-2.0/MIT IndicTTS / Parler-TTS Indic fine-tunes (text→speech, for non-readers or read-aloud mode), IndicASR / IndicConformer / IndicWav2Vec + fine-tuned Whisper (speech→text, for voice-based answers/doubts), IndicXlit (transliteration — lets a student type in Latin script and get proper Devanagari/Gujarati script), IndicLID (auto-detects which of 22 languages the student is typing in). Bhashini (API docs) Government of India, National Language Translation Mission A free, hosted API gateway in front of the AI4Bharat/ULCA model ecosystem (translation, ASR, TTS, OCR) — pipeline-based REST calls, explicitly positioned as free for PoC/non-commercial use. Means you don't have to self-host the heavy models at all for a demo; call Bhashini directly and only self-host if/when you outgrow the free PoC tier. ksm26/Multilingual-Vernacular-Voicebot-with-RAG Open A smaller project to lift the pipeline shape from: Whisper (ASR) → RAG retrieval → IndicTrans2 → Indic TTS, built for rural/semi-urban India. This is almost exactly the wiring you need for the "ask a doubt in your own language" feature.
1.4 Adjacent full platforms (study, don't self-host — too heavy for a free-tier MVP)
Repo What to borrow (design, not the deployment) learningequality/kolibri Offline-first architecture: devices sync content over local Wi-Fi with no internet needed; a "coach dashboard" pattern for teachers; a content-recommendation engine seeded from OpenStax/CK-12/Khan Academy. Copy the offline-sync philosophy into your PWA design. Sunbird-Ed (EkStep Foundation, MIT) India-specific building-block architecture for multi-language content taxonomies at national scale (powers DIKSHA). Copy the content-tagging/taxonomy model, not the microservice sprawl.
1.5 Micro-learning, retention & content authoring
Repo What to take from it open-spaced-repetition (FSRS — py-fsrs/ts-fsrs) Modern, free, open spaced-repetition scheduler (successor to Anki's SM-2). Use it to resurface a mastered-but-decaying skill as a bonus 60-second micro-module a few days later — this is what makes "micro-module" mean retention, not just short video. H5P Free, open, browser-based authoring tool for drag-and-drop interactive content (embeds, quizzes, branching scenarios). Optional: gives non-coder teachers a way to add new micro-modules without touching your JSON schema. bhavyabb/PersonifAI Reference for AI-generated personalized quizzes with multilingual TTS output and 4-bit-quantized local LLMs (keeps inference cheap). Good pattern for auto-generating extra practice items at a target difficulty once your seed content bank runs low. Open-TutorAi/open-tutor-ai-CE RAG-engine reference (retrieval + relevance scoring + contextual fusion over a curated textbook corpus) for the "ask a doubt" chatbot layer.
The synthesis: OATutor gives you the adaptive frontend+BKT skeleton for free. AI4Bharat/Bhashini gives you the vernacular layer for free. pyBKT gives you the server-side mastery math for free. FSRS gives you retention for free. Nobody has wired these four together for Indian-language STEM — that gap is GyanSetu.
2. System overview
One-line pitch: Fork a peer-reviewed, MIT-licensed adaptive tutoring engine, swap its content pipeline for NCERT-aligned micro-modules machine-translated (and voiced) into Indian languages, and let a Bayesian mastery model choose — after every single answer — exactly which 4-minute module a student sees next.
The diagram above shows the six-block shape: a student PWA talks to a backend API, which fans out to an adaptive engine (mastery tracking) and a vernacular AI layer (translate/speak/listen), both writing into one shared Postgres data layer that also feeds a teacher dashboard.
2.1 The real-time adaptive loop (the heart of the problem statement)

```
Student attempts a micro-item
        │
        ▼
Response logged (correct/incorrect, latency, hint-uses)
        │
        ▼
BKT update for that skill:
   p(mastery | correct)   = p(L)(1−slip) / [p(L)(1−slip) + (1−p(L))·guess]
   p(mastery | incorrect) = p(L)·slip    / [p(L)·slip    + (1−p(L))·(1−guess)]
   p(mastery_next)        = p(mastery|obs) + (1 − p(mastery|obs)) × p(transit)
        │
        ▼
  mastery ≥ 0.95? ──yes──▶ mark skill mastered → advance to next skill in unit
        │no
        ▼
  Pick next item: lowest-mastery skill in current unit →
  same-difficulty retry, OR step up the hint ladder, OR
  switch modality (text explainer → audio explainer) if 2 consecutive misses
        │
        ▼
  Still <0.4 mastery after N attempts? ──▶ flag on teacher dashboard
                                            ("needs targeted intervention" —
                                             the Teaching-at-the-Right-Level pattern)
```

This is standard Bayesian Knowledge Tracing (Corbett & Anderson, 1994 — the same model behind Mindspark and Carnegie Learning's Cognitive Tutor). Four parameters per skill: p(L0) initial knowledge, p(T) probability of learning per opportunity, p(G) guess rate, p(S) slip rate. OATutor implements this client-side in JS for instant, offline-capable adaptivity; pyBKT re-fits the real parameters server-side from your logged data so the numbers get more accurate the more the platform is used.
2.2 What makes a unit "micro"
Each module is a single skill, 3–7 minutes, four parts:

1. One concept explainer — short text + a static diagram, with a parallel audio track (Indic TTS) for the same content.

2. 2–4 practice items, difficulty-tagged, each mapped to exactly one skill ID.

3. Instant feedback with a 3-step hint ladder (nudge → partial worked step → full worked solution) — mirrors OATutor's hint-pathway system.

4. A mastery check — the BKT model decides whether the student moves on, repeats, or gets bumped to an easier prerequisite module.

3. Component deep-dive
3.1 Student app (client)

* Stack: React (matches OATutor's codebase directly, minimal rewrite) as a PWA — installable, works offline via a service worker + IndexedDB cache of the last-synced batch of micro-modules and a local BKT state, syncing deltas when connectivity returns (the same "sync when you find Wi-Fi" pattern Kolibri uses for rural deployments).

* Language switcher: persists per-student; every string, hint, and audio track is fetched pre-translated (see §3.3) — never a live translation call in the critical path, to avoid latency/rate-limit risk during a lesson.

* Accessibility: OATutor is already Section 508 compliant — keep that; add font scaling and a high-contrast mode, since low-literacy caregivers/older siblings often co-use the device.

3.2 Adaptive engine (personalization AI)

* v1 (ship this first): Fork OATutor's client-side BKT + adaptive item selector wholesale. Swap skillModel.json for your STEM skill graph (see §4).

* Server-side mirror: pyBKT running in the backend, re-fitting p(L0)/p(T)/p(G)/p(S) per skill from the growing interaction log (nightly job is fine for this — it improves future priors, it doesn't gate the real-time loop). This is what stops the "guess-the-parameters" problem every hackathon BKT demo has.

* v2 (post-MVP): swap in a pyKT-benchmarked deep model (e.g. simpleKT) once you have a few thousand logged interactions — deep KT models need volume BKT doesn't.

3.3 Vernacular AI layer
Pipeline, all free:

```
Authoring (English, from NCERT/OpenStax/OER)
   │
   ▼
IndicTrans2 batch translation (offline job, not live)  ──▶  reviewed by a
   │                                                          human/teacher
   ▼                                                          for STEM-term
Indic TTS (Parler-TTS Indic fine-tune / AI4Bharat IndicTTS)   accuracy before
   │                                                          publishing
   ▼
Stored as static assets per module × per language
(student app never calls translation live — it just fetches the right file)
```

Live calls are reserved for two things where pre-translation doesn't work:

* Voice doubt-solving: Whisper / IndicASR → transcribe → RAG lookup over the translated textbook corpus → answer generation → IndicTrans2 (if answer was generated in English) → Indic TTS. Mirrors ksm26/Multilingual-Vernacular-Voicebot-with-RAG.

* Free-text answer checking in a regional script, where you need transliteration (IndicXlit) or language ID (IndicLID) at answer-submit time.

Route through Bhashini's free government API first (zero self-hosting, built exactly for this), and only stand up your own HF Spaces inference endpoint if you outgrow Bhashini's PoC-tier limits.
3.4 Content + RAG "ask a doubt" layer (stretch goal)
A chat box next to every micro-module: retrieve relevant chunks from the (already-translated) textbook corpus via pgvector similarity search, feed to a free-tier LLM (Gemini Flash or Groq/Llama — see §6), answer in the student's own language and script, cite the specific module it came from. Reference implementation: Open-TutorAi/open-tutor-ai-CE's RAG engine design.
3.5 Engagement & retention layer

* Gamification: streaks, XP, and a class leaderboard — simple custom implementation (a points table + a nightly streak job) is enough; don't over-engineer this for v1.

* Spaced repetition: py-fsrs schedules a short "remember this?" micro-module for any skill whose predicted retention has dropped below a threshold, even after it was marked mastered. This is what separates a personalization app from a retention app.

3.6 Teacher / coach dashboard
A single screen: a skill × student grid, color-coded by mastery probability, sortable by "most students below 0.4 mastery" — directly actionable for the Teaching at the Right Level (TaRL) intervention style Mindspark and Pratham use in Indian classrooms. Read-only against the same Postgres tables the adaptive engine writes to — no separate service needed.
3.7 Backend / API
FastAPI (Python — keeps BKT/pyBKT/RAG code in one language). Core endpoints:
Endpoint Does POST /attempt Log a response, run the BKT update, return updated mastery + next item GET /next-module Given student + unit, return the next micro-module in the current language GET /mastery/{student_id} Full skill-mastery vector (powers dashboard + spaced-repetition scheduler) POST /ask Doubt-solving RAG endpoint (voice or text in) GET /class/{class_id}/heatmap Aggregated mastery grid for the teacher dashboard
3.8 Data layer
Postgres via Supabase — one service gives you the DB, auth, file storage (for audio/image assets), and pgvector (for the RAG corpus) together, so you're not stitching together four free tiers for the data side alone.
4. Data model (core entities)

```
students        (id, name/alias, class_id, preferred_language, created_at)
classes         (id, school_code, grade, board, teacher_id)
skills          (id, subject, unit, name, prerequisite_skill_ids[])
modules         (id, skill_id, difficulty, item_type, base_language)
module_i18n     (module_id, language_code, prompt, hints[], explainer_text,
                 audio_url, script)
attempts        (id, student_id, module_id, correct, latency_ms,
                 hints_used, timestamp)
mastery_state   (student_id, skill_id, p_mastery, p_L0, p_T, p_G, p_S,
                 last_updated)
srs_schedule    (student_id, skill_id, next_review_at, stability)  -- FSRS
```

skills.prerequisite_skill_ids is what turns a flat item bank into a graph — the next-module selector should never offer a skill whose prerequisites aren't yet mastered, which is the actual mechanism behind "adjusts to learning gaps" rather than just "picks harder/easier questions."
5. Tech stack (all free tier)
Layer Choice Why Frontend React (forked from OATutor), PWA via Workbox Reuses a peer-reviewed adaptive engine instead of writing BKT UI from scratch Backend FastAPI (Python) Same language as pyBKT, RAG tooling, and most AI4Bharat inference code Database / Auth / Storage Supabase (Postgres + pgvector) One free tier covers DB, auth, file storage, and the RAG vector store Adaptive model pyBKT (server) + OATutor's client-side BKT Peer-reviewed, not reinvented Translation AI4Bharat IndicTrans2 via Bhashini API (fallback: self-host on HF Spaces) Free, government-backed, 22 languages Speech-to-text Whisper / AI4Bharat IndicASR via Bhashini Free, handles code-switched Indian speech Text-to-speech AI4Bharat IndicTTS / Parler-TTS Indic fine-tune via Bhashini Free, natural-sounding regional voices Doubt-solving LLM Google Gemini Flash (free tier, generous daily quota) primary; Groq Llama (free, very fast) secondary Two independent free tiers = redundancy when one rate-limits Retention scheduling py-fsrs Free, actively maintained, successor to Anki's algorithm CI/CD GitHub Actions Free for public repos
6. Free hosting map
(Free-tier specifics change often — this reflects what's publicly documented in mid-2026; re-check each provider's current limits before you lock in the architecture. One concrete 2026 change worth knowing: Railway no longer offers a real "always free" tier — it's trial-credit/usage-based now, so it's deliberately not in this stack.)
Component Service Free-tier shape Fallback if you outgrow it Student PWA Vercel or Netlify or Cloudflare Pages Permanent free tier for static/frontend hosting Cloudflare Pages (most generous bandwidth) Backend API Render free web service Free, but sleeps after inactivity (cold start ~30–60s) Ping it every 10 min with a free uptime monitor, or move to Hugging Face Spaces (Docker) DB + Auth + Storage + pgvector Supabase free tier ~500 MB DB, 50k MAU; pauses after 7 days idle A weekly cron ping keeps it warm; upgrade at $25/mo only once you have real users ML microservices (if self-hosting IndicTrans2/TTS/ASR) Hugging Face Spaces Free CPU (2 vCPU/16GB) + a daily ZeroGPU quota Prefer calling Bhashini's free API directly first — skip self-hosting entirely for v1 Vernacular API (translation/ASR/TTS) Bhashini government API Free for PoC/non-commercial use Self-host AI4Bharat models on HF Spaces if you need production SLAs Doubt-solving LLM Google Gemini Flash free tier + Groq free tier No card required, daily request caps on each Stack both behind a tiny router so one rate-limiting doesn't stall the demo Large audio/image assets Supabase Storage or Cloudflare R2 Both have workable free egress — Uptime / cron pings UptimeRobot (or a free GitHub Actions scheduled job) Free —
7. Repos to fork — concrete starting commands

```bash
# 1. Adaptive frontend + BKT engine (the spine of the whole app)
git clone --recurse-submodules https://github.com/CAHLR/OATutor.git gyansetu-app
cd gyansetu-app
# → replace src/content-sources/*/skillModel.json with your STEM skill graph
# → replace the content JSON with your NCERT-aligned micro-modules

# 2. Server-side mastery fitting
pip install pybkt

# 3. Translation (only if self-hosting instead of calling Bhashini)
git clone https://github.com/AI4Bharat/IndicTrans2.git
# or: pip install IndicTransToolkit  (HF-compatible wrapper)

# 4. Retention scheduling
pip install fsrs   # py-fsrs

# 5. Reference architecture for the voice-doubt pipeline (read, don't necessarily fork)
# https://github.com/ksm26/Multilingual-Vernacular-Voicebot-with-RAG
```

Integration points that matter most:

* OATutor's skillModel.json becomes your source of truth for the skill graph in §4 — don't maintain two parallel schemas.

* OATutor logs to Firebase by default; swap that adapter for a call to your own FastAPI /attempt endpoint so mastery data lands in your Supabase Postgres instead, where pyBKT and the teacher dashboard can both read it.

* Keep translated content as a sibling module_i18n table/JSON, never a fork of the content repo per language — one skill graph, many language rows.

8. Build roadmap
Phase 0 — Hackathon MVP (24–36 hrs)

* [ ] Fork OATutor, strip to one subject/chapter (e.g. Grade 8 Math → Fractions), ~5 skills, ~20 items.

* [ ] Pre-translate that one chapter into Hindi + Gujarati via IndicTrans2 (batch script, human spot-check the STEM vocabulary).

* [ ] Wire client-side BKT next-item selection (already in OATutor) to the trimmed content.

* [ ] Stand up FastAPI + Supabase; log attempts server-side.

* [ ] Build one teacher dashboard screen: a mastery bar chart for a mock class of ~10 students.

* [ ] Deploy: Vercel (frontend) + Render (API) + Supabase (data). Confirm the language toggle and the "next item adapts after a wrong answer" loop both work live.

Phase 1 — Post-hackathon pilot readiness

* [ ] Audio narration per module (Indic TTS) for non/low-readers.

* [ ] Voice-based doubt-solving (Whisper → RAG → IndicTrans2 → TTS).

* [ ] Offline PWA caching + background sync.

* [ ] Gamification (streaks, XP) + FSRS-driven spaced review.

* [ ] Expand to 2–3 more subjects/chapters and 2 more languages.

Phase 2 — Scale-readiness

* [ ] Swap client-side BKT priors for pyBKT-fitted, data-driven parameters.

* [ ] Evaluate a pykt-toolkit deep-KT model once interaction volume supports it.

* [ ] Human-in-the-loop translation review workflow (flag low-confidence MT for teacher correction).

* [ ] Move off free tiers deliberately (Supabase Pro, dedicated inference) once usage — not hackathon judging — is the constraint.

9. Cost breakdown (proving the ₹0 claim)
Item Monthly cost Ceiling before you'd need to pay Frontend hosting ₹0 Effectively unlimited for a PWA at hackathon/pilot scale Backend hosting ₹0 Cold starts are the only cost — acceptable pre-scale Database/Auth/Storage ₹0 500MB DB / 50k MAU (Supabase free tier) Translation + ASR + TTS ₹0 Bhashini's PoC-tier limits (ample for pilot volumes) Doubt-solving LLM ₹0 Daily request caps on Gemini Flash + Groq, stacked Retention scheduler ₹0 Runs as a library, no hosting cost at all Total ₹0 Real spend only begins at genuine production scale, and even then it's incremental (Supabase Pro ≈$25/mo, HF inference by the minute) — not a rewrite
10. Risks & honest caveats

* Free tiers change without warning. Railway's 2026 shift away from a real free tier is the cautionary example — this stack deliberately avoids anything without a documented permanent free tier, but re-verify before you build.

* Machine translation of STEM terminology can be wrong in ways that matter (a mistranslated "denominator" is worse than an English word left untranslated). Don't ship raw MT for the seed content — batch-translate, then have one teacher/subject-matter reviewer spot-check the STEM vocabulary before publishing each chapter. Keep a lightweight "report a bad translation" button in the app forever, not just at launch.

* Lower-resource regional languages will translate worse than Hindi/Gujarati/Tamil/Bengali/Marathi/Telugu. Launch with the languages IndicTrans2 handles best, expand carefully.

* BKT's cold-start problem: a brand-new student has no history. Use a short diagnostic screener (Mindspark's approach) to seed reasonable p(L0) priors in the first 2 minutes, rather than assuming every student starts identically.

* Cold-start latency, the infra kind: Render's free tier sleeps. A student's first request after a gap can take 30–60 seconds. Show a loading state that explains this rather than looking broken; a cron ping mitigates it but won't eliminate it on the free tier.

* Children's data: avoid collecting anything beyond an anonymized student ID + school/class code. Don't route raw student responses through third-party LLM APIs unless it's the minimum needed for the doubt-solving feature, and prefer Bhashini (government infrastructure) over third-party commercial APIs for anything sensitive.

11. Why this stands out (and how it grows past the hackathon)

* It's not vaporware architecture — OATutor is CHI'23 peer-reviewed, pyBKT is EDM'21 peer-reviewed, AI4Bharat is IIT-Madras/MeitY-backed national infrastructure already running in production (Bhashini, DIKSHA). Judges can verify every claim by clicking a link.

* ₹0 infrastructure cost is also the deployment story, not just a hackathon trick — a state education department or NGO could actually run this at pilot scale without a cloud budget line item.

* True vernacular, not UI translation — content, audio, and doubt-solving all happen in the student's script and language, which is the substance of India's NEP 2020 mother-tongue-instruction emphasis, not a cosmetic language switcher.

* The "combine, don't rebuild" story is the differentiator in the pitch itself: every block in the architecture is a fork of something peer-reviewed or government-backed, wired together in a way nobody has published yet.

12. Appendix — every project referenced

* Mindspark (precedent): https://hundred.org/en/innovations/mindspark-vernacular-personalised-adaptive-learning

* OATutor: https://github.com/CAHLR/OATutor

* pyBKT: https://github.com/CAHLR/pyBKT

* pyKT toolkit: https://github.com/pykt-team/pykt-toolkit

* eduadapt-ai: https://github.com/mwasifanwar/eduadapt-ai

* AI4Bharat (org): https://github.com/AI4Bharat

* IndicTrans2: https://github.com/AI4Bharat/IndicTrans2

* Bhashini: https://bhashini.gov.in · API docs: https://bhashini.gitbook.io/bhashini-apis

* Multilingual Vernacular Voicebot with RAG: https://github.com/ksm26/Multilingual-Vernacular-Voicebot-with-RAG

* Open TutorAI: https://github.com/Open-TutorAi/open-tutor-ai-CE

* PersonifAI: https://github.com/bhavyabb/PersonifAI--generative-AI-for-Education-

* Kolibri: https://github.com/learningequality/kolibri

* Sunbird-Ed: https://github.com/Sunbird-Ed

* FSRS / open-spaced-repetition: https://github.com/open-spaced-repetition

* H5P: https://h5p.org 
