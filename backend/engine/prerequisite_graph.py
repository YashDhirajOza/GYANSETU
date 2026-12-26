"""
GyanSetu Prerequisite Directed Acyclic Graph (DAG) Engine
Enforces skill dependencies so students cannot jump to advanced STEM topics
without mastering required foundational concepts (P(L) >= 0.70).
"""
from typing import Dict, List, Any

PREREQUISITE_GRAPH: Dict[str, List[str]] = {
    # Advanced / Grade 10 Skills -> Foundational Prerequisites
    "phy-ohm-01": ["math-frac-01"],             # Ohm's Law requires ratios & fractions
    "chem-acid-base-01": ["chem-periodic-01"],  # Acids & Bases requires atomic elements
    "bio-photosynthesis-01": ["bio-cell-01"],   # Photosynthesis requires cellular organelles
    
    # Foundational Skills have no prerequisites
    "phy-newton2-01": [],
    "math-frac-01": [],
    "chem-periodic-01": [],
    "bio-cell-01": []
}

class PrerequisiteGraphEngine:
    @classmethod
    def check_eligibility(
        cls,
        target_skill_id: str,
        student_mastery_map: Dict[str, Dict[str, Any]],
        threshold: float = 0.70
    ) -> Dict[str, Any]:
        """
        Checks if a student is eligible to attempt a target skill based on prerequisites.
        Returns missing foundational prerequisites if any.
        """
        prereqs = PREREQUISITE_GRAPH.get(target_skill_id, [])
        if not prereqs:
            return {"eligible": True, "missing_prereqs": []}
            
        missing = []
        for req_id in prereqs:
            state = student_mastery_map.get(req_id, {})
            p_mastery = state.get("p_mastery", 0.30)
            if p_mastery < threshold:
                missing.append({
                    "skill_id": req_id,
                    "current_mastery": p_mastery,
                    "required_mastery": threshold
                })
                
        return {
            "eligible": len(missing) == 0,
            "missing_prereqs": missing
        }
