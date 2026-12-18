import {
  Axe,
  Backpack,
  Binoculars,
  Bird,
  Cloud,
  CookingPot,
  Compass,
  Droplet,
  Fish,
  Flag,
  Flame,
  Flashlight,
  Footprints,
  Leaf,
  Map,
  Moon,
  Mountain,
  Shovel,
  Snowflake,
  Star,
  Sun,
  Tent,
  TreePine,
  Umbrella,
  Utensils,
  Waves,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { shuffle } from './game';

export type DeckIcon = {
  icon: LucideIcon;
  /** Polish, used as the card's aria-label. */ name: string;
};
export type Deck = { name: string; icons: readonly DeckIcon[] };

export const CAMP_DECK: Deck = {
  name: 'Obóz i biwak',
  icons: [
    { icon: Tent, name: 'Namiot' },
    { icon: Flame, name: 'Ognisko' },
    { icon: Compass, name: 'Kompas' },
    { icon: Map, name: 'Mapa' },
    { icon: Backpack, name: 'Plecak' },
    { icon: TreePine, name: 'Drzewo' },
    { icon: Mountain, name: 'Góry' },
    { icon: Binoculars, name: 'Lornetka' },
    { icon: Flashlight, name: 'Latarka' },
    { icon: Axe, name: 'Siekiera' },
    { icon: CookingPot, name: 'Kociołek' },
    { icon: Footprints, name: 'Ślady' },
    { icon: Moon, name: 'Księżyc' },
    { icon: Star, name: 'Gwiazda' },
    { icon: Droplet, name: 'Kropla wody' },
    { icon: Umbrella, name: 'Parasol' },
    { icon: Fish, name: 'Ryba' },
    { icon: Shovel, name: 'Łopata' },
    { icon: Utensils, name: 'Sztućce' },
    { icon: Sun, name: 'Słońce' },
    { icon: Cloud, name: 'Chmura' },
    { icon: Bird, name: 'Ptak' },
    { icon: Leaf, name: 'Liść' },
    { icon: Flag, name: 'Flaga' },
    { icon: Snowflake, name: 'Śnieżynka' },
    { icon: Waves, name: 'Fale' },
  ],
};

/** `count` different random icons from the deck, one per pair. */
export function pickIcons(deck: Deck, count: number, random?: () => number): DeckIcon[] {
  return shuffle(deck.icons, random).slice(0, count);
}
