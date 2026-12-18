import { getWinners, rankPlayers } from '../game/game';
import type { GameState } from '../game/game';

const BUTTON_CLASS = 'min-h-11 rounded-md border-2 border-emerald-700 px-3 font-bold';

type SummaryProps = {
  game: GameState;
  onRestart: () => void;
  onChangeSettings: () => void;
};

export default function Summary({ game, onRestart, onChangeSettings }: SummaryProps) {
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
                {rank}. Gracz {player + 1}: {score}
              </li>
            ))}
          </ol>
        </>
      )}
      <div className="mt-2 flex gap-2">
        <button type="button" onClick={onRestart} className={BUTTON_CLASS}>
          Zagraj ponownie
        </button>
        <button type="button" onClick={onChangeSettings} className={BUTTON_CLASS}>
          Zmień ustawienia
        </button>
      </div>
    </section>
  );
}
