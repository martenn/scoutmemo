import { describe, expect, it } from 'vitest';
import { DEFAULT_SETTINGS, parseSettings } from './settings';

describe('parseSettings', () => {
  it('keeps valid settings', () => {
    expect(parseSettings({ level: 'hard', players: 4 })).toEqual({ level: 'hard', players: 4 });
  });

  it.each([
    ['null', null],
    ['a string', 'easy'],
    ['an empty object', {}],
    ['an unknown level', { level: 'extreme', players: 2 }],
    ['an inherited property as level', { level: 'toString', players: 2 }],
    ['zero players', { level: 'easy', players: 0 }],
    ['five players', { level: 'easy', players: 5 }],
    ['fractional players', { level: 'easy', players: 1.5 }],
    ['players as text', { level: 'easy', players: '2' }],
  ])('falls back to defaults for %s', (_name, value) => {
    expect(parseSettings(value)).toEqual(DEFAULT_SETTINGS);
  });
});
