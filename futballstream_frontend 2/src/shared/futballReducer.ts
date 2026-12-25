import { FutballStore,StoreAction } from './types';



/**
 * ============================================================
 * FOOTBALL REDUCER
 * ============================================================
 *
 * Responsible for calculating the next application state
 * based on an incoming action.
 *
 * The reducer receives the existing state and an action
 * containing information about the requested update.
 *
 * Responsibilities:
 *
 * - Identify the incoming action.
 * - Determine which information requires modification.
 * - Preserve unaffected application data.
 * - Return a new state object when information changes.
 * - Return the original state when no update is required.
 *
 * The reducer must remain independent of DOM manipulation,
 * subscriber notification and network requests.
 *
 * @param state Current application state.
 * @param action Incoming application or backend action.
 * @returns The resulting application state.
 */

export function footballReducer(
    state: FutballStore,
    action: StoreAction
): FutballStore {

    switch (action.type) {

        case "initial-load":
            // Populate the store with available leagues.
            return state;

        // case "select-league":
        //     // Update the selected league.
        //     // Clear any previous match selection.
        //     return state;

        case "matches":
            // Locate the corresponding league.
            // Populate its collection of today's matches.
            return state;

        case "select-match":
            // Update the selected match ID.
            // Clear previous match-specific alerts.
            return state;

        case "match":
            // Insert or update the complete match information.
            return state;

        case "score":
            // Locate the match using its fixture ID.
            // Update the score, elapsed time and status.
            return state;

        case "match-status":
            // Update the match clock and status.
            return state;

        case "lineup":
            // Update the home and away starting lineups.
            return state;

        case "league-table":
            // Update the corresponding league standings.
            return state;

        case "event":
            // Append the event to the corresponding match.
            // Prevent duplicate events.
            return state;

        case "alert":
            // Verify the alert belongs to the selected match.
            // Update the currently displayed alert.
            return state;

        case "delayed":
            // Update the live data delay indicator.
            return state;

        default:
            return state;
    }
}
