export const LEVEL_PAIRS = { easy: 6, medium: 12, hard: 24 } as const;
export type Level = keyof typeof LEVEL_PAIRS;

export type Card = { id: number; pairId: number };

export type GameState = {
  cards: readonly Card[];
  /** Indexes into `cards` of cards that are matched. */
  matched: readonly number[];
  /** Indexes of face-up, not yet matched cards (0-2). */
  revealed: readonly number[];
  scores: readonly number[];
  currentPlayer: number;
  /** One move = two flipped cards. */
  moves: number;
  finished: boolean;
};

export type CreateGameOptions = {
  pairs: number;
  players: number;
  /** Returns a number in [0, 1), like Math.random. */
  random?: () => number;
};

/** Returns a shuffled copy (Fisher-Yates). */
export function shuffle<T>(items: readonly T[], random: () => number = Math.random): T[] {
  const result = [...items];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

export function createGame({ pairs, players, random = Math.random }: CreateGameOptions): GameState {
  const cards = shuffle(
    Array.from({ length: pairs * 2 }, (_, i) => ({ id: i, pairId: i % pairs })),
    random,
  );
  return {
    cards,
    matched: [],
    revealed: [],
    scores: Array<number>(players).fill(0),
    currentPlayer: 0,
    moves: 0,
    finished: false,
  };
}

export function isMismatchPending(state: GameState): boolean {
  return state.revealed.length === 2;
}

export function flipCard(state: GameState, index: number): GameState {
  if (
    state.finished ||
    isMismatchPending(state) ||
    state.revealed.includes(index) ||
    state.matched.includes(index) ||
    !state.cards[index]
  ) {
    return state;
  }

  const revealed = [...state.revealed, index];
  if (revealed.length === 1) return { ...state, revealed };

  const [first, second] = revealed;
  const moves = state.moves + 1;
  if (state.cards[first].pairId !== state.cards[second].pairId) {
    return { ...state, revealed, moves };
  }

  const matched = [...state.matched, first, second];
  const scores = state.scores.map((s, p) => (p === state.currentPlayer ? s + 1 : s));
  return {
    ...state,
    revealed: [],
    matched,
    scores,
    moves,
    finished: matched.length === state.cards.length,
  };
}

/** Hides the two mismatched cards and passes the turn. The UI calls it after a short delay. */
export function resolveMismatch(state: GameState): GameState {
  if (!isMismatchPending(state)) return state;
  return {
    ...state,
    revealed: [],
    currentPlayer: (state.currentPlayer + 1) % state.scores.length,
  };
}

/** Indexes of the players with the highest score (several on a tie). */
export function getWinners(state: GameState): number[] {
  const best = Math.max(...state.scores);
  return state.scores.flatMap((s, p) => (s === best ? [p] : []));
}

/** Players ordered by score, best first. Tied players share a rank. */
export function rankPlayers(state: GameState): { player: number; score: number; rank: number }[] {
  const sorted = state.scores
    .map((score, player) => ({ player, score }))
    .sort((a, b) => b.score - a.score);
  return sorted.map((entry) => ({
    ...entry,
    rank: sorted.findIndex((other) => other.score === entry.score) + 1,
  }));
}

/** "para" in the form Polish grammar requires for the count. */
export function pairsLabel(count: number): string {
  if (count === 1) return 'para';
  const lastDigit = count % 10;
  const lastTwo = count % 100;
  return lastDigit >= 2 && lastDigit <= 4 && (lastTwo < 12 || lastTwo > 14) ? 'pary' : 'par';
}
