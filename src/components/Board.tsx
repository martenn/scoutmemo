import { useEffect, useState } from 'react';
import {
  createGame,
  flipCard,
  isMismatchPending,
  resolveMismatch,
  LEVEL_PAIRS,
} from '../game/game';
import type { Level } from '../game/game';
import Scoreboard from './Scoreboard';

const MISMATCH_DELAY_MS = 800;

// Full class names, so Tailwind can see them. Portrait phones get the rotated grid.
const GRID_CLASSES: Record<Level, string> = {
  easy: 'grid-cols-4 portrait:grid-cols-3',
  medium: 'grid-cols-6 portrait:grid-cols-4',
  hard: 'grid-cols-8 portrait:grid-cols-6',
};

export default function Board({ level, players }: { level: Level; players: number }) {
  const [game, setGame] = useState(() => createGame({ pairs: LEVEL_PAIRS[level], players }));
  const mismatchPending = isMismatchPending(game);

  useEffect(() => {
    if (!mismatchPending) return;
    const timer = setTimeout(() => setGame(resolveMismatch), MISMATCH_DELAY_MS);
    return () => clearTimeout(timer);
  }, [mismatchPending]);

  return (
    <>
      <Scoreboard game={game} />
      <div className={`mx-auto grid w-full max-w-3xl gap-1 p-2 sm:gap-2 ${GRID_CLASSES[level]}`}>
        {game.cards.map((card, index) => {
          const matched = game.matched.includes(index);
          const faceUp = matched || game.revealed.includes(index);
          const color = matched
            ? 'bg-green-200 text-green-900'
            : faceUp
              ? 'bg-amber-100 text-amber-900'
              : 'bg-emerald-700';
          return (
            <button
              key={card.id}
              type="button"
              onClick={() => setGame((state) => flipCard(state, index))}
              aria-label={faceUp ? `Karta ${card.pairId + 1}` : 'Zakryta karta'}
              className={`aspect-square rounded-md text-xl font-bold sm:text-3xl ${color}`}
            >
              {faceUp ? card.pairId + 1 : null}
            </button>
          );
        })}
      </div>
    </>
  );
}
