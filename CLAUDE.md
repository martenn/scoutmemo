# CLAUDE.md

Scoutmemo: statyczna, przeglądarkowa gra memo o harcerstwie. Bez backendu, bez logowania, bez trwałego zapisu.
Wymagania: `docs/requirements.md`, plan: `docs/plan.md`.

## Zasady

- Najprościej jak się da. Żadnych abstrakcji, bibliotek ani dokumentów "na zapas".
- Stack: Astro (strony) + React (interaktywność) + Tailwind. Backend nie istnieje; nie dodawaj go bez decyzji właściciela.
- Komponenty małe, funkcyjne, hooki. Stan lokalny w React. UI z shadcn dodawaj dopiero, gdy faktycznie potrzebny.
- Komentarze tylko tam, gdzie wyjaśniają "dlaczego".
- Treść UI po polsku (`lang="pl"`), identyfikatory w kodzie po angielsku.

## Walidacja (przed uznaniem zadania za skończone)

`pnpm validate` — lint, typecheck, format:check, build. Musi przechodzić.

## Deploy

Zobacz README. Port 8083, `network_mode: host` (ograniczenia Mikrus LXC). Dokumentację zmieniaj razem z kodem.
