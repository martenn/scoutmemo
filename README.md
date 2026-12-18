# Scoutmemo

Przeglądarkowa aplikacja typu memo (memorki) o tematyce ZHP, harcerstwa i skautingu.
Bez logowania, publicznie dostępna, ulotna (brak backendu i trwałego zapisu danych).

Status: szkielet projektu (pusta strona, build, deploy). Wymagania: [docs/requirements.md](docs/requirements.md). Plan: [docs/plan.md](docs/plan.md).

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

## Deploy

Obraz buduje workflow **Build image** (ręczny start: Actions → Build image) i wypycha go do `ghcr.io/martenn/scoutmemo` (`latest` oraz `sha-<commit>`). Uruchomienie na serwerze jest ręczne.

Serwer: ten sam host Mikrus co gsd (`network_mode: host`, port **8083**). Mikrus terminuje TLS i mapuje subdomenę na lokalny port 8083.

Jednorazowo:

1. Na serwerze: utwórz `/opt/scoutmemo/` i wklej tam zawartość `docker-compose.yml` z repo (to jedyny potrzebny plik), otwórz port 8083 w UFW.
2. W panelu Mikrus: przypisz subdomenę do portu 8083.
3. Jeśli paczka w GHCR jest prywatna: `docker login ghcr.io` na serwerze (albo ustaw paczkę jako publiczną).

Każdy deploy:

```bash
cd /opt/scoutmemo && docker compose pull && docker compose up -d
```

Po zmianie `docker-compose.yml` w repo wklej jego nową zawartość na serwer.

Gotchas hosta (LXC, IPv6, porty < 1024): [mikrus-deployment-notes.md w repo gsd](https://github.com/martenn/gsd/blob/main/.ai/mikrus-deployment-notes.md).
