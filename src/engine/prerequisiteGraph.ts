import { Skill, StudentMasteryState, LanguageCode } from '../types';
import { STEM_SKILLS } from '../data/skillGraph';

export const PREREQUISITE_THRESHOLD = 0.70; // 70% P(L) required on foundational skills

export interface PrerequisiteStatus {
  unlocked: boolean;
  missingPrereqs: {
    skill: Skill;
    currentMastery: number;
  }[];
}

export function checkPrerequisitesMastered(
  skillId: string,
  masteryMap: Record<string, StudentMasteryState>
): PrerequisiteStatus {
  const skill = STEM_SKILLS.find((s) => s.id === skillId);
  if (!skill || !skill.prerequisiteSkillIds || skill.prerequisiteSkillIds.length === 0) {
    return { unlocked: true, missingPrereqs: [] };
  }

  const missing: { skill: Skill; currentMastery: number }[] = [];

  for (const prereqId of skill.prerequisiteSkillIds) {
    const prereqSkill = STEM_SKILLS.find((s) => s.id === prereqId);
    if (!prereqSkill) continue;

    const m = masteryMap[prereqId];
    const pMastery = m ? m.pMastery : prereqSkill.bktParams.pL0;

    if (pMastery < PREREQUISITE_THRESHOLD) {
      missing.push({
        skill: prereqSkill,
        currentMastery: pMastery,
      });
    }
  }

  return {
    unlocked: missing.length === 0,
    missingPrereqs: missing,
  };
}

export function getSkillDisplayName(skill: Skill, lang: LanguageCode): string {
  return skill.name[lang] || skill.name.en;
}
