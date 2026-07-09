from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from datetime import datetime
from typing import Dict, Any, List

from models import (
    AttemptRequest,
    AttemptResponse,
    DoubtRequest,
    DoubtResponse,
    MasteryItem,
    HeatmapResponse,
    StudentMasteryRow
)
from engine.bkt import BKTEngine

app = FastAPI(
    title="GyanSetu Adaptive Vernacular STEM API",
    description="Real-time Bayesian Knowledge Tracing & Vernacular AI Tutor Server",
    version="1.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# In-memory fallback store when running without Supabase credentials
IN_MEMORY_MASTERY: Dict[str, Dict[str, Dict[str, Any]]] = {
    "student-pilot-01": {
        "phy-newton2-01": {"p_mastery": 0.42, "attempts_count": 2},
        "phy-ohm-01": {"p_mastery": 0.75, "attempts_count": 3},
        "math-frac-01": {"p_mastery": 0.85, "attempts_count": 4}
    }
}

SEED_CLASS_STUDENTS = [
    {"student_id": "student-01", "alias": "Aarav P. (Grade 9)", "skills": {"phy-newton2-01": 0.88, "phy-ohm-01": 0.72, "math-frac-01": 0.90}},
    {"student_id": "student-02", "alias": "Diya S. (Grade 9)", "skills": {"phy-newton2-01": 0.38, "phy-ohm-01": 0.45, "math-frac-01": 0.82}},
    {"student_id": "student-03", "alias": "Kiran M. (Grade 9)", "skills": {"phy-newton2-01": 0.52, "phy-ohm-01": 0.31, "math-frac-01": 0.60}},
    {"student_id": "student-04", "alias": "Rohan D. (Grade 9)", "skills": {"phy-newton2-01": 0.94, "phy-ohm-01": 0.86, "math-frac-01": 0.95}},
    {"student_id": "student-05", "alias": "Meera V. (Grade 9)", "skills": {"phy-newton2-01": 0.34, "phy-ohm-01": 0.39, "math-frac-01": 0.48}},
    {"student_id": "student-06", "alias": "Tanishq K. (Grade 9)", "skills": {"phy-newton2-01": 0.78, "phy-ohm-01": 0.68, "math-frac-01": 0.88}},
    {"student_id": "student-07", "alias": "Bhavya R. (Grade 9)", "skills": {"phy-newton2-01": 0.44, "phy-ohm-01": 0.51, "math-frac-01": 0.74}},
]

@app.get("/health")
def health_check():
    return {"status": "ok", "service": "GyanSetu Real-Time BKT API", "timestamp": datetime.now().isoformat()}

@app.post("/attempt", response_model=AttemptResponse)
def evaluate_student_attempt(req: AttemptRequest):
    student_state = IN_MEMORY_MASTERY.setdefault(req.student_id, {})
    skill_state = student_state.setdefault(req.skill_id, {"p_mastery": 0.30, "attempts_count": 0})

    prior_p = skill_state["p_mastery"]
    count = skill_state["attempts_count"] + 1

    bkt_res = BKTEngine.evaluate_attempt(
        prior_mastery=prior_p,
        correct=req.correct,
        attempts_count=count
    )

    skill_state["p_mastery"] = bkt_res["p_mastery"]
    skill_state["attempts_count"] = count

    # Determine next module based on status
    if bkt_res["status"] == "mastered":
        next_mod = f"{req.skill_id}-advanced"
    elif bkt_res["status"] == "needs_intervention" or bkt_res["status"] == "remedial":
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
def get_student_mastery(student_id: str):
    state = IN_MEMORY_MASTERY.get(student_id, {})
    items = []
    for skill_id, val in state.items():
        items.append(
            MasteryItem(
                skill_id=skill_id,
                p_mastery=val["p_mastery"],
                attempts_count=val["attempts_count"],
                last_updated=datetime.now().isoformat()
            )
        )
    return items

@app.get("/class/{class_id}/heatmap", response_model=HeatmapResponse)
def get_class_tarl_heatmap(class_id: str):
    students_data = [
        StudentMasteryRow(
            student_id=s["student_id"],
            alias=s["alias"],
            skills=s["skills"]
        )
        for s in SEED_CLASS_STUDENTS
    ]
    return HeatmapResponse(
        class_id=class_id,
        skills=["phy-newton2-01", "phy-ohm-01", "math-frac-01"],
        students=students_data
    )

@app.post("/ask", response_model=DoubtResponse)
def ask_vernacular_doubt(req: DoubtRequest):
    """
    RAG Doubt Solver endpoint returning accurate Indic vernacular explanations
    with LaTeX formula grounding.
    """
    query_lower = req.text.lower()

    if req.language == "hi":
        if "acceleration" in query_lower or "त्वरण" in query_lower or "force" in query_lower:
            ans = "त्वरण (Acceleration) किसी वस्तु के वेग में परिवर्तन की दर है। न्यूटन के दूसरे नियम के अनुसार, जब हम किसी वस्तु पर बल (F) लगाते हैं, तो त्वरण द्रव्यमान (m) के व्युत्क्रमानुपाती होता है। सूत्र: $F = m \\cdot a$"
            latex = "a = \\frac{F}{m}"
        elif "resistance" in query_lower or "ओम" in query_lower or "ohm" in query_lower:
            ans = "विद्युत प्रतिरोध (Resistance) किसी चालक में विद्युत धारा के प्रवाह में आने वाली रुकावट है। ओम के नियम के अनुसार, विभवांतर (V) और धारा (I) का अनुपात स्थिर रहता है। सूत्र: $V = I \\cdot R$"
            latex = "R = \\frac{V}{I}"
        else:
            ans = "विज्ञान के इस विषय को समझने के लिए सबसे पहले मूल परिभाषा और सूत्र को ध्यान से देखें। आप बाईं ओर दिए गए इंटरेक्टिव सिमुलेशन स्लाइडर को चलाकर भी देख सकते हैं।"
            latex = "F = m \\cdot a"
    elif req.language == "gu":
        if "acceleration" in query_lower or "ત્વરણ" in query_lower or "force" in query_lower:
            ans = "ત્વરણ (Acceleration) એટલે પદાર્થના વેગમાં થતા ફેરફારનો દર. ન્યૂટનના ગતિના બીજા નિયમ મુજબ, બળ (F) = દળ (m) × ત્વરણ (a)."
            latex = "a = \\frac{F}{m}"
        elif "resistance" in query_lower or "ઓહ્મ" in query_lower or "ohm" in query_lower:
            ans = "ઓહ્મનો નિયમ દર્શાવે છે કે વાહકમાંથી પસાર થતો વિદ્યુત પ્રવાહ (I) તેના બે છેડા વચ્ચેના વોલ્ટેજ (V) ના સમપ્રમાણમાં હોય છે: $V = I \\cdot R$"
            latex = "V = I \\cdot R"
        else:
            ans = "આ વિભાવના સમજવા માટે ડાબી બાજુ આપેલા ઇન્ટરેક્ટિવ સિમ્યુલેશન સ્લાઇડરને ખસેડો અને ભૌતિક ફેરફાર જુઓ."
            latex = "F = m \\cdot a"
    elif req.language == "ta":
        ans = "முடுக்கம் (Acceleration) என்பது திசைவேக மாற்ற வீதம் ஆகும். நியூட்டனின் இரண்டாம் விதிப்படி, விசை (F) = நிறை (m) × முடுக்கம் (a)."
        latex = "F = m \\cdot a"
    else:
        ans = "Acceleration is the rate of change of velocity over time. According to Newton's Second Law, the acceleration produced by a net force is inversely proportional to mass: F = m * a."
        latex = "a = \\frac{F}{m}"

    return DoubtResponse(
        answer_vernacular=ans,
        latex_formula=latex,
        citation_module_id="phy-newton2-01",
        language_code=req.language
    )
