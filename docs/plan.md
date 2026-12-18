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

1. **Szkielet** — gotowe: build, pusta strona, CI, obraz Docker, workflow deploy.
2. **Sesja wymagań** — przejść pytania z [requirements.md](requirements.md), spisać decyzje, wyciąć zakres MVP.
3. **Pierwszy deploy** — jednorazowa konfiguracja serwera (README), pusta strona pod docelową subdomeną.
4. **MVP** — zakres z etapu 2.
5. **Treść i dopracowanie** — karty/grafiki, dostępność, mobile.

## Do ustalenia (właściciel)

- Nazwa domeny / subdomena.
- Czy deploy ma startować automatycznie po merge do `main` (dziś ręcznie).
- Źródło grafik i treści (prawa, znaki ZHP).
