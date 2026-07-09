import { Skill } from '../types';

export const STEM_SKILLS: Skill[] = [
  {
    id: 'phy-newton2-01',
    subject: 'physics',
    grade: 9,
    unit: "Newton's Laws of Motion",
    name: {
      en: "Newton's Second Law (F = m · a)",
      hi: "न्यूटन का गति का दूसरा नियम (F = m · a)",
      gu: "ન્યૂટનનો ગતિનો બીજો નિયમ (F = m · a)",
      ta: "நியூட்டனின் இரண்டாம் விதி (F = m · a)",
    },
    prerequisiteSkillIds: [],
    bktParams: {
      skillId: 'phy-newton2-01',
      pL0: 0.30,
      pT: 0.18,
      pG: 0.25,
      pS: 0.10,
    },
  },
  {
    id: 'phy-ohm-01',
    subject: 'physics',
    grade: 10,
    unit: "Electricity & Circuits",
    name: {
      en: "Ohm's Law & Electrical Resistance (V = I · R)",
      hi: "ओम का नियम और विद्युत प्रतिरोध (V = I · R)",
      gu: "ઓહ્મનો નિયમ અને વિદ્યુત અવરોધ (V = I · R)",
      ta: "ஓம் விதி மற்றும் மின்தடை (V = I · R)",
    },
    prerequisiteSkillIds: [],
    bktParams: {
      skillId: 'phy-ohm-01',
      pL0: 0.28,
      pT: 0.16,
      pG: 0.20,
      pS: 0.12,
    },
  },
  {
    id: 'math-frac-01',
    subject: 'math',
    grade: 7,
    unit: "Fractions & Proportions",
    name: {
      en: "Visual Fraction Partitioning & Ratios",
      hi: "भिन्न विभाजन और अनुपात विज़ुअलाइज़ेशन",
      gu: "અપૂર્ણાંક વિભાજન અને ગુણોત્તર સમજ",
      ta: "பின்னங்கள் மற்றும் விகிதங்கள்",
    },
    prerequisiteSkillIds: [],
    bktParams: {
      skillId: 'math-frac-01',
      pL0: 0.35,
      pT: 0.20,
      pG: 0.25,
      pS: 0.08,
    },
  },
];
