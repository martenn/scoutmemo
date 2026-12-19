import { describe, expect, it } from 'vitest';
import {
  LEVEL_PAIRS,
  createGame,
  flipCard,
  getWinners,
  pairsLabel,
  rankPlayers,
  resolveMismatch,
  type GameState,
} from './game';

const noShuffle = () => 0.999999; // keeps Fisher-Yates a no-op swap with itself

function newGame(pairs: number, players: number) {
  return createGame({ pairs, players, random: noShuffle });
}

/** Index of the other card of the same pair. */
function partner(state: GameState, index: number) {
  return state.cards.findIndex((c, i) => i !== index && c.pairId === state.cards[index].pairId);
}

/** Index of a card of a different pair than `index`. */
function other(state: GameState, index: number) {
  return state.cards.findIndex((c) => c.pairId !== state.cards[index].pairId);
}

function flipMatch(state: GameState, index: number) {
  return flipCard(flipCard(state, index), partner(state, index));
}

function flipMiss(state: GameState, index: number) {
  return flipCard(flipCard(state, index), other(state, index));
}

describe('createGame', () => {
  it.each([
    ['easy', 12],
    ['medium', 24],
    ['hard', 48],
  ] as const)('level %s has %i cards', (level, size) => {
    expect(newGame(LEVEL_PAIRS[level], 1).cards).toHaveLength(size);
  });

  it('puts each pair on the board exactly twice, with unique ids', () => {
    const { cards } = createGame({ pairs: 24, players: 1 });
    const counts = new Map<number, number>();
    for (const c of cards) counts.set(c.pairId, (counts.get(c.pairId) ?? 0) + 1);
    expect(counts.size).toBe(24);
    expect([...counts.values()].every((n) => n === 2)).toBe(true);
    expect(new Set(cards.map((c) => c.id)).size).toBe(48);
  });

  it('shuffles using the injected random', () => {
    const shuffled = createGame({ pairs: 6, players: 1, random: () => 0 });
    expect(shuffled.cards).not.toEqual(newGame(6, 1).cards);
  });

  it('starts with zero scores for every player', () => {
    expect(newGame(6, 3).scores).toEqual([0, 0, 0]);
  });
});

describe('turns', () => {
  it('match keeps the turn and adds a point', () => {
    const state = flipMatch(newGame(6, 2), 0);
    expect(state.scores).toEqual([1, 0]);
    expect(state.currentPlayer).toBe(0);
    expect(state.matched).toHaveLength(2);
    expect(state.revealed).toEqual([]);
  });

  it('mismatch keeps cards revealed and passes the turn only after resolve', () => {
    const missed = flipMiss(newGame(6, 2), 0);
    expect(missed.revealed).toHaveLength(2);
    expect(missed.currentPlayer).toBe(0);
    const resolved = resolveMismatch(missed);
    expect(resolved.revealed).toEqual([]);
    expect(resolved.currentPlayer).toBe(1);
    expect(resolved.scores).toEqual([0, 0]);
  });

  it('wraps from the last player to the first', () => {
    let state = newGame(6, 2);
    state = resolveMismatch(flipMiss(state, 0));
    state = resolveMismatch(flipMiss(state, 0));
    expect(state.currentPlayer).toBe(0);
  });

  it('resolveMismatch without a pending mismatch changes nothing', () => {
    const state = flipCard(newGame(6, 2), 0);
    expect(resolveMismatch(state)).toBe(state);
  });
});

describe('ignored flips', () => {
  it('ignores an already revealed card', () => {
    const state = flipCard(newGame(6, 1), 0);
    expect(flipCard(state, 0)).toBe(state);
  });

  it('ignores a matched card', () => {
    const state = flipMatch(newGame(6, 1), 0);
    expect(flipCard(state, 0)).toBe(state);
  });

  it('ignores any flip while a mismatch is pending', () => {
    const state = flipMiss(newGame(6, 2), 0);
    const free = state.cards.findIndex((_, i) => !state.revealed.includes(i));
    expect(flipCard(state, free)).toBe(state);
  });

  it('ignores an out-of-range index', () => {
    const state = newGame(6, 1);
    expect(flipCard(state, 99)).toBe(state);
  });

  it('does not mutate the previous state', () => {
    const state = newGame(6, 1);
    flipCard(state, 0);
    expect(state.revealed).toEqual([]);
  });
});

describe('moves', () => {
  it('counts one move per two flipped cards', () => {
    let state = newGame(6, 1);
    state = flipCard(state, 0);
    expect(state.moves).toBe(0);
    state = resolveMismatch(flipCard(state, other(state, 0)));
    expect(state.moves).toBe(1);
    state = flipMatch(state, 0);
    expect(state.moves).toBe(2);
  });
});

describe('game end', () => {
  function playAll(state: GameState, matchesBy: (pairNo: number) => number) {
    // A mismatch needs two unmatched pairs, so the last pair cannot change the player.
    let pairNo = 0;
    for (let pairId = 0; pairId < state.cards.length / 2; pairId++) {
      const wanted = matchesBy(pairNo++);
      while (state.currentPlayer !== wanted) {
        const unmatched = state.cards.map((_, i) => i).filter((i) => !state.matched.includes(i));
        const a = unmatched[0];
        const b = unmatched.find((i) => state.cards[i].pairId !== state.cards[a].pairId)!;
        state = resolveMismatch(flipCard(flipCard(state, a), b));
      }
      const first = state.cards.findIndex(
        (c, i) => c.pairId === pairId && !state.matched.includes(i),
      );
      state = flipMatch(state, first);
    }
    return state;
  }

  it('finishes when all pairs are matched', () => {
    const state = flipMatch(newGame(2, 1), 0);
    expect(state.finished).toBe(false);
    const done = flipMatch(
      state,
      state.cards.findIndex((_, i) => !state.matched.includes(i)),
    );
    expect(done.finished).toBe(true);
  });

  it('ignores flips after the end', () => {
    const done = playAll(newGame(2, 1), () => 0);
    expect(flipCard(done, 0)).toBe(done);
  });

  it('returns a single winner', () => {
    const done = playAll(newGame(3, 2), (n) => (n === 0 ? 0 : 1));
    expect(done.scores).toEqual([1, 2]);
    expect(getWinners(done)).toEqual([1]);
  });

  it('returns all tied players', () => {
    const done = playAll(newGame(4, 2), (n) => (n < 2 ? 0 : 1));
    expect(done.scores).toEqual([2, 2]);
    expect(getWinners(done)).toEqual([0, 1]);
  });
});

describe('rankPlayers', () => {
  it('orders by score and gives tied players the same rank', () => {
    const state = { ...newGame(4, 4), scores: [1, 3, 1, 0] };
    expect(rankPlayers(state)).toEqual([
      { player: 1, score: 3, rank: 1 },
      { player: 0, score: 1, rank: 2 },
      { player: 2, score: 1, rank: 2 },
      { player: 3, score: 0, rank: 4 },
    ]);
  });
});

describe('pairsLabel', () => {
  it.each([
    [0, 'par'],
    [1, 'para'],
    [2, 'pary'],
    [4, 'pary'],
    [5, 'par'],
    [12, 'par'],
    [14, 'par'],
    [22, 'pary'],
    [24, 'pary'],
  ])('%i -> %s', (count, label) => {
    expect(pairsLabel(count)).toBe(label);
  });
});
