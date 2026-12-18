import { useState } from 'react';
import { MAX_PLAYERS } from '../game/settings';
import type { Settings } from '../game/settings';

const LEVELS = [
  { level: 'easy', label: 'Łatwy', cards: '12 kart' },
  { level: 'medium', label: 'Średni', cards: '24 karty' },
  { level: 'hard', label: 'Trudny', cards: '48 kart' },
] as const;

const PLAYER_COUNTS = Array.from({ length: MAX_PLAYERS }, (_, i) => i + 1);

const OPTION_CLASSES =
  'flex min-h-14 cursor-pointer items-center justify-center rounded-md border-2 border-emerald-700 px-3 text-center text-lg has-checked:bg-emerald-700 has-checked:font-bold has-checked:text-white has-focus-visible:ring-4';

export default function StartScreen({
  initial,
  onStart,
}: {
  initial: Settings;
  onStart: (settings: Settings) => void;
}) {
  const [level, setLevel] = useState(initial.level);
  const [players, setPlayers] = useState(initial.players);

  return (
    <form
      className="mx-auto flex max-w-xl flex-col gap-6 p-4"
      onSubmit={(event) => {
        event.preventDefault();
        onStart({ level, players });
      }}
    >
      <h1 className="text-3xl font-bold">Scoutmemo</h1>

      <fieldset className="flex flex-col gap-2">
        <legend className="mb-2 text-xl font-bold">Poziom</legend>
        {LEVELS.map((option) => (
          <label key={option.level} className={OPTION_CLASSES}>
            <input
              type="radio"
              name="level"
              value={option.level}
              checked={level === option.level}
              onChange={() => setLevel(option.level)}
              className="sr-only"
            />
            {option.label} ({option.cards})
          </label>
        ))}
      </fieldset>

      <fieldset>
        <legend className="mb-2 text-xl font-bold">Liczba graczy</legend>
        <div className="grid grid-cols-4 gap-2">
          {PLAYER_COUNTS.map((count) => (
            <label key={count} className={OPTION_CLASSES}>
              <input
                type="radio"
                name="players"
                value={count}
                checked={players === count}
                onChange={() => setPlayers(count)}
                className="sr-only"
              />
              {count}
            </label>
          ))}
        </div>
      </fieldset>

      <button
        type="submit"
        className="min-h-14 rounded-md bg-emerald-700 text-xl font-bold text-white"
      >
        Start
      </button>
    </form>
  );
}
