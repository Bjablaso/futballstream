# FutballStream

FutballStream is a live soccer overlay for YouTube watch-along streams. The streamer picks a league and a match, and FutballStream draws a live scoreboard, lineups, the league table and event alerts (goals, cards, subs) on top of the stream. It updates by itself as the match happens.

It runs as two web pages inside your streaming app:

- **Control panel**: where the streamer picks the match and turns widgets on or off. In OBS it lives in a custom browser dock.
- **Overlay**: what viewers see on the stream. It's a transparent page added as a browser source.

No plugin to install: if your streaming app can show a web page as a source, FutballStream works.

---

## Contents

1. [How it works](#how-it-works)
2. [User guide: streamers](#user-guide-streamers)
3. [What viewers see](#what-viewers-see)
4. [Supported streaming apps](#supported-streaming-apps)
5. [Architecture](#architecture)
6. [Frontend](#frontend)
7. [Backend](#backend)
8. [Deployment](#deployment)
9. [Data source and terms](#data-source-and-terms)
10. [Troubleshooting](#troubleshooting)
11. [Roadmap](#roadmap)

---

## How it works

```
Streamer                 FutballStream                      Data
────────                 ─────────────                      ────
1. Pick a league   ──►   Control panel asks the backend
                         for today's matches
2. Pick a match    ──►   Backend starts following that      API-Football v3
                         match's live events          ◄──── (fixtures, events,
3. Go live         ──►   Overlay gets updates over a         lineups, standings)
                         WebSocket and redraws widgets
```

1. **Pick a league.** The streamer chooses one of the top five leagues (Premier League, La Liga, Bundesliga, Serie A, Ligue 1) or the Champions League.
2. **Pick the match of the day.** FutballStream lists five matches for that league. Live matches show the score and minute; the rest show kick-off time.
3. **Stream.** The overlay switches to the live view and the backend pushes each event (goal, card, sub, clock) to it as it happens.

Picking a league and a match is how the frontend tells the backend what to stream. Nothing is followed until a match is picked.

---

## User guide: streamers

### 1. Add FutballStream to your streaming app

You need two URLs (your deployed frontend address goes where `[FRONTEND_URL]` is):

| Page | URL | Add it as |
|---|---|---|
| Control panel | `[FRONTEND_URL]/control.html` | Custom browser dock (OBS), or open it in a browser |
| Overlay | `[FRONTEND_URL]/overlay.html` | Browser source |

**OBS Studio**

1. **Overlay:** in your scene, click **+** under Sources, choose **Browser**, paste the overlay URL and set the size to **1920 × 1080**. The background is transparent, so your camera and game show through.
2. Put the overlay source **above** your camera or match feed in the source list.
3. **Control panel:** go to **Docks → Custom Browser Docks**, give it a name (for example "FutballStream"), paste the control panel URL and click **Apply**. It opens as a panel you can dock anywhere in OBS.

**Streamlabs Desktop**

1. Open the **Editor**. To keep FutballStream separate, make a new scene collection from the **⌄** menu at the bottom of the Editor.
2. Click **+** under Sources, choose **Browser Source**, paste the overlay URL and set the size to **1920 × 1080**.
3. Streamlabs doesn't have custom docks, so open the control panel URL in a browser window next to it.

**Fitting your camera:** if your camera doesn't fill the screen, right-click it and choose **Transform → Fit to screen**.

### 2. Pick a league

When FutballStream opens, you see the league picker: five tiles for the top leagues and a wider Champions League tile under them. Click the competition you're watching.

| League | Code |
|---|---|
| Premier League | EPL |
| La Liga | LIGA |
| Bundesliga | BL |
| Serie A | SA |
| Ligue 1 | L1 |
| Champions League | UCL |

### 3. Pick the match of the day

A panel titled **Match of the day** lists five matches. Each row shows both teams and either:

- **LIVE 63'** and the score, if the match has started, or
- **KO 20:00**, the kick-off time, if it hasn't.

Click a match to start streaming it. The back arrow takes you to the league picker.

### 4. Stream with the live overlay

The overlay now shows the match. Open **Widgets** (top right) to choose what's on screen:

| Widget | Where | What it shows |
|---|---|---|
| Live scoreboard | Bottom center | League tag, team codes, score, match clock. The arrow opens each team's **Last 5** results (W / D / L). |
| Team lineup | Left edge | Starting XI on a pitch with the formation. Switch between home and away. Opens on hover; click the handle to pin it. |
| League table | Right edge | A snapshot of the table around both teams, highlighted. Opens on hover; click the handle to pin it. |
| Event alerts | Top center | A short pop-up for each goal, yellow card, red card or sub, with the minute and score. |

Other controls:

- **Change match** (in the Widgets panel): goes back to Match of the day so you can switch games mid-stream.
- **Hide overlay**: removes the overlay from the stream without closing anything. Click **Show FutballStream** to bring it back.

### Colors

| Use | Color |
|---|---|
| Accent (live dot, highlights, wins) | `#C6F24E` |
| Draw | `#4A525D` |
| Loss / red card | `#E5484D` |
| Yellow card | `#F2C94C` |
| Sub | `#3E6FD8` |

League colors (the bar on each league tile):

| League | Color |
|---|---|
| Premier League | `#8B5CF6` |
| La Liga | `#F97316` |
| Bundesliga | `#E5484D` |
| Serie A | `#3E6FD8` |
| Ligue 1 | `#2BB3A3` |
| Champions League | `#C6F24E` |

Fonts: **Barlow Condensed** (600, 700) for scores and headings, **Manrope** (400–800) for everything else.

---

## What viewers see

Viewers watch the stream on YouTube as normal. They see whichever widgets the streamer turned on, drawn into the video. They don't install anything, and the overlay doesn't affect YouTube monetization.

While the streamer is still picking a match, viewers see only a small "The streamer is picking a match" note.

---

## Supported streaming apps

| App | Overlay (browser source) | Control panel dock |
|---|---|---|
| OBS Studio | Yes | Yes (Custom Browser Docks) |
| Streamlabs Desktop | Yes | No: open it in a browser |
| StreamYard | No (no URL overlays) | No |

---

## Architecture

```
┌────────────────────── Streamer's computer ──────────────────────┐
│  OBS / Streamlabs                                                │
│   ├─ Control panel (dock)  ──HTTPS──┐                            │
│   └─ Overlay (browser src) ◄──WSS───┤                            │
└─────────────────────────────────────┼────────────────────────────┘
                                      ▼
┌──────────────────────────── Backend (Render) ────────────────────┐
│  Main Service (FastAPI)   HTTPS + WebSocket to the frontend      │
│     │  gRPC                         │  SQL                       │
│     ├──► Schedule Service (gRPC)    └──► Supabase Postgres       │
│     └──► Event Service (gRPC)                                    │
│               │                                                  │
└───────────────┼──────────────────────────────────────────────────┘
                ▼
          API-Football v3
```

| Part | Job |
|---|---|
| Control panel | Streamer picks league and match, toggles widgets. |
| Overlay | Draws the widgets at 1920 × 1080 on a transparent background. |
| Main Service | The only service the frontend talks to. HTTPS for picks and settings, WebSocket for live updates. Reads and writes Supabase. |
| Schedule Service | Gets leagues, matches of the day, lineups and standings from API-Football. |
| Event Service | Follows the picked match and turns API-Football events into goal, card, sub and clock updates. |
| Supabase Postgres | Stores leagues, teams, matches and stream settings, with FutballStream's own IDs plus the API-Football IDs. Live events are **not** stored. |

---

## Frontend

**Stack:** TypeScript, HTML, CSS, Vite.

### Folder layout

```
futballstream_frontend/
├── overlay.html          # overlay page (browser source)
├── control.html          # control panel page (dock)
├── vite.config.ts        # both pages listed as build inputs
└── src/
    ├── fit.ts            # scales the 1920×1080 overlay to any source size
    ├── shared/
    │   └── store.ts      # store types and initial state
    └── styles/
        └── global.css
```

### Run it locally

```bash
cd futballstream_frontend
npm install
npm run dev
```

Open the overlay and control pages from the dev server address Vite prints. To test inside OBS, use those local URLs in the browser source and dock.

### How the overlay scales

The overlay is drawn on a fixed 1920 × 1080 `#app` element and scaled to fit the browser source:

```css
#app {
  position: absolute;
  top: 0;
  left: 0;
  width: 1920px;
  height: 1080px;
  transform-origin: top left;
}
body { background: transparent; }
```

`fit.ts` works out the scale from the window size and applies it as a `transform`. Keep `body` transparent, or the stream behind it turns black.

### State

`src/shared/store.ts` holds the types the widgets draw from: `TeamInfo`, `Team`, `ScoredBoard`, `FutballStore`. `emptyTeam()` and `initialState()` start every value blank (`0`, `''`, `[]`). These types describe only what the widgets need, not API-Football's response shape. The backend turns API data into this shape.

### Scoreboard layout

The main scoreboard is a CSS grid, `grid-template-columns: 1fr auto 1fr auto auto` (home, score, away, clock, Last 5 toggle), so both team columns stay the same width whatever the team codes are.

---

## Backend

**Stack:** Python 3.12, uv workspace, FastAPI, uvicorn, gRPC (grpcio, grpcio-tools), SQLModel, psycopg, Supabase Postgres.

### Folder layout

```
futballstream_backend/
├── pyproject.toml                    # uv workspace root
├── proto/
│   └── soccerstream_contracts/v1/    # .proto files shared by all services
├── packages/
│   └── contracts/src/                # generated gRPC code
└── services/
    ├── main-service/src/main_service/       # FastAPI (app.py)
    ├── schedule-service/                    # gRPC
    └── event-service/                       # gRPC
```

Inside each service the code is layered **router → service → repository**, wired together with FastAPI's `Depends`.

### Set up

```bash
cd futballstream_backend
uv python pin 3.12
uv sync
```

**If the project is in iCloud Drive** (Desktop or Documents with iCloud sync on), iCloud hides the `.pth` files uv needs, and imports fail with `ModuleNotFoundError`. Keep the virtual environment out of iCloud:

```bash
mv .venv .venv.nosync
ln -s .venv.nosync .venv
```

Add both `.venv` and `.venv.nosync/` to `.gitignore`. If it happens again, run your `uvfix` alias.

### Generate the gRPC code

Run this after any change to a `.proto` file:

```bash
uv run python -m grpc_tools.protoc \
  -I proto \
  --python_out=packages/contracts/src \
  --grpc_python_out=packages/contracts/src \
  proto/soccerstream_contracts/v1/*.proto
```

### Environment variables

Put these in a `.env` file (never commit it):

| Variable | Used by | What it is |
|---|---|---|
| `DATABASE_URL` | Main Service | Supabase **session pooler** connection string |
| `SUPABASE_URL` | Main Service | Your Supabase project URL |
| `SUPABASE_SECRET_KEY` | Main Service | The `sb_secret_…` key (server only) |
| `API_FOOTBALL_KEY` | Schedule, Event | Your API-Football key |
| `SCHEDULE_SERVICE_ADDR` | Main Service | Host and port of the Schedule Service |
| `EVENT_SERVICE_ADDR` | Main Service | Host and port of the Event Service |

The `sb_publishable_…` key is the only Supabase key that may go in frontend code.

### Run it locally

Start each service in its own terminal:

```bash
# Main Service
uv run --package main-service uvicorn main_service.app:app --reload

# Schedule Service and Event Service
uv run --package schedule-service python -m schedule_service
uv run --package event-service python -m event_service
```

Check it's up:

```bash
curl http://localhost:8000/health
```

### Database

The schema covers leagues, teams, matches (fixtures) and stream settings. Each table keeps FutballStream's own ID and the matching API-Football ID. Live match events aren't stored: they go from the Event Service to the overlay over the WebSocket.

---

## Deployment

The backend deploys to **Render**:

| Service | Render type |
|---|---|
| Main Service | Web service (public HTTPS and WebSocket) |
| Schedule Service | Private service |
| Event Service | Private service |

- Use a **Blueprint** (`render.yaml`) to create all three together.
- Leave each service's root directory at the **repo root**, so the workspace and `packages/contracts` are available. Use build filters so a change to one service only rebuilds that service.
- Connect to Supabase through the **session pooler** URL. Render has no outbound IPv6, and Supabase's direct connection uses IPv6.
- Set the environment variables above in each service's settings.

The frontend can be hosted on any static host. After it's deployed, use its URLs in OBS or Streamlabs.

---

## Data source and terms

Match data comes from **API-Football v3**. Its data comes with no license to publish it. **Contact API-Football before a public launch** to confirm how its data can be shown on streams, and check the free plan's request limits.

League names and team names appear as plain text. Official league and club logos are trademarks, so check the rights before adding them.

---

## Troubleshooting

| Problem | Fix |
|---|---|
| Overlay has a black background | Set `body { background: transparent; }` and remove any background on `html` or `#app`. |
| Overlay is cut off or too small | Set the browser source to 1920 × 1080 and check that `fit.ts` is loaded. |
| Camera doesn't fill the screen | Right-click it → Transform → Fit to screen. |
| No control panel dock in Streamlabs | Streamlabs has no custom docks; open the control panel in a browser. |
| `ModuleNotFoundError` in the backend | iCloud hid the `.pth` files; see the `.venv.nosync` fix above. |
| Backend can't reach Supabase on Render | Use the session pooler connection string, not the direct one. |
| Scoreboard doesn't update | Check the overlay's WebSocket connection to the Main Service and that a match has been picked. |

---

## Roadmap

- [ ] League picker and Match of the day screens in the control panel
- [ ] Live scoreboard with Last 5
- [ ] Lineup, league table and event alert widgets
- [ ] Main Service WebSocket for live updates
- [ ] Schedule and Event services connected to API-Football
- [ ] Deploy backend to Render
- [ ] Confirm API-Football data terms before public launch
- [ ] Later: a native OBS plugin (see Fly Scoreboard for reference)

### Reference projects

- **CueSport Scoreboard**: the model for the control panel plus overlay setup.
- **Fly Scoreboard**: reference for a possible native OBS plugin later.
