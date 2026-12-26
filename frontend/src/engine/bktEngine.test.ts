import { updateMastery, evaluateAttemptStatus, MASTERY_THRESHOLD, REMEDIAL_THRESHOLD } from './bktEngine';

describe('Bayesian Knowledge Tracing (BKT) Engine Tests', () => {
  const sampleParams = { pT: 0.15, pG: 0.25, pS: 0.10 };

  test('Correct answer increases mastery probability correctly', () => {
    const prior = 0.30;
    const posterior = updateMastery(prior, true, sampleParams);
    expect(posterior).toBeGreaterThan(prior);
    // Verified calculation for prior 0.3, correct True, pS 0.1, pG 0.25, pT 0.15
    expect(posterior).toBeCloseTo(0.666, 2);
  });

  test('Incorrect answer decreases mastery probability before transition', () => {
    const prior = 0.60;
    const posterior = updateMastery(prior, false, sampleParams);
    expect(posterior).toBeLessThan(prior);
  });

  test('Mastery threshold evaluation returns correct status', () => {
    expect(evaluateAttemptStatus(MASTERY_THRESHOLD + 0.05, 2)).toBe('mastered');
    expect(evaluateAttemptStatus(REMEDIAL_THRESHOLD - 0.1, 1)).toBe('remedial');
    expect(evaluateAttemptStatus(0.32, 4)).toBe('needs_intervention');
  });
});
