# GyanSetu (ज्ञानसेतु) — Adaptive Vernacular STEM Learning Platform
### Full-Stack Real-Time Production System (Frontend PWA + Python BKT FastAPI Server + Supabase DDL)

**GyanSetu** ("Bridge of Knowledge") translates and personalizes STEM education into interactive micro-modules that adjust to student learning gaps in real time using **Bayesian Knowledge Tracing (BKT)**, **Teaching-at-the-Right-Level (TaRL)** pedagogy, and **Multilingual Vernacular Support** across Indian scheduled languages (`English`, `Hindi - हिन्दी`, `Gujarati - ગુજરાતી`, `Tamil - தமிழ்`).

---

## Directory & Architecture Structure (`D:\gyansetu`)

```
D:\gyansetu\
├── frontend/                  # Modern React 19 + TypeScript + Vite Web Application
│   ├── src/
│   │   ├── components/
│   │   │   ├── simulations/   # Interactive STEM Sandboxes (Newton's 2nd Law, Ohm's Law, Fractions)
│   │   │   ├── AITutorDrawer  # Vernacular AI Doubt Solver with LaTeX formulas
│   │   │   ├── MasteryBar     # Real-time BKT P(L) Posterior probability display
│   │   │   ├── HintLadder     # 3-Stage Scaffolded Hint Ladder (Nudge -> Partial -> Full Solution)
│   │   │   └── TeacherDashboard # Class TaRL Intervention Heatmap Grid
│   │   ├── engine/
│   │   │   ├── bktEngine.ts   # Client-side Corbett & Anderson (1994) BKT Math Engine
│   │   │   ├── moduleSelector # Prerequisite Skill Graph Evaluator
│   │   │   └── speechEngine   # Zero-Cost Native Browser Vernacular TTS Read-Aloud
│   │   ├── data/              # Multilingual Curriculum & STEM Skill Graph
│   │   └── styles/theme.css   # Premium Dark Mode Glassmorphic UI
├── backend/                   # Python FastAPI Server & Server-side BKT Mirror
│   ├── main.py                # REST API endpoints (/attempt, /mastery, /class/heatmap, /ask)
│   ├── engine/bkt.py          # Server-side 4-parameter BKT engine
│   ├── models.py              # Pydantic validation schemas
│   └── requirements.txt       # FastAPI, Uvicorn, pyBKT, Supabase dependencies
├── supabase/
│   └── schema.sql             # Production PostgreSQL DDL Schema + RLS Policies + Seed Data
├── scripts/
│   └── refit_bkt.py           # Nightly pyBKT Model Refitting Script
└── start-all.ps1              # One-click launch script for both Backend & Frontend
```

---

## Key Features Built & Operating

1. **Real-Time Bayesian Knowledge Tracing (BKT)**:
   Implements the 4-parameter Corbett & Anderson equation:
   $$P(L_n | \text{obs}) = \frac{P(L_{n-1}) \cdot P(\text{obs} | L_{n-1})}{P(\text{obs})}, \quad P(L_n) = P(L_n | \text{obs}) + (1 - P(L_n | \text{obs})) \cdot P(T)$$
   Dynamically routes students between remedial simulations, scaffolded practice, and advanced mastery items.

2. **Multilingual Vernacular STEM Curriculum**:
   Full localization across **English**, **Hindi (हिन्दी)**, **Gujarati (ગુજરાતી)**, and **Tamil (தமிழ்)** with KaTeX math formulas and native TTS voice Read-Aloud (`hi-IN`, `gu-IN`, `ta-IN`).

3. **3 Interactive STEM Visual Sandboxes**:
   - **Newton's Second Law Lab**: Interactive sliders for mass ($m$) and applied force ($F$) with real-time vector animation and acceleration calculation ($a = F/m$).
   - **Ohm's Law Circuit Lab**: Live interactive circuit with animated electron velocity, voltage/resistance controls, and glowing bulb feedback ($I = V/R$).
   - **Visual Fraction Partitioning Lab**: Interactive circle slice partitioner for ratios and proportions.

4. **Teaching-at-the-Right-Level (TaRL) Teacher Dashboard**:
   Real-time class heatmap grid flagging students who drop below $P(L) < 0.40$ for immediate 1:1 intervention.

5. **Vernacular AI Doubt Solver Drawer**:
   Interactive RAG assistant grounding student doubts in native languages with LaTeX formula display.

---

## How to Run Locally

### Option 1: One-Click Powershell Launcher
Run the helper script from `D:\gyansetu`:
```powershell
.\start-all.ps1
```

### Option 2: Manual Launch
1. **Start the FastAPI Backend API Server (Port 8000):**
   ```powershell
   cd D:\gyansetu\backend
   pip install -r requirements.txt
   uvicorn main:app --reload --port 8000
   ```

2. **Start the Frontend Web Application (Port 5173):**
   ```powershell
   cd D:\gyansetu\frontend
   npm run dev
   ```
   Open `http://localhost:5173` in your browser.
