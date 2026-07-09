"""
GyanSetu Bayesian Knowledge Tracing (BKT) Engine - Server-Side Implementation
Based on Corbett & Anderson (1994) standard 4-parameter BKT formulation.
"""
from typing import Dict, Any, Tuple

MASTERY_THRESHOLD = 0.80
REMEDIAL_THRESHOLD = 0.50
INTERVENTION_FLAG_THRESHOLD = 0.40

class BKTEngine:
    @staticmethod
    def calculate_posterior(
        prior_mastery: float,
        correct: bool,
        p_t: float = 0.15,
        p_g: float = 0.25,
        p_s: float = 0.10
    ) -> float:
        """
        Calculates P(L_n | obs) and applies transition P(T) to get P(L_{n+1})
        """
        if correct:
            prob_obs_given_mastered = 1.0 - p_s
            prob_obs_given_unmastered = p_g
        else:
            prob_obs_given_mastered = p_s
            prob_obs_given_unmastered = 1.0 - p_g

        numerator = prior_mastery * prob_obs_given_mastered
        denominator = (prior_mastery * prob_obs_given_mastered) + ((1.0 - prior_mastery) * prob_obs_given_unmastered)

        if denominator <= 0:
            posterior = prior_mastery
        else:
            posterior = numerator / denominator

        # Apply learning transition P(T)
        next_state = posterior + (1.0 - posterior) * p_t
        return round(min(max(next_state, 0.0), 1.0), 3)

    @classmethod
    def evaluate_attempt(
        cls,
        prior_mastery: float,
        correct: bool,
        attempts_count: int,
        p_t: float = 0.15,
        p_g: float = 0.25,
        p_s: float = 0.10
    ) -> Dict[str, Any]:
        """
        Returns updated mastery, intervention status, and recommended next action modality.
        """
        new_mastery = cls.calculate_posterior(prior_mastery, correct, p_t, p_g, p_s)
        
        status = "progressing"
        action = "continue"
        
        if new_mastery >= MASTERY_THRESHOLD:
            status = "mastered"
            action = "advance_skill"
        elif new_mastery < INTERVENTION_FLAG_THRESHOLD and attempts_count >= 3:
            status = "needs_intervention"
            action = "trigger_remedial_simulation"
        elif new_mastery < REMEDIAL_THRESHOLD:
            status = "remedial"
            action = "scaffolded_hint_practice"
            
        return {
            "p_mastery": new_mastery,
            "status": status,
            "action": action,
            "requires_teacher_flag": status == "needs_intervention"
        }
