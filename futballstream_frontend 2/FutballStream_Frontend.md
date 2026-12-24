# FutballStream front end

FutballStream adds live soccer information to a watch-along video. The streamer manages the match from a private control panel. OBS captures a separate, transparent overlay so viewers can follow the game without opening another app.

[Requirements](#requirements) · [Frontend context](#frontend-context) · [Run a session](#run-a-session) · [File map](#file-map) · [Browser lifecycle](#browser-lifecycle) · [Data flow](#data-flow) · [Connection loss](#connection-loss)

## Requirements

This guide describes the intended behavior of version 1. OBS Studio is the primary target. The streamer needs a private control link and a read-only overlay link for the same session. Viewers only need the video stream.

| ID | Feature | Expected behavior |
| --- | --- | --- |
| FE-01 | Control panel | Select a match, arrange widgets, pin panels and hide or restore the overlay from a browser tab or OBS dock. |
| FE-02 | Overlay | Match the video canvas, keep the background transparent and accept no user input. |
| FE-03 | Live updates | Receive session changes and live match data through one overlay WebSocket without reloading. |
| FE-04 | Layout | Save positions as fractions of the canvas dimensions so widgets keep their relative placement when the resolution changes. |
| FE-05 | Alerts | Show enabled match alerts briefly in a corner of the video. |
| FE-06 | Recovery | Keep the last confirmed display visible during an outage and reconnect automatically. |
| FE-07 | Session link | Provide a read-only overlay link in the control panel for use in OBS. |

**Match selection** covers today's fixtures in the Premier League, La Liga, Bundesliga, Serie A and Ligue 1. The panel displays kickoff times in the streamer's local time zone.

## Frontend context

| Front-end file structure | Front-end context diagram |
| :--- | :--- |
| <img src="assets/file-structure.webp" width="420" alt="Project tree showing control, overlay and shared modules under src"> | <img src="assets/frontend-context.png" width="610" alt="The streamer controls the private panel. The Main Service pushes saved changes to the overlay. OBS sends the composed video to viewers."> |

| Widget | Default position | Control panel actions | Overlay behavior |
| --- | --- | --- | --- |
| Scoreboard | Bottom | Show or hide the scoreboard. Expand or collapse Last 5. | Show the league, team codes and colors, score and match clock. When expanded, show each team’s five most recent results in the order supplied by the Main Service. |
| Lineup | Left | Open, close or pin the panel. | Show each team’s formation and starting XI as jerseys on a pitch. Omit substitutes. |
| League table | Right | Open, close or pin the panel. | Show nearby teams in one continuous block of standings. For teams far apart, split the table into two blocks centered on their positions. |
| Event alerts | Top corner | Enable or disable alerts. | Show each new goal, yellow card, red card or substitution once, then dismiss it automatically. Suppress alerts while disabled. |

### How the components work together

1. **Streamer and control panel.** The streamer selects a match, switches widgets on or off, pins panels and drags widgets in the preview. The panel sends changes over HTTPS and provides the overlay link to copy into OBS.
2. **Main Service.** The service saves the selected fixture and layout for that session. It sends saved settings and live match updates to the corresponding overlay through one WebSocket.
3. **Overlay page.** The overlay applies each update to its local state. The affected widgets redraw while the rest of the scene stays in place. Hiding a widget leaves its match data up to date.
4. **OBS and viewers.** OBS combines the transparent overlay with the camera or scene. Viewers see the resulting video. The private controls stay in the streamer's tab or dock.

**Shared modules** give both pages the same data formats and rendering conventions. Each page has its own in-memory store. A change in the control panel reaches the overlay through the Main Service, even when both pages run on the same computer.

## Run a session

1. Open the private control link in a browser tab or OBS custom browser dock. Keep this link off stream. It authorizes session changes.
2. Choose a league and fixture. Verify both team codes and the local kickoff time.
3. Copy the separate read-only overlay link into one OBS browser source. Match its width and height to the stream canvas.
4. Use the control panel to arrange widgets. Confirm the result in the OBS preview. The overlay itself takes no input.
5. Hide and restore the whole overlay. The selected match, pinned panels and widget positions should stay the same.

> **Position example** — With the top-left corner as the agreed anchor, a widget at (480, 540) on a 1920 × 1080 canvas has fractions (0.25, 0.50). On a 1280 × 720 canvas it belongs at (320, 360).

## File map

| Area | Files | Responsibility |
| --- | --- | --- |
| Control page | `control.html`, `src/control/main.ts` | Provide the panel structure, load the session and connect input handlers. |
| Panel actions | `src/control/control.ts` | Translate selections, visibility changes and dragging into session requests. |
| Panel components | `src/control/components.ts`, `src/control/control.css` | Build and style reusable elements such as team rows and result lists. |
| Overlay page | `overlay.html`, `src/overlay/main.ts` | Connect the read-only session to the visible widgets and manage alert timing. |
| Broadcast styling | `src/overlay/overlay.css` | Maintain transparency and widget placement. |
| Display sizing | `src/main.ts`, `src/fit.js` | Coordinate fitting the display to the available browser source dimensions. |
| Shared styling | `global.css` | Define common colors, text sizes and result styles. |

### Shared modules

All paths below are relative to `src/shared/`.

| Module | Role in the session |
| --- | --- |
| `futballApi.ts` | Loads fixtures and settings, submits control actions and translates service responses into state updates. |
| `socket.ts` | Maintains the live connection, delivers incoming messages and handles reconnects. |
| `futballstreamstore.ts` | Holds the current page's state and notifies subscribers of changes. |
| `futballReducer.ts` | Connects state changes to the affected widgets. |
| `format.ts` | Formats display values such as kickoff times and scores. |
| `leaguetype.ts` | Identifies supported leagues consistently across pages. |
| `types.ts` | Defines the shared shapes of teams, fixtures, lineups, standings, events and session settings. |

## Browser lifecycle

| When | What FutballStream should do |
| --- | --- |
| The control panel opens | Load today's fixtures and the saved session. Restore the selected match and layout. Show a loading state while data is pending. |
| OBS opens the overlay | Connect to the session, retrieve its current state and draw enabled widgets immediately, even if the match is already underway. Leave unavailable scores blank instead of assuming 0–0. |
| A setting or match value changes | Update the local store and refresh the affected widgets. A clock tick should leave the lineup and previous results untouched. |
| The streamer switches matches | Clear the previous fixture's alerts, load the new match and ignore late messages for the old fixture. |
| The overlay is hidden | Keep receiving updates. When the streamer restores visibility, show the latest state. |
| The page closes or reloads | Release old connections, subscriptions and alert timers. On reload, restore the session without duplicating alerts. |

## Data flow

### A streamer turns on Last 5

![The panel saves Last 5 over HTTPS. The Main Service pushes the setting to the overlay, which updates the scoreboard.](assets/last-five-flow.png)

The scoreboard expands to show up to five completed matches per team in the order supplied by the service. Each result carries a letter so viewers can distinguish wins (W), losses (L) and draws (D) without relying on color. If the setting cannot be saved, the panel reports the problem privately and returns to the last confirmed setting.

### Arsenal scores in the 63rd minute

![The overlay checks the fixture, updates the score and shows a temporary alert only for a new goal when alerts are enabled.](assets/arsenal-goal-flow.png)

Arsenal takes a 2–1 lead. With alerts disabled, the scoreboard still updates. With alerts enabled, viewers also see one temporary goal alert. Last 5 stays unchanged because the current match is still in progress.

### Connection loss

During a disconnect, the overlay keeps the last confirmed display on screen. The connection retries automatically with increasing delays. Any delayed-data notice belongs in the private control panel.

After reconnecting, the overlay retrieves the current match and layout, then resumes live updates. A goal scored during the outage should appear in the restored score without triggering an old goal alert. The streamer should not need to reload the browser source.
