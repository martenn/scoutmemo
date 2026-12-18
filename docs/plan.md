# Plan

## Decyzje

| Obszar  | Decyzja                                                                         |
| ------- | ------------------------------------------------------------------------------- |
| Front   | Astro 5 + React 19 + Tailwind 4, TypeScript strict (jak gsd)                    |
| Backend | Brak. Aplikacja statyczna, stan tylko w pamięci przeglądarki                    |
| Repo    | Jeden pakiet, bez monorepo (nie ma współdzielonych paczek)                      |
| CI      | GitHub Actions: lint, typecheck, format, build                                  |
| Deploy  | Docker (nginx-unprivileged) → GHCR → ręczny `compose pull` na Mikrus, port 8083 |
| Dane    | Brak kont, brak trwałego zapisu. Ewentualnie treść kart jako pliki w repo       |

## Etapy

Status aktualizujemy po każdym zmergowanym kroku: `[x]` gotowe, `[ ]` do zrobienia, `[~]` w toku.

- [x] **Szkielet** — build, pusta strona, CI, obraz Docker, workflow budowania obrazu.
- [x] **Sesja wymagań** — [prd.md](prd.md) z zakresem MVP.
- [x] **Pierwszy deploy** — pusta strona działa na serwerze.
- [x] **Mechanika gry** — karty z numerkami; potwierdza zasady, tury i punkty. Kroki poniżej.
- [~] **Talie i wygląd** — talie z ikonami (lucide), neutralny wygląd. Kroki poniżej.
- [ ] **Dopracowanie** — telefon/desktop, drobne poprawki po testach na zbiórce.

## Etap 4: kroki (każdy to osobny, mergowalny PR)

- [x] 1. **Logika gry** — czysty moduł TypeScript bez UI: tasowanie talii dla poziomu (12/24/48 kart), odkrywanie kart, dopasowanie pary, tury i punkty 1–4 graczy, koniec gry. Dodajemy test runner (Vitest) tylko do tej logiki, bo to jedyne miejsce z regułami wartymi testów.
- [x] 2. **Plansza** — komponent React z siatką kart (numerki), responsywna 12/24/48, kliknięcie/dotyk odkrywa kartę, para zostaje, pudło odwraca się po chwili. Bez animacji, jeden gracz.
- [x] 3. **Tury i punkty w UI** — aktywny gracz, punkty, kolejny ruch po trafieniu, zmiana tury po pudle.
- [x] 4a. **Ekran startowy i zapis ustawień** — wybór poziomu i liczby graczy, zapis w `localStorage`, „Zmień ustawienia”.
- [x] 4b. **Koniec gry: podsumowanie i „Zagraj ponownie”** — ekran podsumowania (ruchy w solo, ranking w grze wieloosobowej), „Zagraj ponownie” z tymi samymi ustawieniami.
- [x] 5. **Animacja odwracania** — CSS flip. Wchodzi po potwierdzeniu mechaniki, bo nie zmienia zasad.

Kryterium wyjścia: pełna rozgrywka na telefonie i desktopie, solo i 2–4 graczy, na kartach z numerkami.

## Etap 5: kroki (każdy to osobny, mergowalny PR)

- [x] 1. Ikony zamiast numerków: talia „Obóz i biwak”
- [ ] 2. Wybór talii na ekranie startowym i w ustawieniach + talia „Przyroda i zwierzęta”
- [ ] 3. Neutralny, minimalistyczny wygląd (paleta, karty, ekran startowy, tablica wyników)
- [ ] 4. Talie „Węzły i techniki harcerskie” i „Symbole harcerskie” (wymaga decyzji o źródle ikon i o znakach ZHP)

## Do ustalenia (właściciel)

- Nazwa domeny / subdomena.
- Czy deploy ma startować automatycznie po merge do `main` (dziś ręcznie).
- Źródło grafik i treści (prawa, znaki ZHP).
