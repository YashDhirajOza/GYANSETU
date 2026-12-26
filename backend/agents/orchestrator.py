"""
GyanSetu Multi-Agent Collaborative Orchestrator
Coordinates autonomous collaboration between:
1. Diagnostic Cognitive Profiler
2. Socratic Pedagogical Tutor
3. NCERT Curriculum Grounding Auditor
4. AI4Bharat Indic Localization Agent
"""
from typing import Dict, Any, List
from agents.diagnostic_agent import DiagnosticAgent
from agents.socratic_tutor_agent import SocraticTutorAgent
from agents.curriculum_auditor_agent import CurriculumAuditorAgent
from agents.indic_vernacular_agent import IndicVernacularAgent
from agents.fsrs_scheduler_agent import FSRSSchedulerAgent
from agents.diagnostic_screener_agent import DiagnosticScreenerAgent
from agents.tarl_intervention_agent import TaRLInterventionAgent

class MultiAgentOrchestrator:
    def __init__(self):
        self.diagnostic_agent = DiagnosticAgent()
        self.tutor_agent = SocraticTutorAgent()
        self.auditor_agent = CurriculumAuditorAgent()
        self.localization_agent = IndicVernacularAgent()
        self.fsrs_agent = FSRSSchedulerAgent()
        self.screener_agent = DiagnosticScreenerAgent()
        self.tarl_agent = TaRLInterventionAgent()

    async def orchestrate_doubt_resolution(
        self,
        student_id: str,
        skill_id: str,
        query: str,
        language: str
    ) -> Dict[str, Any]:
        """
        Executes the core 4-stage multi-agent collaboration pipeline.
        Returns the final localized response + full multi-agent cognitive trace.
        """
        shared_context = {
            "student_id": student_id,
            "skill_id": skill_id,
            "query": query,
            "language": language
        }
        agent_traces = []

        # Step 1: Cognitive & Prerequisite Diagnosis
        diag_res = await self.diagnostic_agent.execute(shared_context)
        shared_context["diagnostic_result"] = diag_res
        agent_traces.append(diag_res["trace"].dict())

        # Step 2: Socratic Pedagogy Synthesis
        tutor_res = await self.tutor_agent.execute(shared_context)
        shared_context["tutor_result"] = tutor_res
        agent_traces.append(tutor_res["trace"].dict())

        # Step 3: Authoritative NCERT Curriculum Verification
        auditor_res = await self.auditor_agent.execute(shared_context)
        shared_context["auditor_result"] = auditor_res
        agent_traces.append(auditor_res["trace"].dict())

        # Step 4: Indic Vernacular & Cultural Localization
        local_res = await self.localization_agent.execute(shared_context)
        shared_context["localization_result"] = local_res
        agent_traces.append(local_res["trace"].dict())

        return {
            "answer_vernacular": local_res["localized_text"],
            "latex_formula": auditor_res["latex_formula"],
            "citation_module_id": auditor_res["ncert_citation"],
            "language_code": language,
            "cognitive_state": diag_res["cognitive_diagnosis"],
            "p_mastery": diag_res["p_mastery"],
            "agent_trace": agent_traces
        }

    async def run_fsrs_retention_schedule(self, student_id: str) -> Dict[str, Any]:
        return await self.fsrs_agent.execute({"student_id": student_id})

    async def run_diagnostic_screener(self, student_id: str, screener_answers: Dict[str, bool]) -> Dict[str, Any]:
        return await self.screener_agent.execute({"student_id": student_id, "screener_answers": screener_answers})

    async def run_tarl_intervention_audit(self, class_id: str, language: str = "hi") -> Dict[str, Any]:
        return await self.tarl_agent.execute({"class_id": class_id, "language": language})

