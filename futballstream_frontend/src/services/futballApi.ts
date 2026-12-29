import { futballStore } from '../shared/futballstreamstore';

/**
 * futballApi.ts — THE DATA SOURCE (the producer side, async)
 *
 * What this file does:
 *  - Connects to the backend and receives data asynchronously.
 *  - Translates each backend message into a store update by calling
 *    footballStore.setState(...).
 *  - Reports connection status (connecting / live / error) through the store too.
 *
 * Pick ONE way to receive data, depending on what your backend offers:
 *  - WebSocket   → backend pushes messages      (new WebSocket(url), onmessage)
 *  - EventSource → backend pushes via SSE       (new EventSource(url), onmessage)
 *  - Polling     → you ask every few seconds    (async function + fetch + setInterval)
 *
 * Rules for this file:
 *  - Never touch the DOM here. Only call setState().
 *  - The renderers update automatically because they're subscribed.
 *
 * Flow: backend sends data → this file calls setState() → store notifies subscribers.
 */



// export a function, e.g. connectToMatch(matchId), that:
//   - opens the connection (or starts polling with async/await fetch)
//   - on each message: parse the JSON, then call setState with the relevant fields
//   - on error: setState({ status: 'error' })
//   - returns a cleanup function that closes the connection or stops polling
//


// export function connectToMatch(matchId: string) {
//     const socket = new WebSocket(`wss://your-backend/matches/${matchId}`);
//
//     socket.onopen = () => footballStore.setState({ status: 'live' });
//
//     socket.onmessage = (msg) => {
//         const data = JSON.parse(msg.data);
//
//         // Translate backend messages into state changes
//         if (data.type === 'score') {
//             footballStore.setState({ homeScore: data.home, awayScore: data.away });
//         }
//         if (data.type === 'event') {
//             const { events } = footballStore.getState();
//             footballStore.setState({ events: [...events, data.description] });
//         }
//         if (data.type === 'clock') {
//             footballStore.setState({ minute: data.minute });
//         }
//     };
//
//     socket.onerror = () => footballStore.setState({ status: 'error' });
//     socket.onclose = () => footballStore.setState({ status: 'finished' });
//
//     return () => socket.close();
// }
