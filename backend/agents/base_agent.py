"""
GyanSetu Base Agent Interface
Defines the core contract for specialized autonomous agents in the multi-agent system.
"""
from abc import ABC, abstractmethod
from typing import Dict, Any, List, Optional
from pydantic import BaseModel
import datetime

class AgentTraceStep(BaseModel):
    agent_name: str
    role: str
    timestamp: str
    action_taken: str
    output_summary: str
    confidence: float = 1.0

class BaseAgent(ABC):
    def __init__(self, name: str, role: str):
        self.name = name
        self.role = role

    @abstractmethod
    async def execute(self, context: Dict[str, Any]) -> Dict[str, Any]:
        """
        Executes the agent's specialized workflow given a shared multi-agent context.
        Returns the agent's contribution and trace step.
        """
        pass

    def create_trace(self, action: str, summary: str, confidence: float = 1.0) -> AgentTraceStep:
        return AgentTraceStep(
            agent_name=self.name,
            role=self.role,
            timestamp=datetime.datetime.now().isoformat(),
            action_taken=action,
            output_summary=summary,
            confidence=confidence
        )
