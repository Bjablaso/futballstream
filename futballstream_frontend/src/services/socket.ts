/**
 * Opens a WebSocket to the Main Service and hands each parsed message to
 * onMessage. Reconnects automatically if the connection drops (FE-06), so
 * the overlay keeps showing its last state and recovers on its own.
 */
import type { ServerMessage } from '../shared/types';

export function connect(
    url: string,
    onMessage: (msg: ServerMessage) => void,
    retryMs = 2000,
): void {
    const ws = new WebSocket(url);

    ws.onmessage = (event: MessageEvent<string>) => {
        try {
            onMessage(JSON.parse(event.data) as ServerMessage);
        } catch (err) {
            console.error('Bad message from server:', event.data, err);
        }
    };

    ws.onclose = () => {
        setTimeout(() => connect(url, onMessage, retryMs), retryMs);
    };
}
