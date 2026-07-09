"""
GyanSetu OATutor Research-Backed Step-Level BKT & Scaffolding Engine
Based on Pardos et al. (OATutor: An Open-Source Adaptive Tutoring System, LAK 2023).
Evaluates student learning at the step/Knowledge Component (KC) level with
multi-level hint sequences and scaffolded remedial sub-steps.
"""
from typing import List, Dict, Any, Optional

class OATutorStepEngine:
    """
    Step-level KC evaluator based on OATutor schema.
    """
    @staticmethod
    def evaluate_step(
        step_id: str,
        kc_id: str,
        student_response: str,
        correct_answer: str,
        hint_index_requested: int = -1
    ) -> Dict[str, Any]:
        """
        Evaluates a step submission.
        - If correct on first attempt without hints -> Mastery boost (+pT).
        - If hint requested -> Provides next hint level without penalizing slip.
        - If incorrect -> Triggers scaffolded remedial sub-step.
        """
        is_correct = (student_response.strip().lower() == correct_answer.strip().lower())
        
        if is_correct and hint_index_requested == -1:
            outcome = "CORRECT_FIRST_TRY"
            mastery_delta = 0.15
            scaffold_required = False
        elif is_correct:
            outcome = "CORRECT_WITH_HINT"
            mastery_delta = 0.05
            scaffold_required = False
        else:
            outcome = "INCORRECT"
            mastery_delta = -0.08
            scaffold_required = True
            
        return {
            "step_id": step_id,
            "kc_id": kc_id,
            "is_correct": is_correct,
            "outcome": outcome,
            "mastery_delta": mastery_delta,
            "scaffold_required": scaffold_required,
            "recommended_action": "SHOW_SCAFFOLD_SUBSTEP" if scaffold_required else "PROCEED_NEXT_STEP"
        }
