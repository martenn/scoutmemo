import { useEffect, useState } from 'react';
import { DEFAULT_SETTINGS, loadSettings, saveSettings } from '../game/settings';
import type { Settings } from '../game/settings';
import Board from './Board';
import StartScreen from './StartScreen';

export default function App() {
  const [saved, setSaved] = useState(DEFAULT_SETTINGS);
  // Bumped on every Start, so Board remounts with a fresh game.
  const [gameId, setGameId] = useState(0);
  const [playing, setPlaying] = useState(false);

  // Stored values are applied after mount, so the server and first client render match.
  // eslint-disable-next-line react-hooks/set-state-in-effect -- reading localStorage during render would cause a hydration mismatch
  useEffect(() => setSaved(loadSettings()), []);

  function start(settings: Settings) {
    saveSettings(settings);
    setSaved(settings);
    setGameId((id) => id + 1);
    setPlaying(true);
  }

  if (!playing) {
    // The key remounts the form once the stored settings arrive.
    return <StartScreen key={`${saved.level}-${saved.players}`} initial={saved} onStart={start} />;
  }

  return (
    <Board
      key={gameId}
      level={saved.level}
      players={saved.players}
      onRestart={() => setGameId((id) => id + 1)}
      onChangeSettings={() => setPlaying(false)}
    />
  );
}
