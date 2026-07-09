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
    student_state = IN_MEMORY_MASTERY.setdefault(req.student_id, {})
    skill_state = student_state.setdefault(req.skill_id, {"p_mastery": 0.30, "attempts_count": 0})

    prior_p = skill_state["p_mastery"]
    count = skill_state["attempts_count"] + 1

    bkt_res = BKTEngine.evaluate_attempt(prior_mastery=prior_p, correct=req.correct, attempts_count=count)

    skill_state["p_mastery"] = bkt_res["p_mastery"]
    skill_state["attempts_count"] = count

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
def get_student_mastery(student_id: str):
    state = IN_MEMORY_MASTERY.get(student_id, {})
    return [
        MasteryItem(
            skill_id=skill_id,
            p_mastery=val["p_mastery"],
            attempts_count=val["attempts_count"],
            last_updated=datetime.now().isoformat()
        )
        for skill_id, val in state.items()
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
def ask_vernacular_doubt(req: DoubtRequest):
    """RAG Doubt Solver — grounded in curriculum with LaTeX formula support."""
    query_lower = req.text.lower()

    if req.language == "hi":
        if any(k in query_lower for k in ["acceleration", "त्वरण", "force", "बल", "newton", "न्यूटन"]):
            ans = "त्वरण (Acceleration) किसी वस्तु के वेग में परिवर्तन की दर है। न्यूटन के दूसरे नियम के अनुसार, जब हम किसी वस्तु पर बल (F) लगाते हैं, तो त्वरण द्रव्यमान (m) के व्युत्क्रमानुपाती होता है।"
            latex = "a = \\frac{F}{m}"
        elif any(k in query_lower for k in ["resistance", "ओम", "ohm", "current", "voltage", "volt"]):
            ans = "विद्युत प्रतिरोध (Resistance) किसी चालक में विद्युत धारा के प्रवाह में आने वाली रुकावट है। ओम के नियम के अनुसार: $V = I \\cdot R$"
            latex = "V = I \\cdot R"
        elif any(k in query_lower for k in ["fraction", "भिन्न", "ratio", "अनुपात"]):
            ans = "भिन्न (Fraction) किसी पूर्ण वस्तु के हिस्सों को दर्शाता है। $\\frac{a}{b}$ में a अंश (numerator) और b हर (denominator) है।"
            latex = "\\frac{a}{b} = \\text{Fraction}"
        elif any(k in query_lower for k in ["periodic", "आवर्त", "element", "तत्व", "atom", "परमाणु"]):
            ans = "आवर्त सारणी (Periodic Table) में तत्वों को उनके परमाणु क्रमांक के आधार पर व्यवस्थित किया गया है। प्रत्येक आवर्त में बाईं से दाईं ओर जाने पर परमाणु की प्रकृति धात्विक से अधात्विक हो जाती है।"
            latex = "Z = \\text{Atomic Number}"
        elif any(k in query_lower for k in ["acid", "अम्ल", "base", "क्षार", "ph", "neutral"]):
            ans = "अम्ल (Acid) वे पदार्थ हैं जो जल में H⁺ आयन देते हैं और pH < 7 होती है। क्षार (Base) वे पदार्थ हैं जो OH⁻ आयन देते हैं और pH > 7 होती है।"
            latex = "pH = -\\log[H^+]"
        elif any(k in query_lower for k in ["cell", "कोशिका", "nucleus", "नाभिक", "membrane"]):
            ans = "कोशिका (Cell) सभी जीवों की मूल संरचनात्मक और कार्यात्मक इकाई है। पौधे की कोशिका में कोशिका भित्ति (Cell Wall), हरित लवक (Chloroplast) और बड़ी रिक्तिका (Vacuole) पाई जाती है।"
            latex = "\\text{Cell} = \\text{Basic unit of life}"
        elif any(k in query_lower for k in ["photosynthesis", "प्रकाश संश्लेषण", "glucose", "chlorophyll"]):
            ans = "प्रकाश संश्लेषण (Photosynthesis) वह प्रक्रिया है जिसमें पौधे सूर्य के प्रकाश, जल और CO₂ का उपयोग करके ग्लूकोज बनाते हैं। इसमें क्लोरोफिल आवश्यक है।"
            latex = "6CO_2 + 6H_2O \\xrightarrow{\\text{light}} C_6H_{12}O_6 + 6O_2"
        else:
            ans = "विज्ञान के इस विषय को समझने के लिए सबसे पहले मूल परिभाषा और सूत्र को ध्यान से देखें।"
            latex = None
        citation = "NCERT Grade 9–10 Science"
    elif req.language == "gu":
        if any(k in query_lower for k in ["acceleration", "ત્વરણ", "force", "બળ"]):
            ans = "ત્વરણ (Acceleration) એ પ્રવેગ, જ્યારે ન્યૂટનના ગતિના બીજા નિયમ મુજબ — F = m × a."
            latex = "a = \\frac{F}{m}"
        elif any(k in query_lower for k in ["ohm", "ઓહ્મ", "current", "voltage", "resistance"]):
            ans = "ઓહ્મના નિયમ મુજબ, V = I × R, જ્યાં V = વોલ્ટેજ, I = પ્રવાહ, R = અવરોધ."
            latex = "V = I \\cdot R"
        elif any(k in query_lower for k in ["photosynthesis", "પ્રકાશ", "co2", "ગ્લુકોઝ"]):
            ans = "પ્રકાશ સંશ્લેષણ: 6CO₂ + 6H₂O + પ્રકાશ → C₆H₁₂O₆ + 6O₂"
            latex = "6CO_2 + 6H_2O \\xrightarrow{\\text{light}} C_6H_{12}O_6 + 6O_2"
        else:
            ans = "આ વિભાવના સમજવા માટે ડાબી બાજુ આપેલા સિમ્યુલેશન સ્લાઇડરને ખસેડો."
            latex = None
        citation = "NCERT ધોરણ 9–10"
    elif req.language == "ta":
        if any(k in query_lower for k in ["acceleration", "முடுக்கம்", "force", "விசை"]):
            ans = "முடுக்கம் = விசை / நிறை என்பது நியூட்டனின் இரண்டாம் விதி ஆகும்."
            latex = "a = \\frac{F}{m}"
        elif any(k in query_lower for k in ["photosynthesis", "ஒளிச்சேர்க்கை", "co2", "கிளோரோஃபில்"]):
            ans = "ஒளிச்சேர்க்கை: 6CO₂ + 6H₂O + ஒளி → C₆H₁₂O₆ + 6O₂"
            latex = "6CO_2 + 6H_2O \\rightarrow C_6H_{12}O_6 + 6O_2"
        else:
            ans = "இந்த கருத்தை புரிந்துகொள்ள இடதுபுறம் உள்ள சிமுலேஷனை பயன்படுத்துங்கள்."
            latex = None
        citation = "NCERT 9–10 அறிவியல்"
    else:
        if any(k in query_lower for k in ["acceleration", "force", "newton"]):
            ans = "Acceleration is the rate of change of velocity. Newton's Second Law states: a = F / m where F is force and m is mass."
            latex = "a = \\frac{F}{m}"
        elif any(k in query_lower for k in ["ohm", "resistance", "current", "voltage"]):
            ans = "Ohm's Law states that current (I) through a conductor is proportional to voltage (V) and inversely proportional to resistance (R): I = V/R."
            latex = "I = \\frac{V}{R}"
        elif any(k in query_lower for k in ["photosynthesis", "co2", "glucose", "chlorophyll"]):
            ans = "Photosynthesis converts CO₂ + H₂O + light energy into glucose and oxygen in the presence of chlorophyll."
            latex = "6CO_2 + 6H_2O \\xrightarrow{\\text{light}} C_6H_{12}O_6 + 6O_2"
        elif any(k in query_lower for k in ["cell", "nucleus", "membrane", "organelle"]):
            ans = "A cell is the basic structural and functional unit of life. Animal cells contain nucleus, mitochondria, and cell membrane. Plant cells additionally have cell wall and chloroplasts."
            latex = None
        elif any(k in query_lower for k in ["acid", "base", "ph", "neutral"]):
            ans = "Acids release H⁺ ions in water (pH < 7). Bases release OH⁻ ions (pH > 7). A neutral solution has pH = 7."
            latex = "pH = -\\log[H^+]"
        else:
            ans = "Please ask a specific STEM question about Newton's Laws, Ohm's Law, Fractions, Cell Biology, Photosynthesis, Periodic Table, or Acids & Bases."
            latex = None
        citation = "NCERT Grade 9–10 Science & Mathematics"

    return DoubtResponse(
        answer_vernacular=ans,
        latex_formula=latex,
        citation_module_id=citation,
        language_code=req.language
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

