Implementation Plan - GyanSetu Working Prototype
GyanSetu ("Bridge of Knowledge") is an open-source, offline-ready working prototype for Adaptive Vernacular STEM Learning tailored for Grades 6–10 NCERT/State Board students. It implements real-time Bayesian Knowledge Tracing (BKT), interactive STEM simulations, instant vernacular localization (Hindi, Gujarati, Tamil, English), native browser Text-to-Speech (TTS), an AI Doubt Solver, and a Teacher Teaching-at-the-Right-Level (TaRL) Heatmap Dashboard.

Proposed Project Directory
Path: C:\Users\yashd\.gemini\antigravity\scratch\gyansetu-prototype
Stack: React 18/19 + TypeScript + Vite + KaTeX + Canvas/SVG Interactive Simulations + Vanilla Modern CSS (Glassmorphism, Dark/Light theme, Micro-animations).
Key Features & Architecture
1. Real-Time Bayesian Knowledge Tracing (BKT) Engine (src/engine/bktEngine.ts)
Implements the exact 4-parameter BKT model per atomic STEM skill:
P
(
L
0
)
P(L 
0
​
 ): Initial prior knowledge probability
P
(
T
)
P(T): Learning transition probability per attempt
P
(
S
)
P(S): Slip probability (careless mistake)
P
(
G
)
P(G): Guess probability
Instant Posterior Update Equation:
P
(
L
n
∣
Correct
)
=
P
(
L
n
−
1
)
(
1
−
P
(
S
)
)
P
(
L
n
−
1
)
(
1
−
P
(
S
)
)
+
(
1
−
P
(
L
n
−
1
)
)
P
(
G
)
P(L 
n
​
 ∣Correct)= 
P(L 
n−1
​
 )(1−P(S))+(1−P(L 
n−1
​
 ))P(G)
P(L 
n−1
​
 )(1−P(S))
​
 
P
(
L
n
∣
Incorrect
)
=
P
(
L
n
−
1
)
P
(
S
)
P
(
L
n
−
1
)
P
(
S
)
+
(
1
−
P
(
L
n
−
1
)
)
(
1
−
P
(
G
)
)
P(L 
n
​
 ∣Incorrect)= 
P(L 
n−1
​
 )P(S)+(1−P(L 
n−1
​
 ))(1−P(G))
P(L 
n−1
​
 )P(S)
​
 
Next state: 
P
(
L
n
+
1
)
=
P
(
L
n
∣
obs
)
+
(
1
−
P
(
L
n
∣
obs
)
)
P
(
T
)
P(L 
n+1
​
 )=P(L 
n
​
 ∣obs)+(1−P(L 
n
​
 ∣obs))P(T)
Adaptive Routing Rules:
P
(
L
)
<
0.50
→
P(L)<0.50→ Trigger Remedial Micro-Module with interactive visual simulation & scaffolded hints.
0.50
≤
P
(
L
)
<
0.80
→
0.50≤P(L)<0.80→ Trigger Scaffolded Practice module.
P
(
L
)
≥
0.80
→
P(L)≥0.80→ Mark Skill Mastered & unlock next unit.
2. Multi-Language Vernacular Curriculum Bank (src/data/curriculum.ts)
Full multilingual content in English, Hindi (हिन्दी), Gujarati (ગુજરાતી), and Tamil (தமிழ்).
STEM Units included:
Newton's Second Law of Motion (
F
=
m
⋅
a
F=m⋅a) - Physics (Grade 9)
Ohm's Law & Electric Resistance (
V
=
I
⋅
R
V=I⋅R) - Physics (Grade 10)
Fractions, Proportions & Visual Ratios - Mathematics (Grade 7)
Includes vernacular explainers, bilingual technical glossary cards, interactive quiz items, and 3-step hint ladders.
3. Interactive STEM Simulation Sandboxes (src/components/simulations/)
Newton's Second Law Sandbox: Interactive sliders for Mass (
k
g
kg) and Force (
N
N), dynamically rendering acceleration vector arrows and live animated blocks.
Ohm's Law Circuit Sandbox: Interactive voltage and resistance sliders showing live electron velocity animation and current calculation.
Ratio & Fraction Partition Sandbox: Interactive slice manipulator visualising fractional parts.
4. Vernacular Read-Aloud Voice Engine (src/engine/speechEngine.ts)
Uses Web Speech API (speechSynthesis) with automatic regional locale selection (hi-IN, gu-IN, ta-IN, en-IN) so students can listen to STEM concepts and questions for $0 cost offline.
5. AI Vernacular Doubt Solver Drawer (src/components/AITutorDrawer.tsx)
Interactive sidebar allowing students to ask doubts in Hindi, Gujarati, Tamil, or English, with contextual STEM explanations and LaTeX formula rendering.
6. Teacher TaRL Intervention Dashboard (src/components/TeacherDashboard.tsx)
Real-time Class Heatmap grid of Students 
×
× STEM Skills color-coded by BKT mastery probability.
One-click filters for "Students Needing Targeted Intervention (
P
(
L
)
<
0.40
P(L)<0.40)".
Interactive simulation toggle to demonstrate live mastery shifts.
Verification Plan
Automated Verification
Run npm run build inside C:\Users\yashd\.gemini\antigravity\scratch\gyansetu-prototype to verify zero TypeScript errors and successful production bundling.
Manual Verification
Start npm run dev and test:
Language switching between English, Hindi, Gujarati, and Tamil.
Answering quiz questions correctly and incorrectly to watch BKT mastery progress bar dynamically update.
Interactive physics sliders updating vector animations in real time.
Teacher Dashboard heatmap reflecting student mastery state.
