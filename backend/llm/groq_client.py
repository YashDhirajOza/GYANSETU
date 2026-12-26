"""
GyanSetu — Groq LLM Client for Dynamic Vernacular Micro-Module Generation
Uses Groq's free-tier API (llama-3.3-70b-versatile) to generate structured
adaptive STEM micro-modules in the student's preferred vernacular language.

Free Groq API: https://console.groq.com — 30 req/min free tier
"""
import os
import json
from typing import Any

import httpx
from pydantic import BaseModel

GROQ_API_URL = "https://api.groq.com/openai/v1/chat/completions"
GROQ_API_KEY = os.getenv("GROQ_API_KEY", "")

# Language name mapping for LLM prompt
LANGUAGE_FULL_NAMES = {
    "en": "English",
    "hi": "Hindi (हिन्दी) — use Devanagari script",
    "gu": "Gujarati (ગુજરાતી) — use Gujarati script",
    "ta": "Tamil (தமிழ்) — use Tamil script",
}

SYSTEM_PROMPT = """You are GyanSetu — an expert adaptive STEM tutor and curriculum designer. 
Your job is to generate structured JSON micro-modules for Grade 6–10 NCERT/State Board students 
in their preferred vernacular Indian language.

RULES:
1. Always return VALID JSON only — no markdown, no code fences, just the raw JSON.
2. All explanations must be in the requested language with Devanagari/regional script.
3. Keep LaTeX formulas using $...$ notation preserved as-is in all languages.
4. Technical terms must include both the English term and vernacular translation.
5. Hints must be step-by-step — Nudge (conceptual), Partial formula, Full solution.
6. Questions must match the student's current BKT mastery difficulty level.
"""

def build_prompt(
    skill_name: str,
    language_code: str,
    mastery_probability: float,
    misconception: str = ""
) -> str:
    lang_name = LANGUAGE_FULL_NAMES.get(language_code, "English")
    
    if mastery_probability < 0.50:
        difficulty_desc = "REMEDIAL — very simple foundational question with visual analogy explanation"
    elif mastery_probability < 0.80:
        difficulty_desc = "SCAFFOLDED — moderate question requiring formula substitution"
    else:
        difficulty_desc = "ADVANCED — synthesis-level question connecting multiple concepts"

    return f"""Generate a complete STEM micro-module JSON for the following:

SKILL: {skill_name}
LANGUAGE: {lang_name}
STUDENT MASTERY P(L): {mastery_probability:.2f}
DIFFICULTY LEVEL: {difficulty_desc}
MISCONCEPTION (if any): {misconception or 'None identified'}

Return exactly this JSON structure:
{{
  "title_vernacular": "<module title in {lang_name}>",
  "explainer_vernacular": "<1-paragraph explanation in {lang_name} with LaTeX formula>",
  "formula_latex": "<core LaTeX formula e.g. F = m \\\\cdot a>",
  "glossary": [
    {{"term_en": "<English term>", "term_vernacular": "<translation>", "definition": "<definition in {lang_name}>"}}
  ],
  "quiz_question": "<question in {lang_name}>",
  "quiz_options": ["<option A>", "<option B>", "<option C>", "<option D>"],
  "correct_index": <0-3>,
  "hints": [
    "<conceptual nudge in {lang_name}>",
    "<partial formula step in {lang_name}>",
    "<complete solution in {lang_name}>"
  ]
}}"""


async def generate_module_groq(
    skill_name: str,
    language_code: str,
    mastery_probability: float,
    misconception: str = ""
) -> dict[str, Any]:
    """
    Call Groq API to dynamically generate a structured vernacular STEM micro-module.
    Falls back to a template response if API key is not set (for offline/demo mode).
    """
    if not GROQ_API_KEY:
        return _fallback_module(skill_name, language_code, mastery_probability)

    prompt = build_prompt(skill_name, language_code, mastery_probability, misconception)

    async with httpx.AsyncClient(timeout=30.0) as client:
        response = await client.post(
            GROQ_API_URL,
            headers={
                "Authorization": f"Bearer {GROQ_API_KEY}",
                "Content-Type": "application/json",
            },
            json={
                "model": "llama-3.3-70b-versatile",
                "messages": [
                    {"role": "system", "content": SYSTEM_PROMPT},
                    {"role": "user", "content": prompt},
                ],
                "temperature": 0.35,
                "max_tokens": 1800,
                "response_format": {"type": "json_object"},
            },
        )
        response.raise_for_status()
        data = response.json()
        content = data["choices"][0]["message"]["content"]
        return json.loads(content)


def _fallback_module(skill_name: str, language_code: str, mastery_probability: float) -> dict:
    """Deterministic offline fallback when GROQ_API_KEY is not set."""
    return {
        "title_vernacular": f"{skill_name} — Adaptive Module" if language_code == "en"
            else f"{skill_name} — अनुकूली मॉड्यूल",
        "explainer_vernacular": (
            f"This module covers the fundamentals of {skill_name}. "
            "Use the interactive simulation to build intuition before attempting the quiz."
            if language_code == "en"
            else f"यह मॉड्यूल {skill_name} की मूल अवधारणाओं को समझाता है। "
                 "क्विज से पहले इंटरेक्टिव सिमुलेशन का उपयोग करें।"
        ),
        "formula_latex": "F = m \\cdot a",
        "glossary": [
            {
                "term_en": "Force",
                "term_vernacular": "बल (F)" if language_code == "hi" else "Force (F)",
                "definition": "A push or pull on an object (measured in Newtons)."
            }
        ],
        "quiz_question": (
            "What is the acceleration if F = 20 N and m = 4 kg?"
            if language_code == "en"
            else "यदि F = 20 N और m = 4 kg, तो त्वरण क्या होगा?"
        ),
        "quiz_options": ["2 m/s²", "5 m/s²", "10 m/s²", "80 m/s²"],
        "correct_index": 1,
        "hints": [
            "Use the formula a = F / m.",
            "Substitute: a = 20 / 4.",
            "a = 5 m/s² ✓"
        ],
        "_generated_by": "offline_fallback",
    }
