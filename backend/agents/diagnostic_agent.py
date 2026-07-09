"""
GyanSetu Diagnostic Agent (Agent 1: Cognitive & BKT Profiler)
Evaluates learner cognitive state, BKT parameter history, and DAG prerequisite status.
"""
from typing import Dict, Any
from agents.base_agent import BaseAgent
from engine.storage import get_student_mastery
from engine.prerequisite_graph import PrerequisiteGraphEngine

class DiagnosticAgent(BaseAgent):
    def __init__(self):
        super().__init__(
            name="Diagnostic Cognitive Profiler",
            role="Evaluates student BKT mastery P(L) and Prerequisite DAG readiness"
        )

    async def execute(self, context: Dict[str, Any]) -> Dict[str, Any]:
        student_id = context.get("student_id", "student-pilot-01")
        skill_id = context.get("skill_id", "phy-newton2-01")

        mastery_map = get_student_mastery(student_id)
        skill_state = mastery_map.get(skill_id, {"p_mastery": 0.30, "attempts_count": 0})
        p_mastery = skill_state.get("p_mastery", 0.30)

        prereq_status = PrerequisiteGraphEngine.check_eligibility(skill_id, mastery_map)

        if not prereq_status["eligible"]:
            diagnosis = "PREREQUISITE_BLOCKED"
            missing = prereq_status["missing_prereqs"]
            action = f"Found missing foundational prerequisites: {[m['skill_id'] for m in missing]}."
        elif p_mastery >= 0.80:
            diagnosis = "MASTERED"
            action = "Student has mastered concept. Ready for enrichment or advanced synthesis."
        elif p_mastery < 0.40:
            diagnosis = "NEEDS_REMEDIAL_SCAFFOLDING"
            action = "Student shows foundational gap. Recommend scaffolded sub-steps & visual sandbox."
        else:
            diagnosis = "PROGRESSING"
            action = "Student is progressing normally. Provide guided practice and Socratic nudges."

        trace = self.create_trace(
            action=f"Diagnosed skill '{skill_id}' for '{student_id}' (P(L)={round(p_mastery*100)}%)",
            summary=f"Status: {diagnosis}. {action}",
            confidence=0.95
        )

        return {
            "cognitive_diagnosis": diagnosis,
            "p_mastery": p_mastery,
            "prerequisite_status": prereq_status,
            "trace": trace
        }
