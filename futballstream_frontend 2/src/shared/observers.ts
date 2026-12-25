import {ClientAction, FutballStore, League, Match, StoreAction} from "../shared/types";


import {
    renderMatchSelection,
    updateMatchItem,
    updateMatchScore,
    updateMatchStatus,
} from "../control/component/MatchItems.ts";
import {store} from "../store/store.ts";

/**
 * ============================================================
 * APPLICATION OBSERVERS
 * ============================================================
 *
 * Observers connect application state to UI components.
 *
 * Each observer retrieves the relevant information from
 * the Store and determines how its component should update.
 *
 * Observers may:
 *
 * - Perform initial component rendering.
 * - Update existing DOM elements.
 * - Insert new components.
 * - Remove obsolete components.
 * - Reorder existing components.
 *
 * Observers should avoid unnecessary DOM reconstruction.
 */



/* -------------------------------------------------------------------------- */
/*                          MATCH SELECTOR OBSERVERS                           */
/* -------------------------------------------------------------------------- */

/**
 * Handles initial rendering and league selection changes.
 */
export function renderInitailLeagueMatches(
    state: FutballStore,
    action: StoreAction
): void {

    // Verify the action type.
    if (action.type !== "select-league") return;

    // Retrieve the corresponding league from the store.
    const league = state.leagues.find(
        item => action.leagueId.includes(String(item.id))
    );

    if (!league) return;

    // Render the selected league's matches.
    renderMatchSelection(league);
}
/**
 * Updates an entire individual match component.
 */
export function matchObserver(
    state: Match
): void {

    updateMatchItem(state);
}


/**
 * Updates only the corresponding match score.
 */
export function matchScoreObserver(
    state: Match
): void {

    updateMatchScore(state.fixtureId, state.score);
}


/**
 * Updates the corresponding match clock and status.
 */
export function matchClockObserver(
    state: Match
): void {

    updateMatchStatus(state.fixtureId, state);
}







export function updateLeagueSelector(
    state: Match
): void {

    // Retrieve available leagues.

    // Create or update league selection components.
}


export function updateMatchSelector(
    state: Match
): void {



    // Retrieve the selected league.

    // Retrieve today's matches.

    // Identify existing match components.

    // Create missing match components.

    // Update existing match components.

    // Remove obsolete match components.
}


export function updateScoreboard(
    state: FutballStore
): void {

    // Retrieve the selected match.

    // Update team information when necessary.

    // Update the home and away scores.
}


export function updateMatchClock(
    state: FutballStore
): void {

    // Retrieve the selected match.

    // Update elapsed time and match status.
}


export function updateLineup(
    state: FutballStore
): void {

    // Retrieve the starting lineups.

    // Determine whether the formation changed.

    // Update affected player components.
}


export function updateLeagueTable(
    state: FutballStore
): void {

    // Retrieve the selected league's standings.

    // Update existing team rows.

    // Reorder rows when standings change.
}


export function updateEventAlert(
    state: FutballStore
): void {

    // Retrieve the active event alert.

    // Display the corresponding notification.

    // Handle alert expiration.
}


/**
 * Register application observers during initialization.
 */

 type SubscriptionType =
    | "league-selector"
    | "match-selector"
    | "scoreboard"
    | "clock"
    | "lineup"
    | "league-table"
    | "alert"
    | "score"
    | "time"
    | "match";
export function registerObservers(): void {
    ////////////////////// User Action //////////////

    store.subscribe("match-selection", renderInitailLeagueMatches)

    // Register league selector observer.

    // Register match selector observer.

    // Register scoreboard observer.

    // Register match clock observer.

    // Register lineup observer.

    // Register league table observer.

    // Register event alert observer.
}
