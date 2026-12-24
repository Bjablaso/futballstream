# SoccerStream Backend

Backend for **SoccerStream**, a browser extension that overlays live soccer data
(scoreboard, lineups, league table, event alerts) on the YouTube player during
watch-along live streams.

This repo is a **monorepo**: three backend services, their shared code, and the
gRPC contract all live here, managed as one [uv](https://docs.astral.sh/uv/) workspace.

> Full requirements: *SoccerStream Requirements Specification* (MS-xx, SCH-xx, EV-xx IDs below refer to it).

---

## Architecture

### System context

```mermaid
flowchart LR
    Streamer([Streamer])
    Viewer([Viewer])
    YT[YouTube video page]
    AF[(API-Football v3)]

    subgraph SS[SoccerStream]
        EXT[Browser extension]
        BE[Backend services]
    end

    Streamer -- picks match, toggles widgets --> EXT
    Viewer -- shows / hides overlay --> EXT
    EXT -- overlay widgets --> YT
    EXT <-- REST + push channel --> BE
    BE -- fixtures, standings, live data --> AF
```

### Inside the backend

```mermaid
flowchart LR
    EXT[Browser extension]

    subgraph Backend
        MAIN[Main Service<br/>FastAPI · :8000]
        SCH[Schedule Service<br/>gRPC · :50051]
        EV[Event Service<br/>gRPC · :50052]
    end

    DB[(Supabase Postgres)]
    AF[(API-Football v3)]

    EXT <-- HTTP + WebSocket --> MAIN
    MAIN <-- gRPC --> SCH
    MAIN <-- gRPC stream --> EV
    MAIN <--> DB
    SCH --> AF
    EV --> AF
```

| Service | Role | Talks to |
|---|---|---|
| **Main Service** | The only service the extension talks to. Owns the fixture cache, runs the daily and pre-kickoff checks, stores stream sessions, forwards live events. | Extension, Schedule, Event, Supabase |
| **Schedule Service** | Fetches fixtures, match-day verification, lineups and standings from API-Football. Never stores the cache. | API-Football, Main (gRPC) |
| **Event Service** | Polls live matches from kickoff to full time and streams new events, score and clock. Includes replay mode for testing. | API-Football, Main (gRPC stream) |

**Rules that shape the code:**
- Only the Schedule and Event services hold the API-Football key. The Main Service never sees it (SCH-01).
- Only the Main Service touches Supabase.
- Services never pass raw API-Football JSON to each other. Everything goes through the proto contract (SCH-05, EV-05).
- Run **one instance of each service**. Each holds in-memory state (cache, scheduled jobs, tracked matches).

---

## Repository structure

```
futballstream_backend/
├── pyproject.toml             # uv workspace root (lists all members)
├── uv.lock                    # one lockfile for everything — commit it, never edit
├── .python-version            # Python 3.12
├── docker-compose.yml         # runs all three services together
├── .env                       # real secrets (gitignored)
├── .env.example               # template, committed
├── .gitignore
├── .venv -> .venv.nosync      # symlink; see "macOS / iCloud note"
│
├── proto/                     # gRPC contract — source of truth
│   └── soccerstream_contracts/v1/
│       ├── common.proto       # Fixture, Team, Lineup, Standings, MatchStatus
│       ├── schedule.proto     # ScheduleService RPCs
│       └── event.proto        # EventService RPCs + MatchEvent
│
├── packages/                  # shared code — not deployed on its own
│   ├── contracts/             # soccerstream-contracts: generated gRPC code
│   │   └── src/soccerstream_contracts/v1/   # *_pb2.py generated here (gitignored)
│   └── common/                # soccerstream-common: used by Schedule + Event
│       └── src/soccerstream_common/
│
└── services/                  # each one becomes its own container
    ├── main-service/
    │   └── src/main_service/
    │       ├── __init__.py
    │       └── app.py         # FastAPI app
    ├── schedule-service/
    │   └── src/schedule_service/
    └── event-service/
        └── src/event_service/
```

**Rule of thumb:** `services/` holds things you deploy, `packages/` holds code the services share, and `proto/` is the contract between services.

Package names:

| Folder | Package name | Import as |
|---|---|---|
| `packages/contracts` | `soccerstream-contracts` | `soccerstream_contracts` |
| `packages/common` | `soccerstream-common` | `soccerstream_common` |
| `services/main-service` | `main-service` | `main_service` |
| `services/schedule-service` | `schedule-service` | `schedule_service` |
| `services/event-service` | `event-service` | `event_service` |

---

## Getting started

### Prerequisites
- macOS or Linux
- [uv](https://docs.astral.sh/uv/) — `curl -LsSf https://astral.sh/uv/install.sh | sh`
- Docker (only for running everything with Compose)

### 1. Install dependencies
From the repo root:
```bash
uv sync --all-packages
```
This creates `.venv` and installs every workspace member plus its dependencies.

### 2. Configure environment
```bash
cp .env.example .env
```
Fill in `.env`:

| Variable | Used by | Notes |
|---|---|---|
| `API_FOOTBALL_KEY` | Schedule, Event | From api-sports.io |
| `API_FOOTBALL_BASE_URL` | Schedule, Event | `https://v3.football.api-sports.io` |
| `DATABASE_URL` | Main | Supabase → Connect. Use the session pooler (port 5432) if your network is IPv4-only |
| `SUPABASE_URL` | Main | `https://<project-ref>.supabase.co` |
| `SUPABASE_SECRET_KEY` | Main | `sb_secret_...` — backend only, never in the extension |
| `SCHEDULE_SERVICE_ADDR` | Main | `localhost:50051` locally |
| `EVENT_SERVICE_ADDR` | Main | `localhost:50052` locally |
| `SEASON_OVERRIDE` | Schedule | e.g. `2024` on the free plan (past seasons only) |
| `DAILY_QUOTA_RESERVE` | Schedule | Defer sync below this many remaining requests |
| `POLL_INTERVAL_SECONDS` | Event | `15` — API-Football refreshes about every 15s |
| `REPLAY_MODE` / `REPLAY_FIXTURE_ID` | Event | Replay a finished match for testing |
| `LOG_LEVEL` | All | `INFO` |

### 3. Generate the gRPC code
Run after **every** change to a `.proto` file:
```bash
uv run python -m grpc_tools.protoc -I proto \
  --python_out=packages/contracts/src \
  --pyi_out=packages/contracts/src \
  --grpc_python_out=packages/contracts/src \
  proto/soccerstream_contracts/v1/*.proto
```
No output means success. Check it:
```bash
uv run python -c "from soccerstream_contracts.v1 import common_pb2; print('ok')"
```

### 4. Run the Main Service
```bash
uv run --package main-service uvicorn main_service.app:app --reload --port 8000
```
- Health check: http://localhost:8000/health
- Interactive API docs: http://localhost:8000/docs

### 5. Run the Schedule and Event services
*Not built yet.* Each will start a gRPC server, on `:50051` and `:50052`.

### 6. Run everything with Docker
*Planned. Needs a Dockerfile in each service.*
```bash
docker compose up --build
```
Inside Compose, services reach each other by name (`schedule-service:50051`, `event-service:50052`). Only the Main Service's port 8000 is published.

---

## Common commands

| Task | Command |
|---|---|
| Add a dependency to one service | `uv add --package main-service <pkg>` |
| Add a dev-only tool | `uv add --dev <pkg>` |
| Reinstall everything | `uv sync --all-packages` |
| Run a command in the env | `uv run <command>` |
| Activate the env manually | `source .venv/bin/activate` |
| Run tests | `uv run pytest` |

---

## macOS / iCloud note

This project lives in an iCloud-synced folder. iCloud marks files inside `.venv`
as hidden, and Python 3.12+ skips hidden `.pth` files. That breaks imports of
the workspace packages (`ModuleNotFoundError: No module named 'main_service'`).

The fix used here: the real environment lives in `.venv.nosync` (iCloud skips
anything ending in `.nosync`), and `.venv` is a symlink to it.

To recreate it:
```bash
rm -rf .venv .venv.nosync
mkdir .venv.nosync
ln -s .venv.nosync .venv
uv sync --all-packages
```
Check: `ls -lO .venv.nosync/lib/python*/site-packages/*.pth` should **not** show `hidden`.

---

## Troubleshooting

| Error | Cause | Fix |
|---|---|---|
| `Could not import module "main_service.app"` | `app.py` isn't inside `src/main_service/` | Move it next to `__init__.py` |
| `No module named 'main_service'` (or `soccerstream_*`) | Hidden `.pth` files | See the macOS / iCloud note |
| `VIRTUAL_ENV=... does not match the project environment` | An old venv is activated | `deactivate`; point PyCharm at `.venv/bin/python` |
| `zsh: no matches found: proto/.../*.proto` | Proto folder name or path is wrong | Must be `proto/soccerstream_contracts/v1/` |
| `No module named grpc_tools` | Dev tools missing | `uv add --dev grpcio-tools` |

---

## Status

- [x] uv workspace, services and packages scaffolded
- [x] Blank proto contract compiles
- [x] Main Service FastAPI skeleton (`/health`)
- [ ] Proto messages and services (`common`, `schedule`, `event`)
- [ ] Schedule Service
- [ ] Event Service
- [ ] Main Service routes, cache, push channel, Supabase
- [ ] Dockerfiles and Compose