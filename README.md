# GyanSetu: design for an adaptive school tutor

**GyanSetu** (ज्ञानसेतु) means "bridge of knowledge". It is the design of a free maths and science tutor for grades 6 to 10 that finds out *which* step a student did not understand, and goes back to it, in the student's own language.

## The core idea

After every answer, the tutor updates one number: the chance that the student has really learned this skill. The method is **Bayesian Knowledge Tracing**. It knows that a right answer can be a lucky guess and a wrong one can be a slip.

```mermaid
flowchart LR
    A["Answer"] --> B["Update the<br/>mastery estimate"] --> C{"Mastered?"}
    C -- "yes" --> D["Next skill"]
    C -- "no" --> E["Hint, then the<br/>earlier skill"] --> A
```

## What the design covers

- **Languages:** Hindi and Gujarati first, with a plan for more
- **Hints in three steps:** a nudge, a part of the solution, the full solution
- **For teachers:** a map of the class that shows who needs help with what
- **Weak internet:** lessons that keep working offline
- **Planned stack:** React, FastAPI and Supabase

## Read it

| Document | Content |
|---|---|
| [`MAIN_SYSTEM.md`](MAIN_SYSTEM.md) | The complete blueprint, with the research behind it |
| [`RAQ_implementations_plan_gemini.md`](RAQ_implementations_plan_gemini.md) | Plan for answering questions from textbooks |
| [`IMplemention_plan_claude.After Gemini.md`](IMplemention_plan_claude.After%20Gemini.md) | Step-by-step build plan |
| [`PRODUCTION_DEPLOYMENT.md`](PRODUCTION_DEPLOYMENT.md), [`SECURITY_CHECKLIST.md`](SECURITY_CHECKLIST.md) | Running it safely |

**Status:** this repo holds the design and not the code. The plans were written with the help of AI assistants.

---

By [Yash Oza](https://yash-oza.vercel.app), data science student in Ahmedabad. More: [projects](https://yash-oza.vercel.app/projects/) · [GitHub](https://github.com/YashDhirajOza)
