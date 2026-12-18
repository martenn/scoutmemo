import type { GameState } from '../game/game';

import { PLAYER_COLORS } from './playerColors';

export default function Scoreboard({ game }: { game: GameState }) {
  if (game.scores.length === 1) {
    return <p className="mx-auto max-w-3xl px-2 pt-2 font-bold">Ruchy: {game.moves}</p>;
  }

  return (
    <ul className="mx-auto flex max-w-3xl flex-wrap gap-2 px-2 pt-2">
      {game.scores.map((score, player) => {
        const current = player === game.currentPlayer;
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
