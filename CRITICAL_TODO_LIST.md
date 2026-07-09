# 🚨 CRITICAL TODO LIST - Fix GyanSetu's Agentic AI System

## 🔥 IMMEDIATE FIXES (Day 1)

### 1. **Connect Your Beautiful Agents to the Actual API**
```python
# File: backend/main.py
# Replace this line:
from engine.rag_engine import generate_rag_answer

# With this:
from agents.orchestrator import MultiAgentOrchestrator

# Then in your /ask endpoint:
@app.post("/ask", response_model=DoubtResponse)
async def ask_vernacular_doubt(req: DoubtRequest):
    orchestrator = MultiAgentOrchestrator()
    result = await orchestrator.orchestrate_doubt_resolution(
        student_id=req.student_id,
        skill_id=req.skill_id or "phy-newton2-01", 
        query=req.text,
        language=req.language
    )
    
    return DoubtResponse(
        answer_vernacular=result["answer_vernacular"],
        latex_formula=result.get("latex_formula"),
        citation_module_id=result.