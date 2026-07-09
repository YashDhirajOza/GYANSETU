"""
GyanSetu — Bhashini API Bridge for production-grade Indic vernacular translation + TTS.
Uses Bhashini ULCA (Unified Language Contribution API) for 22 Indian languages.

Free access: https://bhashini.gov.in/ulca/model/explore-models
Requires BHASHINI_USER_ID + BHASHINI_API_KEY (free registration on bhashini.gov.in)

Falls back to Groq LLM translation if Bhashini key not configured.
"""
import os
import httpx
import json
import base64

BHASHINI_USER_ID = os.getenv("BHASHINI_USER_ID", "")
BHASHINI_API_KEY = os.getenv("BHASHINI_API_KEY", "")
BHASHINI_PIPELINE_URL = "https://dhruva-api.bhashini.gov.in/services/inference/pipeline"

# Language code mapping: GyanSetu -> Bhashini ULCA language IDs
BHASHINI_LANG_IDS = {
    "hi": "hi",
    "gu": "gu", 
    "ta": "ta",
    "mr": "mr",
    "bn": "bn",
    "te": "te",
    "kn": "kn",
    "ml": "ml",
    "pa": "pa",
    "or": "or",
}

async def translate_text_bhashini(
    text: str,
    source_lang: str = "en",
    target_lang: str = "hi",
    pipeline_id: str = "64392f96daac500b55c543cd"
) -> str:
    """
    Translate STEM text using Bhashini ULCA free API.
    Returns translated text in target Indic script.
    """
    if not BHASHINI_API_KEY or not BHASHINI_USER_ID:
        return text  # Return source text if not configured

    target_bhashini = BHASHINI_LANG_IDS.get(target_lang, target_lang)

    payload = {
        "pipelineTasks": [
            {
                "taskType": "translation",
                "config": {
                    "language": {
                        "sourceLanguage": source_lang,
                        "targetLanguage": target_bhashini
                    }
                }
            }
        ],
        "inputData": {
            "input": [{"source": text}]
        }
    }

    async with httpx.AsyncClient(timeout=20.0) as client:
        try:
            resp = await client.post(
                BHASHINI_PIPELINE_URL,
                headers={
                    "userID": BHASHINI_USER_ID,
                    "ulcaApiKey": BHASHINI_API_KEY,
                    "Content-Type": "application/json",
                },
                json=payload,
            )
            resp.raise_for_status()
            result = resp.json()
            translated = result["pipelineResponse"][0]["output"][0]["target"]
            return translated
        except Exception as e:
            print(f"[Bhashini] Translation failed: {e}")
            return text

async def text_to_speech_bhashini(
    text: str,
    target_lang: str = "hi",
    pipeline_id: str = "64392f96daac500b55c543cd"
) -> bytes | None:
    """
    Convert text to speech using Bhashini TTS.
    Returns audio bytes (WAV format) or None if failed.
    """
    if not BHASHINI_API_KEY or not BHASHINI_USER_ID:
        return None

    target_bhashini = BHASHINI_LANG_IDS.get(target_lang, target_lang)

    payload = {
        "pipelineTasks": [
            {
                "taskType": "tts",  # Text-to-speech
                "config": {
                    "language": {
                        "sourceLanguage": target_bhashini
                    },
                    "serviceId": "ai4bharat/indic-tts-coqui-misc-gpu--t4",
                    "gender": "female",
                    "samplingRate": 22050
                }
            }
        ],
        "inputData": {
            "input": [{"source": text}]
        }
    }

    async with httpx.AsyncClient(timeout=30.0) as client:
        try:
            resp = await client.post(
                BHASHINI_PIPELINE_URL,
                headers={
                    "userID": BHASHINI_USER_ID,
                    "ulcaApiKey": BHASHINI_API_KEY,
                    "Content-Type": "application/json",
                },
                json=payload,
            )
            resp.raise_for_status()
            result = resp.json()
            
            # Extract base64 audio data
            audio_content = result["pipelineResponse"][0]["audio"][0]["audioContent"]
            audio_bytes = base64.b64decode(audio_content)
            return audio_bytes
        except Exception as e:
            print(f"[Bhashini TTS] Failed: {e}")
            return None
