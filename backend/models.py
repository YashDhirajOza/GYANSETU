from pydantic import BaseModel, Field
from typing import List, Dict, Any, Optional

class AttemptRequest(BaseModel):
    student_id: str
    skill_id: str
    module_id: str
    item_id: str
    correct: bool
    latency_ms: int = 5000
    hints_used: int = 0

class AttemptResponse(BaseModel):
    student_id: str
    skill_id: str
    p_mastery: float
    status: str
    action: str
    next_module_id: str
    requires_teacher_flag: bool

class DoubtRequest(BaseModel):
    student_id: str
    text: str
    language: str = "hi"
    skill_id: Optional[str] = None

class DoubtResponse(BaseModel):
    answer_vernacular: str
    latex_formula: Optional[str] = None
    citation_module_id: Optional[str] = None
    language_code: str
    cognitive_state: Optional[str] = None
    p_mastery: Optional[float] = None
    agent_trace: Optional[List[Dict[str, Any]]] = None

class MasteryItem(BaseModel):
    skill_id: str
    p_mastery: float
    attempts_count: int
    last_updated: str

class StudentMasteryRow(BaseModel):
    student_id: str
    alias: str
    skills: Dict[str, float]

class HeatmapResponse(BaseModel):
    class_id: str
    skills: List[str]
    students: List[StudentMasteryRow]

class TTSRequest(BaseModel):
    text: str
    language: str = "hi"

