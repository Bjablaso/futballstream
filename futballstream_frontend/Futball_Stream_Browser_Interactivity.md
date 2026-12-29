# Futball Stream | Browser interactivity

**How does a function I wrote today run when a goal comes in ten minutes later?**

At startup, your application registers a function as a listener. When a message arrives, the browser schedules an event. Your listener handles the message, your store tells interested parts of the app what changed, and your rendering functions update the page.

[Startup](#startup) · [Browser runtime](#browser-runtime) · [Asynchronous work](#asynchronous-work) · [Live updates](#live-updates) · [Rendering](#rendering) · [Debugging](#debugging) · [Interactivity checklist](#interactivity-checklist)

## Startup

**Build time** is when your TypeScript compiler or build tool produces JavaScript. **Runtime** begins for your application when the browser executes that JavaScript. Editing a TypeScript file only affects the running page after the build and reload or development update reaches it.

```mermaid
flowchart TD
    A[TypeScript source] --> B[Build tool]
    B --> C[JavaScript entry module]
    D[HTML page] -->|references| C
    C --> E[Run startup code]
    E --> F[Set up store and subscriptions]
    F --> G[Display initial state]
    F --> H[Listen for live updates]
```

For this project, a natural place to coordinate startup is `src/main.ts`. The following is a proposed design you can implement in stages.

1. Load the entry module after the page structure is available. A regular module script runs after HTML parsing by default.
2. Locate the static containers and initialize the store.
3. Register the functions that need to hear about changes.
4. Display the current state or a loading placeholder.
5. Load the initial match data and connect to the live feed. Decide how to handle messages arriving while the initial data is still loading.

> **Remember** — Defining a function gives it a job. Calling it runs that job now. Registering it as a listener gives the browser or store a way to call it later.

## Browser runtime

When startup finishes, the call stack can be empty while the overlay remains ready to respond. A registered listener keeps a reference to its callback. That callback can still access the variables it captured, such as a reference to the store. This is an example of a **closure**.

| Part | What it does during a match |
| --- | --- |
| JavaScript engine | Executes startup code, handlers and renderers. |
| Call stack | Tracks the functions currently running and where each returns. |
| Heap | Holds objects such as team data, functions and the store. Unreachable objects can be reclaimed. |
| Browser APIs | Manage facilities such as networking, timers and DOM events. |
| Task queues | Hold work such as dispatching a WebSocket message or a click. |
| Microtask queue | Holds pending Promise reactions and continuations after an await. |
| Event loop | Coordinates tasks, microtask checkpoints and opportunities to render. |
| Rendering engine | Recalculates styles, lays out elements and paints changes as needed. |

A reload creates a fresh page environment. An in-memory store starts over unless your application restores it. Plan for an OBS browser source to reload during a match.

## Asynchronous work

**Who waits for the next goal?** The browser manages the open WebSocket. Your code can finish its current work without repeatedly checking for incoming data.

1. A message arrives. The browser queues a task to dispatch the message event.
2. When the event loop runs that task, the browser calls your registered listener.
3. The listener can update the store. If the store calls subscribers synchronously, they run within that same task.
4. After the task, the browser drains pending microtasks, including any newly queued by other microtasks.
5. At a rendering opportunity, the browser can display the accumulated visual changes. Several updates may appear in one frame.

A long-running handler can delay both later events and painting. Adding `async` alone does not move expensive work off the main thread.

| Tool | When it fits |
| --- | --- |
| Event listener | Respond each time a click, resize or message occurs. |
| WebSocket | Receive repeated updates over an open, two-way connection. |
| Fetch API | Request a snapshot, such as the current score when the overlay opens. |
| Promise | Represent the eventual success or failure of an operation. |
| `async` | Declare a function that returns a Promise. |
| `await` | Pause that function until the awaited value settles, then resume through a microtask. |

A WebSocket listener can be an ordinary function. Use `await` inside an async handler when a later step depends on an asynchronous result. If another message arrives during that wait, its handler may finish first. Consider how the store will recognize stale updates.

## Live updates

Imagine Arsenal scores in the 63rd minute. The score changes from 1–1 to 2–1. The five most recent **completed** matches stay the same.

```mermaid
flowchart TD
    A[Backend sends goal] --> B[WebSocket message handler]
    B --> C{Valid for this match?}
    C -->|No| D[Ignore or report]
    C -->|Yes| E[Update store]
    E --> F[Notify subscribers]
    F --> G[Update scoreboard]
    F --> H[Add goal to event list]
    G --> I[Browser displays changes]
    H --> I
```

| Layer | Responsibility |
| --- | --- |
| Backend | Prepare the match data and order each team's last five results. |
| WebSocket | Carry messages between the backend and browser. |
| Message handler | Read the payload, check its shape and match identity, then pass the update to the store. |
| Store | Hold the current match state and notify subscribers when relevant values change. |
| Subscriber | Decide whether the component needs an update and call its renderer. |
| Renderer | Change the relevant DOM elements. |
| Browser | Present the updated page. |

**Why check the payload?** TypeScript interfaces help while writing the application. They disappear during compilation, so incoming network data still needs runtime checks.

**Why a store?** The scoreboard and event list can read the same match state. The store can publish changes without knowing the HTML structure. This applies the **Observer pattern**. Responding to incoming messages is **event-driven programming**.

## Rendering

Changing a plain JavaScript object does not update the DOM automatically. In React, a state update can schedule a component render. In vanilla TypeScript, you decide which store changes call which renderers. In both cases, the browser handles painting.

### The Last 5 component

Keep `.containerfivematchresult` in the HTML as the destination. The proposed rendering responsibilities are:

| Function | Input and responsibility |
| --- | --- |
| Higher-level renderer, name pending | Receives both teams, builds the outer list and inserts it into the container alongside the Last 5 label. |
| `renderRecentMatchResult()` | Receives one Team, displays its abbreviation and delegates its inner results list. |
| `renderMatchResultsList()` | Uses `lastFiveGames` in backend order to create one item per outcome. Applies `.bg-win` or `.bg-loss`. Choose a draw style later. |

Decide whether each lower-level function returns a DOM element or fills a supplied destination. Keep that agreement clear so the caller knows who inserts the finished element.

> **Quick test** — Render the same team twice. If five results become ten, check which function owns replacing the old list.

## Debugging

Trace one change through the application. Stop at the first step where the observed value differs from what you expected.

| Symptom | First check in DevTools |
| --- | --- |
| Nothing appears on startup | In Network, confirm the entry script loaded. In Console, check for errors. In Sources, pause at initialization. |
| A goal never arrives | In Network, filter for WS, open the connection and inspect Messages. Open DevTools before reconnecting if needed. |
| The message arrives but the score stays unchanged | Pause in the message handler and compare the payload, selected match ID and store value. |
| The store changes but the screen stays stale | Pause in the subscriber, then the renderer. Check the destination in Elements. |
| A result appears twice | Check whether startup registered two listeners or the renderer appended to an existing list. |
| The right letter appears with the wrong color | Inspect the list item's classes and computed background color. |

## Interactivity checklist

**How do I get a function to run now and again when something changes?**

### 1. Make the first render work

- [ ] Choose one visible change, such as displaying Arsenal's five results.
- [ ] Identify the input, DOM destination and expected output.
- [ ] Write the renderer and call it once with sample data.
- [ ] Verify the result order, labels and colors. Call it again to check for duplicates.

### 2. Make the same function respond to change

- [ ] Identify the precise trigger. A change to `lastFiveGames` should refresh the results list. A live score change alone can leave it untouched.
- [ ] Register a subscriber during startup. Give it a way to call the renderer with current data.
- [ ] Decide who performs the first render. Some stores call subscribers immediately, others wait for a change.
- [ ] Simulate a store update before adding networking. Confirm the UI changes without a reload.
- [ ] Change an unrelated field and check that the results list stays intact.

### 3. Connect the backend

- [ ] Register handlers for WebSocket open, message, error and close events.
- [ ] Route valid messages through the same store update path you tested locally.
- [ ] Decide how to handle duplicate events, delayed snapshots and updates for a previous match.
- [ ] On reconnect, recover the current match state. Remove obsolete listeners and subscriptions when replacing a connection or component.

### 4. Verify the whole interaction

- [ ] Open the overlay mid-match. Confirm the initial score appears without waiting for another goal.
- [ ] Send one test goal. Confirm the score changes once and the event list gains one entry.
- [ ] Send updated recent results. Confirm the correct team's list changes in place.
- [ ] Reload the overlay and repeat the test. Confirm no duplicate entries or subscriptions.

**Next session** — Start with one team and sample data. Once you can make the same renderer run twice with different results, connect it to the store. That gives you a working UI test before you introduce the WebSocket.
