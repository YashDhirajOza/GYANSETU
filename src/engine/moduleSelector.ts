import { Skill, MicroModule } from '../types';
import { MASTERY_THRESHOLD } from './bktEngine';

/**
 * Evaluates the prerequisite graph to determine the next optimal micro-module.
 * Ensures a student is NEVER surfaced a skill whose prerequisites are unmastered.
 */
export function pickNextSkill(
  masteryMap: Record<string, number>,
  skillGraph: Skill[],
  currentUnit?: string
): Skill | null {
  const eligibleSkills = skillGraph.filter((skill) => {
    if (currentUnit && skill.unit !== currentUnit) {
      return false;
    }
    // Check if every prerequisite skill ID has mastery >= MASTERY_THRESHOLD
    const allPrereqsMet = skill.prerequisiteSkillIds.every(
      (prereqId) => (masteryMap[prereqId] ?? 0.3) >= MASTERY_THRESHOLD
    );
    return allPrereqsMet && (masteryMap[skill.id] ?? 0.3) < MASTERY_THRESHOLD;
  });

  if (eligibleSkills.length === 0) {
    return null;
  }

  // Pick the eligible skill with the lowest current mastery probability
  eligibleSkills.sort(
    (a, b) => (masteryMap[a.id] ?? 0.3) - (masteryMap[b.id] ?? 0.3)
  );

  return eligibleSkills[0];
}

export function pickModuleForSkill(
  skillId: string,
  modules: MicroModule[],
  currentMastery: number
): MicroModule | null {
  const skillModules = modules.filter((m) => m.skillId === skillId);
  if (skillModules.length === 0) return null;

  // If mastery is very low (< 0.50), return difficulty 1 or remedial simulation module
  if (currentMastery < 0.50) {
    const remedial = skillModules.find((m) => m.difficulty === 1);
    return remedial || skillModules[0];
  }
  // If intermediate (0.50 - 0.79), return difficulty 2
  const intermediate = skillModules.find((m) => m.difficulty === 2);
  return intermediate || skillModules[0];
}
