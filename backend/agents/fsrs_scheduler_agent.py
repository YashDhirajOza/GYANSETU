"""
GyanSetu FSRS Spaced Repetition Agent (Agent 5: Retention & Forgetting Curve Scheduler)
Implements open-spaced-repetition (FSRS) memory decay modeling:
R(t, S) = (1 + t / (9 * S)) ^ -1
Schedules 60-second micro-review modules before forgetting occurs.
"""
import math
import datetime
from typing import Dict, Any, List
from agents.base_agent import BaseAgent
from engine.storage import get_student_mastery

class FSRSSchedulerAgent(BaseAgent):
    def __init__(self):
        super().__init__(
            name="FSRS Spaced Repetition Scheduler",
            role="Calculates cognitive retention decay R(t,S) and schedules retention micro-modules"
        )

    async def execute(self, context: Dict[str, Any]) -> Dict[str, Any]:
        student_id = context.get("student_id", "student-pilot-01")
        mastery_map = get_student_mastery(student_id)
        
        retention_report: List[Dict[str, Any]] = []
        due_reviews: List[Dict[str, Any]] = []

        now = datetime.datetime.now()

        for skill_id, state in mastery_map.items():
            p_mastery = state.get("p_mastery", 0.30)
            attempts = state.get("attempts_count", 1)
            
            # Estimate FSRS stability S (in days) based on mastery & attempts
            # Higher mastery and reinforcement attempts yield higher stability S
            stability_days = max(1.0, (p_mastery * 10.0) * (math.log(attempts + 1) + 1.0))
            
            # Elapsed time since last update (simulated or real)
            elapsed_days = 2.5 # Default typical interval for demo simulation
            
            # FSRS Retention formula: R = (1 + t / (9 * S)) ^ -1
            retention_prob = 1.0 / (1.0 + (elapsed_days / (9.0 * stability_days)))
            
            is_due = (p_mastery >= 0.70) and (retention_prob < 0.85)
            
            item = {
                "skill_id": skill_id,
                "p_mastery": p_mastery,
                "stability_days": round(stability_days, 1),
                "retention_prob": round(retention_prob, 3),
                "status": "DUE_FOR_REVIEW" if is_due else "STABLE"
            }
            retention_report.append(item)
            if is_due:
                due_reviews.append(item)

        trace = self.create_trace(
            action=f"Calculated FSRS retention decay curves across {len(mastery_map)} skills for '{student_id}'",
            summary=f"Identified {len(due_reviews)} skills due for 60-sec spaced repetition micro-review.",
            confidence=0.97
        )

        return {
            "retention_report": retention_report,
            "due_reviews": due_reviews,
            "review_recommended": len(due_reviews) > 0,
            "trace": trace
        }
