import {ClientAction, FutballStore, League, Match, StoreAction} from "../shared/types";


import {
    renderMatchSelection,
    updateMatchItem,
    updateMatchScore,
    updateMatchStatus, updateWidgetMatchInformation,
} from "../control/component/MatchItems.ts";
import {store} from "../store/store.ts";
import { findLeagueFromFixture, findMatchFixture} from "./data.ts";
import {
    updateLastFiveMatchRecord, updateLastFiveTeamCode,
    updateLeagueName, updateMatchClock,
    updateScoreBoardHomeAwayName,
    updateScoreBoardHomeTeamName,
    updateScoreBoardMatchScore
} from "../control/component/ScoreboardItem.ts";
import {updateTableItem} from "../control/component/Table.ts";
import {updateAwayLineup, updateHomeLineup, updateLineupOptions} from "../control/component/LineUpPitchGrid..ts";
import {openMatchSelection} from "../control/component/setUp.ts";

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
function renderInitailLeagueMatches(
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

 function scoreboardHomeTeamName(
    state: FutballStore,
    action: StoreAction,
 ):void  {
    const fixture = findMatchFixture(action, state);

    if (!fixture) return console.log("No fixture found.");
     updateScoreBoardHomeTeamName(fixture)

}
 function scoreboardHomeAwayName(
    state: FutballStore,
    action: StoreAction, ): void {
    const fixture = findMatchFixture(action, state);
    if (!fixture) return console.log("No fixture found.");
     updateScoreBoardHomeAwayName(fixture)

}

function scoreboardMatchScore(
    state: FutballStore,
    action: StoreAction,
): void{
    const fixture = findMatchFixture(action, state);
    if (!fixture) return console.log("No fixture found.");
    updateScoreBoardMatchScore(fixture)

}

function scoreboardTime(
    state: FutballStore,
    action: StoreAction,
): void{
    const fixture = findMatchFixture(action, state);
    if (!fixture) return console.log("No fixture found.");
    updateMatchClock(fixture.minutes)

}
function scoreboardLeagueName(
    state: FutballStore,
    action: StoreAction,
): void{
    const league = findLeagueFromFixture(action, state);

    if (!league) return console.log("No league found.");
    updateLeagueName(league.code);
}

export function scoreboardLastFiveHomeCode(
    state: FutballStore,
    action: StoreAction
): void {

    const fixture = findMatchFixture(action, state);
    if (!fixture) return;

    updateLastFiveTeamCode(
        fixture.home.teamInfo.code,
        "#home-team"
    );
}

export function scoreboardLastFiveAwayCode(
    state: FutballStore,
    action: StoreAction
): void {

    const fixture = findMatchFixture(action, state);
    if (!fixture) return;

    updateLastFiveTeamCode(
        fixture.away.teamInfo.code,
        "#away-team"
    );
}

function scoreboardLastFiveHomeRecord(
    state: FutballStore,
    action: StoreAction,
): void{
    const fixture = findMatchFixture(action, state);
    if (!fixture) return console.log("No fixture found.");
    const homeTeam = fixture.home

    updateLastFiveMatchRecord(homeTeam.lastFiveGames, "#home-team-result")
}
function scoreboardLastFiveAwayRecord(
    state: FutballStore,
    action: StoreAction

): void{
    const fixture = findMatchFixture(action, state);
    if (!fixture) return console.log("No fixture found.");
    const homeTeam = fixture.away

    updateLastFiveMatchRecord(homeTeam.lastFiveGames, "#away-team-result")

}

export function updateLeagueTable(
    state: FutballStore,
    action: StoreAction
): void {

    console.log("League table observer executed");

    const league = findLeagueFromFixture(action, state);
    const fixture = findMatchFixture(action, state);

    console.log("League:", league);
    console.log("Fixture:", fixture);

    if (!league || !fixture) return;

    updateTableItem(league, fixture);
}


export function teamLineUp( state: FutballStore,
                            action: StoreAction){

}

export function selectLineUpOption(state: FutballStore, action: StoreAction){
    if (action.type !== "select-lineup") return;

    const fixture = findMatchFixture(action, state);
    if (!fixture) return

    updateLineupOptions(fixture)
}
export function selectHomelineUp(
    state: FutballStore,
    action: StoreAction
): void {
    const fixture = findMatchFixture(action, state);

    if (!fixture) return;

    updateHomeLineup(fixture.home);
}

export function selectAwaylineUp(
    state: FutballStore,
    action: StoreAction
): void {
    const fixture = findMatchFixture(action, state);

    if (!fixture) return;

    updateAwayLineup(fixture.away);
}


export function selectWidgetMatchInformation(
    state: FutballStore,
    action: StoreAction
){
    const league = findLeagueFromFixture(action, state);
    const fixture = findMatchFixture(action, state);
    if (!fixture || !league) return

    updateWidgetMatchInformation(fixture, league);
}

export function updateLeagueSelector(
    state: Match
): void {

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





// export function updateMatchClock(
//     state: FutballStore
// ): void {
//
//     // Retrieve the selected match.
//
//     // Update elapsed time and match status.
// }


export function updateLineup(
    state: FutballStore
): void {

    // Retrieve the starting lineups.

    // Determine whether the formation changed.

    // Update affected player components.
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

 // type SubscriptionType =
 //    | "league-selector"
 //    | "match-selector"
 //    | "scoreboard"
 //    | "clock"
 //    | "lineup"
 //    | "league-table"
 //    | "alert"
 //    | "score"
 //    | "time"
 //    | "match";
export function registerObservers(): void {
    ////////////////////// User Action //////////////

    store.subscribe("match-selection", renderInitailLeagueMatches)
    store.subscribe("match-selected", scoreboardHomeTeamName)
    store.subscribe ("match-selected", scoreboardHomeAwayName)
    store.subscribe("match-selected", scoreboardMatchScore)
    store.subscribe("match-selected", scoreboardTime)
    store.subscribe("match-selected", scoreboardLeagueName)
    store.subscribe("match-selected", scoreboardLastFiveHomeCode)
    store.subscribe("match-selected", scoreboardLastFiveAwayCode)
    store.subscribe("match-selected", scoreboardLastFiveHomeRecord)
    store.subscribe("match-selected", scoreboardLastFiveAwayRecord)
    store.subscribe("match-selected", selectWidgetMatchInformation)
    store.subscribe("table-selected", updateLeagueTable)
    store.subscribe("lineup-option", selectLineUpOption)
    store.subscribe("lineup-home", selectHomelineUp)
    store.subscribe("lineup-away", selectAwaylineUp)
    store.subscribe("open-match", openMatchSelection);

    // select-lineup

    // Register league selector observer.

    // Register match selector observer.

    // Register scoreboard observer.

    // Register match clock observer.

    // Register lineup observer.

    // Register league table observer.

    // Register event alert observer.
}
