import { describe, expect, it } from 'vitest';
import { CAMP_DECK, pickIcons } from './decks';

describe('CAMP_DECK', () => {
  it('has at least 24 icons with unique names and components', () => {
    const { icons } = CAMP_DECK;
    expect(icons.length).toBeGreaterThanOrEqual(24);
    expect(new Set(icons.map((i) => i.name)).size).toBe(icons.length);
    expect(new Set(icons.map((i) => i.icon)).size).toBe(icons.length);
  });
});

describe('pickIcons', () => {
  it('returns the requested number of distinct icons', () => {
    const picked = pickIcons(CAMP_DECK, 24);
    expect(picked).toHaveLength(24);
    expect(new Set(picked).size).toBe(24);
  });
});
