import type { GameState } from '../game/game';

// Full class names, so Tailwind can see them. Color is only an extra cue; the name and score are text.
const PLAYER_COLORS = [
  'border-sky-600 bg-sky-100 text-sky-900',
  'border-rose-600 bg-rose-100 text-rose-900',
  'border-violet-600 bg-violet-100 text-violet-900',
  'border-orange-600 bg-orange-100 text-orange-900',
];

export default function Scoreboard({ game }: { game: GameState }) {
  if (game.scores.length === 1) {
    return <p className="mx-auto max-w-3xl px-2 pt-2 font-bold">Ruchy: {game.moves}</p>;
  }

  return (
    <ul className="mx-auto flex max-w-3xl flex-wrap gap-2 px-2 pt-2">
      {game.scores.map((score, player) => {
        const current = !game.finished && player === game.currentPlayer;
        return (
          <li
            key={player}
            aria-current={current ? 'true' : undefined}
            className={`rounded-md border-2 px-3 py-1 ${PLAYER_COLORS[player]} ${current ? 'font-bold ring-4 ring-offset-1' : 'opacity-60'}`}
          >
            Gracz {player + 1}: {score}
            {current ? ' (tura)' : ''}
          </li>
        );
      })}
    </ul>
  );
}
