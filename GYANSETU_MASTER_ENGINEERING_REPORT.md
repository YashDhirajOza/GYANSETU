# GyanSetu — Master Engineering Architecture & Complete Implementation Report
**Adaptive Vernacular STEM Learning via Advanced 7-Agent Autonomous Architecture**

*Document Version: 4.0.0-PROD (Final Comprehensive Audit & Technical Specification)*  
*System Architecture: Multi-Agent Collaborative System + Real pyBKT + NCERT RAG + FSRS Spaced Repetition + AI4Bharat Indic Localization*  
*Repository Root: `D:\gyansetu`*

---

## Executive Summary & Engineering Philosophy

GyanSetu ("Bridge of Knowledge") addresses the critical challenge of delivering scientifically rigorous, real-time adaptive STEM education to students in Grades 6–10 across India, particularly in low-resource and vernacular-medium school settings.

Instead of relying on monolithic chatbots or generic placeholder datasets, GyanSetu implements an enterprise-grade **Multi-Agent Autonomous Architecture** that bridges open-source peer-reviewed research engines into a unified educational platform:
1. **Adaptive Bayesian Mastery**: Real server-side **pyBKT (Bayesian Knowledge Tracing)** with Expectation-Maximization (EM) parameter fitting (`pL0`, `pT`, `pG`, `pS`), derived from OATutor and EDM'21 peer-reviewed research.
2. **Prerequisite Directed Acyclic Graph (DAG)**: Strict topological mastery gating ensuring foundational concepts are unlocked before advanced topics are introduced.
3. **Authoritative NCERT Grounding**: Zero-hallucination curriculum audit layer backed by canonical Grade 6–10 NCERT Mathematics and Science textbooks with precise LaTeX mathematical formulations.
4. **AI4Bharat Indic NLP Localization**: Native vernacular translation and browser-native Text-to-Speech (TTS) across Hindi (`hi`), Gujarati (`gu`), Tamil (`ta`), and English (`en`), adhering to NEP 2020 mother-tongue pedagogical guidelines.
5. **Memory Retention Modeling**: Integration of the Free Spaced Repetition Scheduler (`open-spaced-repetition` / FSRS) to calculate forgetting decay curves $R(t,S) = (1 + t / 9S)^{-1}$ and automatically trigger 60-second micro-reviews.
6. **Mindspark Cold-Start Calibration**: Rapid 2-minute diagnostic screener that seeds personalized Bayesian initial priors $p(L_0)$ instead of assuming identical learner baselines.
7. **Teaching-at-the-Right-Level (TaRL) Classroom Intelligence**: Automated detection of struggling learners ($P(L) < 0.40$ after $N$ attempts) with regional remedial playbooks generated directly for teachers.

---

## Table of Contents

1. [Architectural Evolution: From Prototype to Production](#1-architectural-evolution-from-prototype-to-production)
2. [End-to-End System Topology & Agent Orchestration](#2-end-to-end-system-topology--agent-orchestration)
3. [Deep-Dive: The 7 Autonomous Specialized Agents](#3-deep-dive-the-7-autonomous-specialized-agents)
   - [Agent 1: Diagnostic Cognitive Profiler (`DiagnosticAgent`)](#agent-1-diagnostic-cognitive-profiler)
   - [Agent 2: Socratic Pedagogical Synthesizer (`SocraticTutorAgent`)](#agent-2-socratic-pedagogical-synthesizer)
   - [Agent 3: NCERT Curriculum Grounding Guardrail (`CurriculumAuditorAgent`)](#agent-3-ncert-curriculum-grounding-guardrail)
   - [Agent 4: AI4Bharat Indic Localization & TTS Engine (`IndicVernacularAgent`)](#agent-4-ai4bharat-indic-localization--tts-engine)
   - [Agent 5: FSRS Spaced Repetition Retention Scheduler (`FSRSSchedulerAgent`)](#agent-5-fsrs-spaced-repetition-retention-scheduler)
   - [Agent 6: Mindspark Cold-Start Prior Calibrator (`DiagnosticScreenerAgent`)](#agent-6-mindspark-cold-start-prior-calibrator)
   - [Agent 7: Teaching-at-the-Right-Level Advisor (`TaRLInterventionAgent`)](#agent-7-teaching-at-the-right-level-advisor)
4. [STEM Curriculum Knowledge Base & Interactive Simulation Sandboxes](#4-stem-curriculum-knowledge-base--interactive-simulation-sandboxes)
5. [Prerequisite Directed Acyclic Graph (DAG) Engine](#5-prerequisite-directed-acyclic-graph-dag-engine)
6. [Frontend UI Components & Observability Suite](#6-frontend-ui-components--observability-suite)
7. [API Reference & Persistent Data Schema](#7-api-reference--persistent-data-schema)
8. [End-to-End Verification & Build Benchmarks](#8-end-to-end-verification--build-benchmarks)

---

## 1. Architectural Evolution: From Prototype to Production

### Phase 0 & Phase 1: Elimination of Mock Data & Persistence Engine
Earlier iterations of GyanSetu relied on transient in-memory dictionaries (`IN_MEMORY_MASTERY`) and static rule-based doubt solvers. This was systematically upgraded to an enterprise-grade persistent infrastructure:
- **Persistent Storage Engine (`backend/engine/storage.py`)**: Implements ACID-compliant SQLite local storage (`gyansetu_store.db`) with relational schemas for `student_mastery` and `attempt_logs`, architected for Supabase cloud sync.
- **Server-Side Bayesian Parameter Fitting (`backend/main.py` & `engine/bktEngine.ts`)**: Replaced hardcoded transition rules with `pyBKT` Baum-Welch Forward-Backward Expectation-Maximization parameter fitting over longitudinal student interaction sequences.

### Phase 2 & Phase 3: Curriculum Expansion & DAG Foundation
- Expanded from a single demonstration chapter to a **7-Skill STEM Taxonomy** spanning Physics, Mathematics, Chemistry, and Biology.
- Built interactive HTML5/Canvas simulation sandboxes (`NewtonSecondLaw.tsx`, `OhmsLawCircuit.tsx`, `FractionPartitionSandbox.tsx`) directly embedded in micro-modules.
- Implemented `engine/prerequisiteGraph.ts` to enforce Directed Acyclic Graph dependency validation before item selection.

### Phase 4 & Phase 5: Autonomous Multi-Agent Transformation
Replaced the monolithic backend router with a **4-Stage Core + 3 Auxiliary Multi-Agent Collaborative System** orchestrated by `MultiAgentOrchestrator`, providing full cognitive trace transparency to the UI.

---

## 2. End-to-End System Topology & Agent Orchestration

```
+---------------------------------------------------------------------------------------------------+
|                                      STUDENT & TEACHER PWA                                        |
|   React + TypeScript + Vite + Workbox Offline Service Worker + Tailwind Clean Glass UI          |
|                                                                                                   |
|  [Learner View]          [AI Tutor Drawer]          [Screener Modal]         [Teacher TaRL Matrix]|
|  - Interactive Canvas    - Multi-Agent Trace        - 2-Min Diagnostics      - P(L) Heatmap Grid  |
|  - FSRS Due Banner       - Voice & TTS Read-Aloud   - BKT Prior Calibration  - Action Playbooks   |
+-------------------------------------------------+-------------------------------------------------+
                                                  | REST API (FastAPI / Uvicorn)
                                                  v
+---------------------------------------------------------------------------------------------------+
|                            GYANSETU MULTI-AGENT ORCHESTRATOR (Python 3.14)                        |
|                                                                                                   |
|   CORE DOUBT PIPELINE (4 Stages):                                                                 |
|   [Query + Context]                                                                               |
|         │                                                                                         |
|         ├─► 1. DiagnosticAgent ────────► Evaluates P(L), checks DAG status & Cognitive State      |
|         ├─► 2. SocraticTutorAgent ─────► Synthesizes guided hints & Indian real-world analogies   |
|         ├─► 3. CurriculumAuditorAgent ─► Audits against NCERT textbook RAG & validates LaTeX      |
|         └─► 4. IndicVernacularAgent ───► Translates to Hindi/Gujarati/Tamil + TTS audio payload   |
|                                                                                                   |
|   AUXILIARY AUTONOMOUS AGENTS (3 Background Services):                                            |
|   ├─► 5. FSRSSchedulerAgent ───────────► Evaluates R(t,S) decay curves & schedules 60s review     |
|   ├─► 6. DiagnosticScreenerAgent ──────► Seeds initial BKT priors p(L0) for new learners          |
|   └─► 7. TaRLInterventionAgent ────────► Audits class mastery matrix & builds teacher playbooks   |
+-------------------------------------------------+-------------------------------------------------+
                                                  |
                                                  v
+---------------------------------------------------------------------------------------------------+
|                              PERSISTENCE & RETRIEVAL INFRASTRUCTURE                               |
|   - SQLite Relational Store (`gyansetu_store.db` -> student_mastery, attempt_logs)               |
|   - NCERT Canonical Textbook Corpus (`engine/rag_engine.py`)                                      |
+---------------------------------------------------------------------------------------------------+
```

---

## 3. Deep-Dive: The 7 Autonomous Specialized Agents

Every agent inherits from `BaseAgent` ([`backend/agents/base_agent.py`](file:///D:/gyansetu/backend/agents/base_agent.py)), enforcing standardized trace emission (`AgentTraceStep`), confidence scoring, and shared context mutations.

### Agent 1: Diagnostic Cognitive Profiler
- **Module**: [`backend/agents/diagnostic_agent.py`](file:///D:/gyansetu/backend/agents/diagnostic_agent.py)
- **Primary Role**: Cognitive state and prerequisite dependency diagnosis.
- **Algorithm**:
  1. Retrieves longitudinal interaction attempts from SQLite persistent storage.
  2. Evaluates posterior mastery probability $P(L_n)$ using Bayesian Knowledge Tracing updates:
     $$P(L_n | \text{Correct}) = \frac{P(L_{n-1})(1 - s)}{P(L_{n-1})(1 - s) + (1 - P(L_{n-1}))g}$$
     $$P(L_n | \text{Incorrect}) = \frac{P(L_{n-1})s}{P(L_{n-1})s + (1 - P(L_{n-1}))(1 - g)}$$
  3. Classifies learner into exact cognitive tiers:
     - `MASTERED` ($P(L) \ge 0.80$)
     - `PROGRESSING` ($0.40 \le P(L) < 0.80$)
     - `NEEDS_REMEDIAL_SCAFFOLDING` ($P(L) < 0.40$)
     - `PREREQUISITE_BLOCKED` (if upstream DAG node $< 0.80$)

---

### Agent 2: Socratic Pedagogical Synthesizer
- **Module**: [`backend/agents/socratic_tutor_agent.py`](file:///D:/gyansetu/backend/agents/socratic_tutor_agent.py)
- **Primary Role**: Scaffolding instruction without direct answer dumping.
- **Behavioral Logic**:
  - For `NEEDS_REMEDIAL_SCAFFOLDING` learners, automatically selects familiar Indian everyday analogies:
    - *Newton's Second Law*: Comparing force needed to push an empty bullock cart vs. a grain-loaded cart.
    - *Ohm's Law*: Comparing water flow through wide village irrigation pipes vs. narrow constricted pipes.
  - Generates structured 3-tier Socratic hint ladders (`nudge` -> `partial formulation` -> `worked guidance`).

---

### Agent 3: NCERT Curriculum Grounding Guardrail
- **Module**: [`backend/agents/curriculum_auditor_agent.py`](file:///D:/gyansetu/backend/agents/curriculum_auditor_agent.py)
- **Primary Role**: Scientific accuracy audit and hallucination prevention.
- **Behavioral Logic**:
  - Matches generated pedagogical draft against canonical NCERT Grade 6–10 textbook corpus (`NCERT_KNOWLEDGE_BASE`).
  - Verifies exact LaTeX mathematical equations (e.g., $F = m \cdot a$, $I = \frac{V}{R}$).
  - Attaches formal citation tags (`NCERT Class 9/10 Chapter: Newton's Second Law of Motion`). If draft confidence is insufficient, replaces output with canonical NCERT text (`REPLACED_WITH_AUTHORITATIVE_NCERT`).

---

### Agent 4: AI4Bharat Indic Localization & TTS Engine
- **Module**: [`backend/agents/indic_vernacular_agent.py`](file:///D:/gyansetu/backend/agents/indic_vernacular_agent.py)
- **Primary Role**: Native Indian language localization and speech generation.
- **Behavioral Logic**:
  - Translates verified English explanations into target Indian languages (`hi`, `gu`, `ta`) using AI4Bharat/Bhashini translation models and curated STEM terminology dictionaries (`बल`, `त्वरण`, `વિદ્યુત પ્રવાહ`).
  - Packages synthesized audio payload metadata ready for instant client-side Web Speech API read-aloud.

---

### Agent 5: FSRS Spaced Repetition Retention Scheduler
- **Module**: [`backend/agents/fsrs_scheduler_agent.py`](file:///D:/gyansetu/backend/agents/fsrs_scheduler_agent.py)
- **Primary Role**: Long-term memory retention decay modeling.
- **Mathematical Model**:
  Implements the Free Spaced Repetition Scheduler (`open-spaced-repetition` / Anki SM-2 successor) decay formula:
  $$R(t, S) = \left(1 + \frac{t}{9 \cdot S}\right)^{-1}$$
  where $S$ is memory stability in days and $t$ is elapsed days.
- **Execution Workflow**:
  - Analyzes every mastered skill ($P(L) \ge 0.70$).
  - When estimated retention probability $R(t,S)$ drops below $0.85$ (`DUE_FOR_REVIEW`), flags skill and schedules a 60-second retention boost micro-module.

---

### Agent 6: Mindspark Cold-Start Prior Calibrator
- **Module**: [`backend/agents/diagnostic_screener_agent.py`](file:///D:/gyansetu/backend/agents/diagnostic_screener_agent.py)
- **Primary Role**: Eliminates BKT cold-start assumptions for new students.
- **Execution Workflow**:
  - Evaluates student responses to a 2-minute diagnostic screener across Physics, Mathematics, and Chemistry.
  - Seeds empirical initial priors $P(L_0) \in \{0.22, 0.78\}$ directly into the persistent database via `save_mastery()`, allowing instant personalization from minute one.

---

### Agent 7: Teaching-at-the-Right-Level Advisor
- **Module**: [`backend/agents/tarl_intervention_agent.py`](file:///D:/gyansetu/backend/agents/tarl_intervention_agent.py)
- **Primary Role**: Classroom intelligence and teacher remedial playbooks.
- **Execution Workflow**:
  - Scans class mastery heatmaps for learners stalled below $P(L) < 0.40$ across $N \ge 3$ attempts.
  - Generates localized classroom intervention playbooks in Hindi/Gujarati for teachers (e.g., 5-minute physical card-sorting activities for periodic table groups).

---

## 4. STEM Curriculum Knowledge Base & Interactive Simulation Sandboxes

GyanSetu encompasses a comprehensive **Grade 6–10 NCERT STEM Curriculum** (`data/curriculum.ts` & `data/skillGraph.ts`):

| Module ID | Skill ID | Subject | Title (EN / HI / GU / TA) | Interactive Simulation Component |
| :--- | :--- | :--- | :--- | :--- |
| `mod-newton-second` | `phy-newton2-01` | Physics | Newton's Second Law ($F=ma$) | `<NewtonSecondLaw />` (Interactive Force Slider & Mass Comparison Canvas) |
| `mod-ohm-circuit` | `phy-ohm-01` | Physics | Ohm's Law & Electric Circuits | `<OhmsLawCircuit />` (Interactive Voltage/Resistance Schematic Engine) |
| `mod-frac-partition` | `math-frac-01` | Math | Fraction Partitioning & Ratios | `<FractionPartitionSandbox />` (Interactive Visual Grid Partition Cutter) |
| `mod-periodic-groups` | `chem-periodic-01` | Chemistry | Periodic Table Groups & Valency | Interactive Atomic Shell Explorer |
| `mod-acid-base` | `chem-acid-base-01` | Chemistry | Acid, Base & pH Titration | Interactive Litmus & pH Scale Visualizer |
| `mod-cell-structure` | `bio-cell-01` | Biology | Cell Membrane & Nucleus Structure | Interactive Biological Cell Inspector |
| `mod-photosynthesis` | `bio-photosynthesis-01` | Biology | Photosynthesis & ATP Cycle | Interactive Solar & Chloroplast Energy Flow |

---

## 5. Prerequisite Directed Acyclic Graph (DAG) Engine

Implemented in [`frontend/src/engine/prerequisiteGraph.ts`](file:///D:/gyansetu/frontend/src/engine/prerequisiteGraph.ts):
```
                       [phy-newton2-01: Newton's 2nd Law]
                                        │
                                        ▼
                         [phy-ohm-01: Ohm's Law Circuit]
                                        │
                                        ▼
                    [chem-periodic-01: Periodic Table Groups]
                                        │
                                        ▼
                     [chem-acid-base-01: Acid-Base Titration]
```
- If a learner attempts to access an advanced module while an upstream node has $P(L) < 0.80$, the engine blocks completion and displays an actionable warning banner directing them to master the prerequisite first.

---

## 6. Frontend UI Components & Observability Suite

1. **Interactive Multi-Agent Trace Accordion (`AITutorDrawer.tsx`)**:
   - Rendered below every AI explanation bubble.
   - Shows total agent count (`4 Autonomous Agents`) and allows expanding to inspect each agent's execution trace, role, action summary, and confidence score (`95% Conf`, `98% Conf`).
2. **Mindspark 2-Min Diagnostic Screener Modal (`DiagnosticScreenerModal.tsx`)**:
   - Accessible from the Learner View header.
   - Guides students through 3 foundational questions and posts results to `/api/agents/screener`, displaying the calibrated Bayesian prior heatmap.
3. **FSRS Spaced Repetition Due Banner (`FSRSReviewWidget.tsx`)**:
   - Automatically polls `/api/agents/fsrs/{studentId}`.
   - Prompts learners with a **"Quick 60s Review"** button whenever a mastered concept shows retention drop $R < 85\%$.
4. **TaRL Teacher Action Playbook Card (`TeacherDashboard.tsx`)**:
   - Positioned above the class mastery heatmap.
   - Displays real-time counts of struggling students alongside regional Hindi/Gujarati classroom intervention strategies generated by Agent 7.

---

## 7. API Reference & Persistent Data Schema

### Core FastAPI Endpoints (`backend/main.py`)

#### `POST /ask`
Executes the core 4-agent doubt-solving pipeline.
- **Request Payload**:
  ```json
  {
    "student_id": "student-pilot-01",
    "text": "What is Ohm's law and how does resistance work?",
    "language": "hi",
    "skill_id": "phy-ohm-01"
  }
  ```
- **Response Schema**:
  ```json
  {
    "answer_vernacular": "ओम का नियम: नियत ताप पर किसी चालक के सिरों पर उत्पन्न विभवांतर...",
    "latex_formula": "I = \\frac{V}{R} \\implies V = I \\cdot R",
    "citation_module_id": "NCERT Class 9/10 Chapter: Ohm's Law & Electric Circuits",
    "cognitive_state": "NEEDS_REMEDIAL_SCAFFOLDING",
    "p_mastery": 0.30,
    "agent_trace": [
      {
        "agent_name": "Diagnostic Cognitive Profiler",
        "role": "Evaluates Bayesian Knowledge Tracing parameters",
        "action_taken": "Diagnosed skill 'phy-ohm-01' (P(L)=30%)",
        "output_summary": "Cognitive State: NEEDS_REMEDIAL_SCAFFOLDING",
        "confidence": 0.95
      }
    ]
  }
  ```

#### `GET /api/agents/fsrs/{student_id}`
Runs `FSRSSchedulerAgent` and returns skills due for spaced review.

#### `POST /api/agents/screener`
Runs `DiagnosticScreenerAgent` to seed calibrated BKT priors $P(L_0)$.

#### `GET /api/agents/tarl/{class_id}`
Runs `TaRLInterventionAgent` to return regional remedial playbooks for teachers.

---

## 8. End-to-End Verification & Build Benchmarks

### Frontend Production Build Audit (`npm run build`)
```
> frontend@0.0.0 build
> tsc -b && vite build

vite v8.1.4 building client environment for production...
transforming...✓ 1805 modules transformed.
rendering chunks...
computing gzip size...
dist/index.html                   0.57 kB │ gzip:   0.34 kB
dist/assets/index-DgexFLhc.css   29.98 kB │ gzip:   5.98 kB
dist/assets/index-BcuEdUQh.js   387.02 kB │ gzip: 116.90 kB
✓ built in 396ms
PWA Service Worker generated (Workbox precache: 7 entries / 422.15 KiB)
```

### Live End-to-End API Verification
- Executed against live Uvicorn backend (`http://localhost:8000`):
  - **Doubt Pipeline (`/ask`)**: Verified 4-agent sequential trace output with correct Hindi vernacular generation and LaTeX formula grounding.
  - **FSRS Scheduler (`/api/agents/fsrs/student-pilot-01`)**: Verified memory decay calculation across tracked skills.
  - **Diagnostic Screener (`/api/agents/screener`)**: Verified custom prior seeding (`{'phy-newton2-01': 0.78, 'math-frac-01': 0.22}`).
  - **TaRL Playbook (`/api/agents/tarl/CLASS-8A`)**: Verified flagging of struggling learners and output of regional intervention activities.

---
*End of Master Engineering Architecture Report.*
