import { Skill } from '../types';

export const STEM_SKILLS: Skill[] = [
  // ── PHYSICS ──────────────────────────────────────────────────────────────
  {
    id: 'phy-newton2-01',
    subject: 'physics',
    grade: 9,
    unit: "Newton's Laws of Motion",
    name: {
      en: "Newton's Second Law (F = m·a)",
      hi: "न्यूटन का गति का दूसरा नियम (F = m·a)",
      gu: "ન્યૂટનનો ગતિનો બીજો નિયમ (F = m·a)",
      ta: "நியூட்டனின் இரண்டாம் விதி (F = m·a)",
    },
    prerequisiteSkillIds: [],
    bktParams: { skillId: 'phy-newton2-01', pL0: 0.30, pT: 0.18, pG: 0.25, pS: 0.10 },
  },
  {
    id: 'phy-ohm-01',
    subject: 'physics',
    grade: 10,
    unit: "Electricity & Circuits",
    name: {
      en: "Ohm's Law (V = I·R)",
      hi: "ओम का नियम (V = I·R)",
      gu: "ઓહ્મનો નિયમ (V = I·R)",
      ta: "ஓம் விதி (V = I·R)",
    },
    prerequisiteSkillIds: [],
    bktParams: { skillId: 'phy-ohm-01', pL0: 0.28, pT: 0.16, pG: 0.20, pS: 0.12 },
  },
  // ── MATHEMATICS ──────────────────────────────────────────────────────────
  {
    id: 'math-frac-01',
    subject: 'math',
    grade: 7,
    unit: "Fractions & Proportions",
    name: {
      en: "Visual Fraction Partitioning & Ratios",
      hi: "भिन्न विभाजन और अनुपात",
      gu: "અપૂર્ણાંક વિભાજન અને ગુણોત્તર",
      ta: "பின்னங்கள் மற்றும் விகிதங்கள்",
    },
    prerequisiteSkillIds: [],
    bktParams: { skillId: 'math-frac-01', pL0: 0.35, pT: 0.20, pG: 0.25, pS: 0.08 },
  },
  // ── CHEMISTRY ────────────────────────────────────────────────────────────
  {
    id: 'chem-periodic-01',
    subject: 'chemistry',
    grade: 9,
    unit: "Periodic Table & Elements",
    name: {
      en: "Periodic Table — Groups, Periods & Trends",
      hi: "आवर्त सारणी — वर्ग, आवर्त और प्रवृत्तियाँ",
      gu: "આવર્ત કોષ્ટક — સમૂહ, આવર્ત અને વૃત્તિઓ",
      ta: "ஆவர்த்தன அட்டவணை — குழுக்கள் மற்றும் போக்குகள்",
    },
    prerequisiteSkillIds: [],
    bktParams: { skillId: 'chem-periodic-01', pL0: 0.25, pT: 0.15, pG: 0.20, pS: 0.12 },
  },
  {
    id: 'chem-acid-base-01',
    subject: 'chemistry',
    grade: 10,
    unit: "Acids, Bases & Salts",
    name: {
      en: "Acids, Bases & pH Scale",
      hi: "अम्ल, क्षार और pH पैमाना",
      gu: "એસિડ, બેઝ અને pH સ્કેલ",
      ta: "அமிலங்கள், காரங்கள் மற்றும் pH அளவுகோல்",
    },
    prerequisiteSkillIds: ['chem-periodic-01'],
    bktParams: { skillId: 'chem-acid-base-01', pL0: 0.28, pT: 0.16, pG: 0.22, pS: 0.10 },
  },
  // ── BIOLOGY ──────────────────────────────────────────────────────────────
  {
    id: 'bio-cell-01',
    subject: 'biology',
    grade: 8,
    unit: "Cell Structure & Functions",
    name: {
      en: "Cell: The Basic Unit of Life",
      hi: "कोशिका: जीवन की मूल इकाई",
      gu: "કોષ: જીવનનો મૂળ એકમ",
      ta: "செல்: உயிரின் அடிப்படை அலகு",
    },
    prerequisiteSkillIds: [],
    bktParams: { skillId: 'bio-cell-01', pL0: 0.32, pT: 0.18, pG: 0.25, pS: 0.09 },
  },
  {
    id: 'bio-photosynthesis-01',
    subject: 'biology',
    grade: 9,
    unit: "Life Processes",
    name: {
      en: "Photosynthesis: Light to Chemical Energy",
      hi: "प्रकाश संश्लेषण: प्रकाश से रासायनिक ऊर्जा",
      gu: "પ્રકાશ સંશ્લેષણ: પ્રકાશ ઊર્જા",
      ta: "ஒளிச்சேர்க்கை: ஒளி ஆற்றல் மாற்றம்",
    },
    prerequisiteSkillIds: ['bio-cell-01'],
    bktParams: { skillId: 'bio-photosynthesis-01', pL0: 0.28, pT: 0.15, pG: 0.20, pS: 0.11 },
  },
];
