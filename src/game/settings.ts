import { LEVEL_PAIRS } from './game';
import type { Level } from './game';

export type Settings = { level: Level; players: number };

export const DEFAULT_SETTINGS: Settings = { level: 'easy', players: 1 };
export const MAX_PLAYERS = 4;

const STORAGE_KEY = 'scoutmemo:settings';

/** Anything that is not a valid settings object falls back to the defaults. */
export function parseSettings(value: unknown): Settings {
  if (typeof value !== 'object' || value === null) return DEFAULT_SETTINGS;
  const { level, players } = value as Record<string, unknown>;
  if (typeof level !== 'string' || !Object.hasOwn(LEVEL_PAIRS, level)) return DEFAULT_SETTINGS;
  if (!Number.isInteger(players) || (players as number) < 1 || (players as number) > MAX_PLAYERS) {
    return DEFAULT_SETTINGS;
  }
  return { level: level as Level, players: players as number };
}

// Storage can be unavailable (private mode, blocked cookies), so it never throws.
export function loadSettings(): Settings {
  try {
    return parseSettings(JSON.parse(localStorage.getItem(STORAGE_KEY) ?? 'null'));
  } catch {
    return DEFAULT_SETTINGS;
  }
}

export function saveSettings(settings: Settings): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
  } catch {
    // Settings just will not be remembered.
  }
}
