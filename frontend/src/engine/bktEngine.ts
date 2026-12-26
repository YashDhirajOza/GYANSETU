import { SkillParams } from '../types';

export const MASTERY_THRESHOLD = 0.80;
export const REMEDIAL_THRESHOLD = 0.50;
export const INTERVENTION_FLAG_THRESHOLD = 0.40;

/**
 * Client-Side Bayesian Knowledge Tracing Engine
 * Based on Corbett & Anderson (1994) standard 4-parameter BKT formulation.
 */
export function updateMastery(
  priorMastery: number,
  correct: boolean,
  params: Pick<SkillParams, 'pT' | 'pG' | 'pS'>
): number {
  const { pT, pG, pS } = params;

  const probObsGivenMastered = correct ? 1 - pS : pS;
  const probObsGivenUnmastered = correct ? pG : 1 - pG;

  const numerator = priorMastery * probObsGivenMastered;
  const denominator =
    numerator + (1 - priorMastery) * probObsGivenUnmastered;

  const posterior = denominator <= 0 ? priorMastery : numerator / denominator;

  // Apply learning transition probability P(T)
  const nextState = posterior + (1 - posterior) * pT;

  return Number(Math.min(Math.max(next_state_clamp(nextState), 0), 1).toFixed(3));
}

function next_state_clamp(v: number): number {
  return isNaN(v) ? 0.3 : v;
}

export function evaluateAttemptStatus(
  pMastery: number,
  attemptsCount: number
): 'progressing' | 'remedial' | 'mastered' | 'needs_intervention' {
  if (pMastery >= MASTERY_THRESHOLD) {
    return 'mastered';
  }
  if (pMastery < INTERVENTION_FLAG_THRESHOLD && attemptsCount >= 3) {
    return 'needs_intervention';
  }
  if (pMastery < REMEDIAL_THRESHOLD) {
    return 'remedial';
  }
  return 'progressing';
}
