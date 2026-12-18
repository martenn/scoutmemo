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

Obraz budowany i wypychany do `ghcr.io/martenn/scoutmemo` przez workflow **Deploy** (ręczny start: Actions → Deploy), potem `docker compose pull && up -d` na serwerze przez SSH.

Serwer: ten sam host Mikrus co gsd (`network_mode: host`, port **8083**). Mikrus terminuje TLS i mapuje subdomenę na lokalny port 8083.

Jednorazowo:

1. Na serwerze: `git clone git@github.com:martenn/scoutmemo.git /opt/scoutmemo` (potrzebny tylko `docker-compose.yml`; po jego zmianie zrób `git pull` ręcznie), otwórz port 8083 w UFW.
2. W panelu Mikrus: przypisz subdomenę do portu 8083.
3. W GitHub (Settings → Environments → `production`, albo Secrets): `PRODUCTION_HOST`, `PRODUCTION_USER`, `PRODUCTION_SSH_KEY`, opcjonalnie `PRODUCTION_SSH_PORT`.

Gotchas hosta (LXC, IPv6, porty < 1024): [mikrus-deployment-notes.md w repo gsd](https://github.com/martenn/gsd/blob/main/.ai/mikrus-deployment-notes.md).
