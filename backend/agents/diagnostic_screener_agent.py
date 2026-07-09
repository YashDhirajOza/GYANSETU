"""
GyanSetu Diagnostic Screener Agent (Agent 6: Cold-Start Prior Calibrator)
Implements Mindspark's rapid 2-minute diagnostic screener pattern to seed accurate
Bayesian initial priors p(L0) for new learners instead of generic assumptions.
"""
from typing import Dict, Any, List
from agents.base_agent import BaseAgent
from engine.storage import save_mastery

class DiagnosticScreenerAgent(BaseAgent):
    def __init__(self):
        super().__init__(
            name="Mindspark Cold-Start Diagnostic Screener",
            role="Calibrates initial BKT priors p(L0) based on rapid screener performance"
        )

    async def execute(self, context: Dict[str, Any]) -> Dict[str, Any]:
        student_id = context.get("student_id", "new-student-01")
        screener_answers: Dict[str, bool] = context.get("screener_answers", {})
        
        # Default priors if not tested
        calibrated_priors: Dict[str, float] = {}
        
        # Calibrate priors based on foundational screener questions
        for skill_id, correct in screener_answers.items():
            if correct:
                # High initial prior p(L0) = 0.78
                p_l0 = 0.78
            else:
                # Low initial prior needing scaffolding p(L0) = 0.22
                p_l0 = 0.22
            
            calibrated_priors[skill_id] = p_l0
            # Persist seeded prior directly into storage
            save_mastery(student_id, skill_id, p_l0, 1, "progressing")

        trace = self.create_trace(
            action=f"Seeded custom BKT priors p(L0) for '{student_id}' via 2-min diagnostic screener",
            summary=f"Calibrated {len(calibrated_priors)} skills based on empirical diagnostic response.",
            confidence=0.99
        )

        return {
            "student_id": student_id,
            "calibrated_priors": calibrated_priors,
            "screener_completed": True,
            "trace": trace
        }
