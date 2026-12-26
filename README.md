# GyanSetu: a maths and science tutor that knows what you have learned

<p align="center"><img src="docs/screenshot.jpg" alt="Lesson screen for Newton's second law with a mastery bar at 30% and a reminder to review Ohm's law" width="100%"></p>

**GyanSetu** (ज्ञानसेतु, "bridge of knowledge") teaches school maths and science in English, Hindi, Gujarati and Tamil. After every answer it updates one number for each skill: the chance that the student has really learned it. At 80% the next skill opens. Below 50% the student goes back to an easier step. Below 40% the teacher sees a flag.

## The core idea

The method is **Bayesian Knowledge Tracing** (Corbett and Anderson, 1994). It knows that a right answer can be a lucky guess and a wrong one can be a slip.

```mermaid
flowchart LR
    A["Answer"] --> B["Update the<br/>mastery estimate"] --> C{"80% or more?"}
    C -- "yes" --> D["Next skill"]
    C -- "no" --> E["Hint, then the<br/>earlier skill"] --> A
```

## What works

- **7 skills, each with a lab you can play with:** Newton's second law, Ohm's law, fractions, the periodic table, acids and bases, the cell, and photosynthesis
- **Hints in three steps:** a nudge, part of the solution, then the full solution
- **Spaced review:** an FSRS scheduler asks for a 60-second review before a skill is forgotten
- **Teacher view:** a heatmap of the class that marks who needs help with what
- **Ask AI:** a chain of agents checks what the student already knows, asks an LLM on Groq for a Socratic answer, and checks it against the lesson
- **Read aloud:** the browser's own voices, in all four languages
- **Installs as an app** (PWA)

## Run it

Backend, on port 8000:

```bash
cd backend
pip install -r requirements.txt
cp .env.example .env     # optional: a Groq key for Ask AI, Bhashini keys for translation
uvicorn main:app --port 8000
```

Frontend, on port 5173:

```bash
cd frontend
npm install
npm run dev
```

On Windows, `start-all.ps1` starts both. Without the backend the lessons still open, but Ask AI and the teacher heatmap do not work.

Tests for the BKT engine: `bun test frontend/src/engine` (3 tests).

## Inside

| Part | Where |
|---|---|
| BKT in the browser and on the server | `frontend/src/engine/bktEngine.ts`, `backend/engine/bkt.py` |
| Fitting BKT parameters with EM | `backend/engine/pybkt_fitter.py` |
| Agents: diagnosis, screener, FSRS, TaRL, Socratic tutor, language | `backend/agents/` |
| API: `/attempt`, `/mastery`, `/class/{id}/heatmap`, `/ask` and more | `backend/main.py` |
| Database plan for a cloud version | `supabase/schema.sql` |

Progress is saved in a local SQLite file. The cloud database is only used when `SUPABASE_URL` is set. `scripts/refit_bkt.py` prints sample values and does not read real data yet.

## Design notes

[MAIN_SYSTEM.md](MAIN_SYSTEM.md) holds the full blueprint and the research behind it. More: [agent architecture](AGENTIC_AI_ARCHITECTURE.md), [content quality](CONTENT_QUALITY_SYSTEM.md), [deployment](PRODUCTION_DEPLOYMENT.md) and [security checklist](SECURITY_CHECKLIST.md). The plans were written with the help of AI assistants.

---

By [Yash Oza](https://yash-oza.vercel.app), data science student in Ahmedabad · [more projects](https://github.com/YashDhirajOza)
