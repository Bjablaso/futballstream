/**
 * Overlay logic.
 * Connects to the Main Service over a WebSocket for this stream session and
 * listens for two kinds of updates:
 *   - layout changes from the control panel (which widgets are on, pinned,
 *     and where they sit)
 *   - live match data (score, clock, lineups, standings, events)
 * On each update it shows, hides, moves and fills in the widgets.
 * It never sends anything back; the overlay is display only.
 */
/**
 * Overlay logic. Connects to the Main Service for this session and updates
 * the widgets on every message. Display only: it never sends anything back.
 */
import { connect } from '../services/socket';
import type { ServerMessage } from '../shared/types';

const session = new URLSearchParams(location.search).get('session') ?? 'test-session';

connect(`ws://localhost:8000/ws/overlay/${session}`, (msg: ServerMessage) => {
    switch (msg.type) {
        case 'layout':
            console.log('layout', msg.widgets);
            break;
        case 'score':
            console.log(`score ${msg.score.home}-${msg.score.away} at ${msg.minute}'`);
            break;
        case 'event':
            console.log(`${msg.kind} ${msg.minute}' ${msg.player}`);
            break;
        case 'delayed':
            console.log('live data delayed');
            break;
    }
});
