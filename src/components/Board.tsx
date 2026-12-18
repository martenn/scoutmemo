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
import { PLAYER_TINTS } from './playerColors';
import { BUTTON_CLASS } from './styles';
import Summary from './Summary';

const MISMATCH_DELAY_MS = 800;

// Full class names, so Tailwind can see them. Portrait phones get the rotated grid.
const GRID_CLASSES: Record<Level, string> = {
  easy: 'grid-cols-4 portrait:grid-cols-3',
  medium: 'grid-cols-6 portrait:grid-cols-4',
  hard: 'grid-cols-8 portrait:grid-cols-6',
};

type BoardProps = {
  level: Level;
  players: number;
  onRestart: () => void;
  onChangeSettings: () => void;
};

export default function Board({ level, players, onRestart, onChangeSettings }: BoardProps) {
  const [game, setGame] = useState(() => createGame({ pairs: LEVEL_PAIRS[level], players }));
  const mismatchPending = isMismatchPending(game);

  useEffect(() => {
    if (!mismatchPending) return;
    const timer = setTimeout(() => setGame(resolveMismatch), MISMATCH_DELAY_MS);
    return () => clearTimeout(timer);
  }, [mismatchPending]);

  // Solo and finished games stay neutral.
  const tint = game.scores.length > 1 && !game.finished ? PLAYER_TINTS[game.currentPlayer] : '';

  return (
    <div className={`min-h-screen ${tint}`}>
      {game.finished ? (
        <Summary game={game} onRestart={onRestart} onChangeSettings={onChangeSettings} />
      ) : (
        <div className="mx-auto max-w-3xl px-2 pt-2">
          <button type="button" onClick={onChangeSettings} className={BUTTON_CLASS}>
            Zmień ustawienia
          </button>
        </div>
      )}
      {!game.finished && <Scoreboard game={game} />}
      <div className={`mx-auto grid w-full max-w-3xl gap-1 p-2 sm:gap-2 ${GRID_CLASSES[level]}`}>
        {game.cards.map((card, index) => {
          const matched = game.matched.includes(index);
          const faceUp = matched || game.revealed.includes(index);
          const faceColor = matched ? 'bg-green-200 text-green-900' : 'bg-amber-100 text-amber-900';
          return (
            <button
              key={card.id}
              type="button"
              onClick={() => setGame((state) => flipCard(state, index))}
              aria-label={faceUp ? `Karta ${card.pairId + 1}` : 'Zakryta karta'}
              className="aspect-square perspective-midrange rounded-md text-xl font-bold sm:text-3xl"
            >
              <span
                className={`relative block size-full transition-transform duration-300 ease-in-out transform-3d motion-reduce:transition-none ${faceUp ? 'rotate-y-180' : ''}`}
              >
                <span className="absolute inset-0 rounded-md bg-emerald-700 backface-hidden" />
                <span
                  className={`absolute inset-0 flex rotate-y-180 items-center justify-center rounded-md backface-hidden ${faceColor}`}
                >
                  {faceUp ? card.pairId + 1 : null}
                </span>
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
