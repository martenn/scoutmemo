import { getWinners, pairsLabel, rankPlayers } from '../game/game';
import type { GameState } from '../game/game';

export default function Summary({ game }: { game: GameState }) {
  const solo = game.scores.length === 1;
  const winners = getWinners(game).map((player) => `Gracz ${player + 1}`);

  return (
    <section className="mx-auto max-w-3xl px-2 pt-2">
      <h2 className="text-xl font-bold">
        {solo ? `Koniec gry! Ruchy: ${game.moves}` : 'Koniec gry!'}
      </h2>
      {!solo && (
        <>
          <p className="font-bold">
            {winners.length === 1 ? `Wygrywa ${winners[0]}!` : `Remis: ${winners.join(', ')}!`}
          </p>
          <ol>
            {rankPlayers(game).map(({ player, score, rank }) => (
              <li key={player}>
                Miejsce {rank}. Gracz {player + 1}: {score} {pairsLabel(score)}
              </li>
            ))}
          </ol>
        </>
      )}
    </section>
  );
}
