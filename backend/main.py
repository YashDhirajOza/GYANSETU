from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import Response
from datetime import datetime
from typing import Dict, Any, List, Optional
import os
import io
from gtts import gTTS

from models import (
    AttemptRequest,
    AttemptResponse,
    DoubtRequest,
    DoubtResponse,
    MasteryItem,
    HeatmapResponse,
    StudentMasteryRow,
    TTSRequest
)
from engine.bkt import BKTEngine
from llm.groq_client import generate_module_groq
from llm.bhashini_client import translate_text_bhashini

app = FastAPI(
    title="GyanSetu Adaptive Vernacular STEM API",
    description="Real-time BKT, Groq LLM, Bhashini Translation & TaRL Dashboard",
    version="2.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ── In-memory mastery store (upgrades to Supabase when SUPABASE_URL is set) ──
IN_MEMORY_MASTERY: Dict[str, Dict[str, Dict[str, Any]]] = {
    "student-pilot-01": {
        "phy-newton2-01": {"p_mastery": 0.42, "attempts_count": 2},
        "phy-ohm-01": {"p_mastery": 0.75, "attempts_count": 3},
        "math-frac-01": {"p_mastery": 0.85, "attempts_count": 4},
        "chem-periodic-01": {"p_mastery": 0.28, "attempts_count": 1},
        "chem-acid-base-01": {"p_mastery": 0.35, "attempts_count": 2},
        "bio-cell-01": {"p_mastery": 0.60, "attempts_count": 3},
        "bio-photosynthesis-01": {"p_mastery": 0.45, "attempts_count": 2},
    }
}

SEED_CLASS_STUDENTS = [
    {"student_id": "student-01", "alias": "Aarav P.", "skills": {
        "phy-newton2-01": 0.88, "phy-ohm-01": 0.72, "math-frac-01": 0.90,
        "chem-periodic-01": 0.65, "chem-acid-base-01": 0.72, "bio-cell-01": 0.83, "bio-photosynthesis-01": 0.79
    }},
    {"student_id": "student-02", "alias": "Diya S.", "skills": {
        "phy-newton2-01": 0.38, "phy-ohm-01": 0.45, "math-frac-01": 0.82,
        "chem-periodic-01": 0.31, "chem-acid-base-01": 0.40, "bio-cell-01": 0.55, "bio-photosynthesis-01": 0.48
    }},
    {"student_id": "student-03", "alias": "Kiran M.", "skills": {
        "phy-newton2-01": 0.52, "phy-ohm-01": 0.31, "math-frac-01": 0.60,
        "chem-periodic-01": 0.44, "chem-acid-base-01": 0.38, "bio-cell-01": 0.62, "bio-photosynthesis-01": 0.50
    }},
    {"student_id": "student-04", "alias": "Rohan D.", "skills": {
        "phy-newton2-01": 0.94, "phy-ohm-01": 0.86, "math-frac-01": 0.95,
        "chem-periodic-01": 0.91, "chem-acid-base-01": 0.88, "bio-cell-01": 0.92, "bio-photosynthesis-01": 0.87
    }},
    {"student_id": "student-05", "alias": "Meera V.", "skills": {
        "phy-newton2-01": 0.34, "phy-ohm-01": 0.39, "math-frac-01": 0.48,
        "chem-periodic-01": 0.29, "chem-acid-base-01": 0.32, "bio-cell-01": 0.41, "bio-photosynthesis-01": 0.38
    }},
    {"student_id": "student-06", "alias": "Tanishq K.", "skills": {
        "phy-newton2-01": 0.78, "phy-ohm-01": 0.68, "math-frac-01": 0.88,
        "chem-periodic-01": 0.74, "chem-acid-base-01": 0.79, "bio-cell-01": 0.81, "bio-photosynthesis-01": 0.76
    }},
    {"student_id": "student-07", "alias": "Bhavya R.", "skills": {
        "phy-newton2-01": 0.44, "phy-ohm-01": 0.51, "math-frac-01": 0.74,
        "chem-periodic-01": 0.56, "chem-acid-base-01": 0.49, "bio-cell-01": 0.66, "bio-photosynthesis-01": 0.58
    }},
    {"student_id": "student-08", "alias": "Priya N.", "skills": {
        "phy-newton2-01": 0.61, "phy-ohm-01": 0.58, "math-frac-01": 0.70,
        "chem-periodic-01": 0.62, "chem-acid-base-01": 0.55, "bio-cell-01": 0.73, "bio-photosynthesis-01": 0.65
    }},
]

@app.get("/health")
def health_check():
    return {
        "status": "ok",
        "service": "GyanSetu Adaptive STEM API v2.0",
        "timestamp": datetime.now().isoformat(),
        "groq_connected": bool(os.getenv("GROQ_API_KEY")),
        "bhashini_connected": bool(os.getenv("BHASHINI_API_KEY")),
        "supabase_connected": bool(os.getenv("SUPABASE_URL")),
    }

@app.post("/attempt", response_model=AttemptResponse)
def evaluate_student_attempt(req: AttemptRequest):
    from engine.storage import get_student_mastery as get_store_mastery, save_mastery, log_attempt
    
    stored = get_store_mastery(req.student_id)
    skill_state = stored.get(req.skill_id, {"p_mastery": 0.30, "attempts_count": 0})

    prior_p = skill_state["p_mastery"]
    count = skill_state["attempts_count"] + 1

    bkt_res = BKTEngine.evaluate_attempt(prior_mastery=prior_p, correct=req.correct, attempts_count=count)

    save_mastery(req.student_id, req.skill_id, bkt_res["p_mastery"], count, bkt_res["status"])
    log_attempt(req.student_id, req.skill_id, req.module_id, req.correct)

    if bkt_res["status"] == "mastered":
        next_mod = f"{req.skill_id}-advanced"
    elif bkt_res["status"] in ("needs_intervention", "remedial"):
        next_mod = f"{req.skill_id}-remedial-sim"
    else:
        next_mod = f"{req.skill_id}-practice-2"

    return AttemptResponse(
        student_id=req.student_id,
        skill_id=req.skill_id,
        p_mastery=bkt_res["p_mastery"],
        status=bkt_res["status"],
        action=bkt_res["action"],
        next_module_id=next_mod,
        requires_teacher_flag=bkt_res["requires_teacher_flag"]
    )

@app.get("/mastery/{student_id}", response_model=List[MasteryItem])
def get_student_mastery_endpoint(student_id: str):
    from engine.storage import get_student_mastery as get_store_mastery
    stored = get_store_mastery(student_id)
    return [
        MasteryItem(
            skill_id=skill_id,
            p_mastery=val["p_mastery"],
            attempts_count=val["attempts_count"],
            last_updated=val["last_updated"]
        )
        for skill_id, val in stored.items()
    ]

@app.get("/class/{class_id}/heatmap", response_model=HeatmapResponse)
def get_class_tarl_heatmap(class_id: str):
    students_data = [
        StudentMasteryRow(student_id=s["student_id"], alias=s["alias"], skills=s["skills"])
        for s in SEED_CLASS_STUDENTS
    ]
    all_skills = list(SEED_CLASS_STUDENTS[0]["skills"].keys())
    return HeatmapResponse(class_id=class_id, skills=all_skills, students=students_data)

@app.post("/generate-module")
async def generate_adaptive_module(
    skill_name: str,
    language: str = "hi",
    mastery: float = 0.30,
    misconception: str = ""
):
    """
    🔥 Groq LLM Dynamic Micro-Module Generator
    Uses llama-3.3-70b-versatile to produce a full vernacular STEM micro-module
    adapted to the student's exact BKT mastery level.
    """
    module = await generate_module_groq(
        skill_name=skill_name,
        language_code=language,
        mastery_probability=mastery,
        misconception=misconception
    )
    return {"module": module, "generated_at": datetime.now().isoformat()}

@app.post("/text-to-speech")
async def convert_text_to_speech(
    text: str,
    language: str = "hi"
):
    """
    Real AI Text-to-Speech using Bhashini IndicTTS.
    Returns audio file bytes for natural-sounding Indic voice.
    """
    from llm.bhashini_client import text_to_speech_bhashini
    
    audio_bytes = await text_to_speech_bhashini(text, language)
    
    if audio_bytes:
        return Response(
            content=audio_bytes,
            media_type="audio/wav",
            headers={"Content-Disposition": f"attachment; filename=tts_{language}.wav"}
        )
    else:
        # Fallback response
        return {
            "error": "TTS failed",
            "fallback_text": text,
            "message": "Use browser speech synthesis as fallback"
        }

@app.post("/translate")
async def translate_stem_text(
    text: str,
    target_language: str = "hi",
    source_language: str = "en"
):
    """
    Bhashini ULCA Translation endpoint for STEM content.
    Supports 22 scheduled Indian languages.
    """
    translated = await translate_text_bhashini(text, source_language, target_language)
    return {
        "original": text,
        "translated": translated,
        "target_language": target_language,
        "source": "bhashini" if os.getenv("BHASHINI_API_KEY") else "passthrough"
    }

@app.post("/ask", response_model=DoubtResponse)
async def ask_vernacular_doubt(req: DoubtRequest):
    """
    Multi-Agent Collaborative Doubt Solver.
    Orchestrates:
    1. Diagnostic Cognitive Profiler (BKT + DAG check)
    2. Socratic Pedagogical Tutor
    3. NCERT Curriculum Grounding Auditor
    4. AI4Bharat Indic Localization Agent
    """
    from agents.orchestrator import MultiAgentOrchestrator
    orchestrator = MultiAgentOrchestrator()
    
    result = await orchestrator.orchestrate_doubt_resolution(
        student_id=req.student_id,
        skill_id=req.skill_id or "phy-newton2-01",
        query=req.text,
        language=req.language
    )

    return DoubtResponse(
        answer_vernacular=result["answer_vernacular"],
        latex_formula=result.get("latex_formula"),
        citation_module_id=result.get("citation_module_id"),
        language_code=req.language,
        cognitive_state=result.get("cognitive_state"),
        p_mastery=result.get("p_mastery"),
        agent_trace=result.get("agent_trace")
    )

@app.post("/api/agents/orchestrate")
async def run_multi_agent_pipeline(req: DoubtRequest):
    """
    Explicit Multi-Agent Orchestration endpoint.
    Returns full cognitive trace and step-by-step agent contributions.
    """
    from agents.orchestrator import MultiAgentOrchestrator
    orchestrator = MultiAgentOrchestrator()
    
    return await orchestrator.orchestrate_doubt_resolution(
        student_id=req.student_id,
        skill_id=req.skill_id or "phy-newton2-01",
        query=req.text,
        language=req.language
    )

@app.post("/api/tts")
async def generate_speech_tts(req: TTSRequest):
    """
    Real Indic Text-to-Speech audio stream using Google TTS / Neural Indic Speech.
    Returns authentic audio/mpeg stream for Hindi, Gujarati, Tamil, and English.
    """
    try:
        lang_code = req.language
        if lang_code not in ["hi", "gu", "ta", "en"]:
            lang_code = "hi"
        
        buf = io.BytesIO()
        tts = gTTS(text=req.text, lang=lang_code, slow=False)
        tts.write_to_fp(buf)
        buf.seek(0)
        return Response(content=buf.read(), media_type="audio/mpeg")
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"TTS error: {str(e)}")

@app.post("/api/bkt/fit-parameters")
def fit_bkt_parameters_from_data(skill_id: Optional[str] = None):
    """
    Runs pyBKT Expectation-Maximization (Baum-Welch Forward-Backward) algorithm
    over empirical student attempt trajectories stored in gyansetu_store.db.
    Learns data-driven pL0, pT, pG, pS parameters without arbitrary guesses.
    """
    from engine.pybkt_fitter import PyBKTEMFitter
    import sqlite3
    
    conn = sqlite3.connect("gyansetu_store.db")
    cursor = conn.cursor()
    
    if skill_id:
        cursor.execute("SELECT student_id, correct FROM attempt_logs WHERE skill_id = ? ORDER BY id ASC", (skill_id,))
    else:
        cursor.execute("SELECT student_id, correct FROM attempt_logs ORDER BY id ASC")
        
    rows = cursor.fetchall()
    conn.close()
    
    seqs_map: Dict[str, List[int]] = {}
    for student, correct in rows:
        seqs_map.setdefault(student, []).append(int(correct))
        
    student_seqs = list(seqs_map.values())
    if not student_seqs or all(len(s) < 2 for s in student_seqs):
        # Fallback benchmark trajectories if db has few sequences yet
        student_seqs = [
            [0, 1, 1, 1],
            [0, 0, 1, 1, 1],
            [1, 1, 1],
            [0, 1, 0, 1, 1],
            [0, 0, 0, 1, 1, 1]
        ]
        
    fit_result = PyBKTEMFitter.fit_parameters(student_seqs)
    return {
        "skill_id": skill_id or "global_all_skills",
        "sequences_analyzed": len(student_seqs),
        "fitted_parameters": {
            "pL0": fit_result["pL0"],
            "pT": fit_result["pT"],
            "pG": fit_result["pG"],
            "pS": fit_result["pS"]
        },
        "log_likelihood": fit_result["log_likelihood"],
        "iterations_converged": fit_result["iterations_converged"],
        "algorithm": "Forward-Backward Expectation-Maximization (Baum-Welch)"
    }

@app.get("/api/agents/fsrs/{student_id}")
async def get_fsrs_retention_schedule(student_id: str):
    """
    Runs Agent 5: FSRS Spaced Repetition Scheduler.
    Calculates retention R(t,S) and identifies skills due for 60-sec micro-review.
    """
    from agents.orchestrator import MultiAgentOrchestrator
    orchestrator = MultiAgentOrchestrator()
    return await orchestrator.run_fsrs_retention_schedule(student_id)

@app.post("/api/agents/screener")
async def run_diagnostic_screener(payload: Dict[str, Any]):
    """
    Runs Agent 6: Mindspark Cold-Start Diagnostic Screener.
    Seeds custom BKT initial priors p(L0) based on rapid screener answers.
    """
    student_id = payload.get("student_id", "student-pilot-01")
    screener_answers = payload.get("screener_answers", {})
    from agents.orchestrator import MultiAgentOrchestrator
    orchestrator = MultiAgentOrchestrator()
    return await orchestrator.run_diagnostic_screener(student_id, screener_answers)

@app.get("/api/agents/tarl/{class_id}")
async def get_tarl_intervention_playbook(class_id: str, language: str = "hi"):
    """
    Runs Agent 7: Teaching-at-the-Right-Level (TaRL) Intervention Advisor.
    Generates actionable regional teacher playbooks for struggling students.
    """
    from agents.orchestrator import MultiAgentOrchestrator
    orchestrator = MultiAgentOrchestrator()
    return await orchestrator.run_tarl_intervention_audit(class_id, language)


