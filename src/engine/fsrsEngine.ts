/**
 * FSRS-5 Spaced Repetition Engine for GyanSetu
 * Based on: https://github.com/open-spaced-repetition/fsrs4anki
 * Free-tier replacement for Anki/SuperMemo — runs 100% client-side.
 *
 * States: New → Learning → Review → Relearning
 * Core formula: R(t) = (1 + FACTOR * t / S) ^ DECAY
 */

export type FSRSRating = 1 | 2 | 3 | 4; // Again=1, Hard=2, Good=3, Easy=4

export interface FSRSCard {
  skillId: string;
  stability: number;  // S — retention half-life in days
  difficulty: number; // D — inherent difficulty (0–1)
  due: Date;
  lastReview: Date;
  state: 'new' | 'learning' | 'review' | 'relearning';
  reps: number;
  lapses: number;
}

// FSRS-5 default weights (from open-spaced-repetition training)
const DECAY = -0.5;
const FACTOR = 19 / 81;

const W = [
  0.4197, 1.1829, 3.1262, 15.4722,
  7.2102, 0.5316, 1.0651, 0.0589,
  1.5330, 0.1544, 1.0070, 1.9395,
  0.1100, 0.2900, 2.2700, 0.1400,
  2.9898,
];

function retrievability(elapsedDays: number, stability: number): number {
  return Math.pow(1 + (FACTOR * elapsedDays) / stability, DECAY);
}

function initialDifficulty(rating: FSRSRating): number {
  return W[4] - Math.exp(W[5] * (rating - 1)) + 1;
}

function initialStability(rating: FSRSRating): number {
  return Math.max(W[rating - 1], 0.1);
}

function nextStability(
  D: number,
  S: number,
  R: number,
  rating: FSRSRating
): number {
  if (rating === 1) {
    // Forgetting — relearning
    return W[11] * Math.pow(D, -W[12]) * (Math.pow(S + 1, W[13]) - 1) * Math.exp(W[14] * (1 - R));
  }
  const hardPenalty = rating === 2 ? W[15] : 1;
  const easyBonus = rating === 4 ? W[16] : 1;
  return S * (Math.exp(W[8]) * (11 - D) * Math.pow(S, -W[9]) * (Math.exp(W[10] * (1 - R)) - 1) * hardPenalty * easyBonus + 1);
}

function nextDifficulty(D: number, rating: FSRSRating): number {
  const delta = rating === 1 ? W[6] : rating === 4 ? -W[6] : 0;
  return Math.min(Math.max(D - W[7] * delta, 1), 10);
}

/**
 * Schedule a card after reviewing with a given rating (1-4).
 * Returns the updated FSRSCard with new due date and stability.
 */
export function scheduleFSRS(card: FSRSCard, rating: FSRSRating, now: Date = new Date()): FSRSCard {
  const updated = { ...card };
  updated.lastReview = now;
  updated.reps += 1;

  if (card.state === 'new') {
    updated.difficulty = initialDifficulty(rating);
    updated.stability = initialStability(rating);
    updated.state = rating === 1 ? 'learning' : 'review';
    updated.lapses = 0;
  } else {
    const elapsedDays = Math.max(0, (now.getTime() - card.lastReview.getTime()) / (1000 * 60 * 60 * 24));
    const R = retrievability(elapsedDays, card.stability);
    updated.difficulty = nextDifficulty(card.difficulty, rating);
    updated.stability = nextStability(card.difficulty, card.stability, R, rating);
    if (rating === 1) {
      updated.lapses += 1;
      updated.state = 'relearning';
    } else {
      updated.state = 'review';
    }
  }

  // Calculate next review interval in days
  const intervalDays = Math.round(
    updated.stability * (Math.pow(0.9 / (1 + FACTOR * 0), -1 / DECAY) - 1)
  );

  const nextDue = new Date(now);
  nextDue.setDate(nextDue.getDate() + Math.max(intervalDays, 1));
  updated.due = nextDue;

  return updated;
}

/**
 * Create a fresh FSRS card for a new skill.
 */
export function createFSRSCard(skillId: string): FSRSCard {
  const now = new Date();
  return {
    skillId,
    stability: 1,
    difficulty: 5,
    due: now,
    lastReview: now,
    state: 'new',
    reps: 0,
    lapses: 0,
  };
}

/**
 * Get all cards due for review now (due <= now).
 */
export function getDueCards(cards: FSRSCard[]): FSRSCard[] {
  const now = new Date();
  return cards.filter((c) => c.due <= now || c.state === 'new').sort(
    (a, b) => a.due.getTime() - b.due.getTime()
  );
}

/**
 * Calculate days until next review.
 */
export function daysUntilDue(card: FSRSCard): number {
  const now = new Date();
  const diff = card.due.getTime() - now.getTime();
  return Math.max(0, Math.round(diff / (1000 * 60 * 60 * 24)));
}
