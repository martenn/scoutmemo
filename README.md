# Scoutmemo

Przeglądarkowa aplikacja typu memo (memorki) o tematyce ZHP, harcerstwa i skautingu.
Bez logowania, publicznie dostępna, ulotna (brak backendu i trwałego zapisu danych).

Status: szkielet projektu (pusta strona, build, deploy). Wymagania: [docs/prd.md](docs/prd.md). Plan: [docs/plan.md](docs/plan.md).

## Stack

Astro 5 (statyczny build) + React 19 + Tailwind CSS 4, TypeScript strict, pnpm. Serwowane przez nginx w Dockerze.

## Komendy

```bash
pnpm install
pnpm dev          # serwer deweloperski
pnpm validate     # lint + typecheck + format:check + build (to samo robi CI)
pnpm format       # prettier --write
```

Node 24 (`.nvmrc`), pnpm 9.

## Uruchomienie z Dockera

```bash
docker build -t scoutmemo .
docker run --rm -p 8083:8083 scoutmemo
```

Aplikacja działa wtedy pod `http://localhost:8083`. Obraz (statyczna strona serwowana przez nginx) publikuje ręczny workflow **Build image** do GitHub Container Registry.
