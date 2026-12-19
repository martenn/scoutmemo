# CLAUDE.md

Scoutmemo: statyczna, przeglądarkowa gra memo o harcerstwie. Bez backendu, bez logowania, bez trwałego zapisu.
Wymagania: `docs/prd.md`, plan: `docs/plan.md`.

## Zasady

- Najprościej jak się da. Żadnych abstrakcji, bibliotek ani dokumentów "na zapas".
- Stack: Astro (strony) + React (interaktywność) + Tailwind. Backend nie istnieje; nie dodawaj go bez decyzji właściciela.
- Komponenty małe, funkcyjne, hooki. Stan lokalny w React. UI z shadcn dodawaj dopiero, gdy faktycznie potrzebny.
- Komentarze tylko tam, gdzie wyjaśniają "dlaczego".
- Repo jest publiczne: nie umieszczaj w nim danych o środowisku produkcyjnym (adres serwera, porty innych aplikacji, ścieżki na serwerze, kroki jego konfiguracji, sekrety). Te informacje trzymamy poza repo.
- Treść UI po polsku (`lang="pl"`), identyfikatory w kodzie po angielsku.

## Postęp

Status prac śledzimy w `docs/plan.md` (checklisty etapów i kroków). Po skończeniu kroku zaznacz go tam w tym samym PR.

## Walidacja (przed uznaniem zadania za skończone)

`pnpm validate` — lint, typecheck, format:check, test, build. Musi przechodzić.

## Deploy

Obraz Docker (nginx, port 8083), uruchomienie opisane w README. Dokumentację zmieniaj razem z kodem.
