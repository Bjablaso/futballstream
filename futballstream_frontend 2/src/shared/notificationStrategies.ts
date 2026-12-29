import type {
    NotificationStrategy,
    StoreAction, SubscriptionType
} from "../shared/types";


/**
 * ============================================================
 * NOTIFICATION STRATEGIES
 * ============================================================
 *
 * Responsible for determining which subscriber groups
 * should receive notifications following a state update.
 *
 * Each strategy follows the same function signature but
 * implements different notification rules.
 *
 * Strategies return subscriber group names.
 *
 * They do not directly modify application state,
 * manipulate the DOM or execute subscriber callbacks.
 *
 * Strategies may inspect:
 *
 * - Incoming action type.
 * - Match event type.
 * - Selected league ID.
 * - Selected fixture ID.
 * - Current application state.
 */


/**
 * Notify all relevant components during initialization.
 */
// export type SubscriptionType =
//     | "league-selector"
//     | "match-selector"
//     | "scoreboard"
//     | "clock"
//     | "lineup"
//     | "league-table"
//     | "alert";

const initialLoadStrategy: NotificationStrategy = (
    action,
    state
) => {

    // Return all subscriber groups.

    return [];
};


/**
 * Handle league selection and available match updates.
 */
const leagueSelectionStrategy: NotificationStrategy = (
    action,
    state
):SubscriptionType[] => {
    switch (action.type){
        case "select-league":
            return [
                "match-selection"
            ]

    }


    // Identify subscribers dependent on the selected league.

    return [];
};


/**
 * Handle selection of a new match.
 */
const matchSelectionStrategy: NotificationStrategy = (
    action,
    state
): SubscriptionType[] => {
    switch (action.type) {
        case "select-match":
            return [
                "match-selected",
            ]


    }

    // Identify all components dependent on the selected match.

    return [];
};

/**
 * Handle incoming league standings.
 */
const leagueTableStrategy: NotificationStrategy = (
    action,
    state
) => {
    switch (action.type){
        case "table-selector":
            return [
                "table-selected"
            ]
    }
    // Identify league table subscribers.

    return [];
};

const leaguelineUpStrategy: NotificationStrategy = (
    action,
    state
)=> {
    console.log("Lineup action:", action.type);
    switch (action.type){
        case "select-lineup":
            return [
                "lineup-option",
                "lineup-home"
            ]
    }
    return [];
}


/**
 * Handle incoming match score updates.
 */
const scoreUpdateStrategy: NotificationStrategy = (
    action,
    state
) => {

    // Verify which fixture received the update.

    // Identify scoreboard, clock and match list dependencies.

    return [];
};


/**
 * Handle incoming match clock and status updates.
 */
const matchStatusStrategy: NotificationStrategy = (
    action,
    state
) => {

    // Identify components displaying match time and status.

    return [];
};


/**
 * Handle incoming lineup information.
 */
export const lineupStrategy: NotificationStrategy = (
    action,
    state
) => {

    // Verify the fixture ID.

    // Identify lineup-dependent subscribers.

    return [];
};





/**
 * Handle individual football events.
 */
const matchEventStrategy: NotificationStrategy = (
    action,
    state
) => {

    // Determine the incoming event type.

    // Goal.

    // Yellow card.

    // Red card.

    // Substitution.

    // VAR.

    // Identify subscribers whose underlying data changed.

    return [];
};


/**
 * Handle incoming event alerts.
 */
const alertStrategy: NotificationStrategy = (
    action,
    state
) => {

    // Identify alert subscribers.

    return [];
};


/**
 * Handle delayed live information.
 */
const delayedStrategy: NotificationStrategy = (
    action,
    state
) => {

    // Identify components displaying connection or delay status.

    return [];
};


/**
 * Select the appropriate notification strategy
 * based on the incoming action.
 */

export function selectNotificationStrategy(
    action: StoreAction
): NotificationStrategy {
    console.log("clicked home team:", action.type);
    switch (action.type) {
        case "select-league":
            return leagueSelectionStrategy;
        case "initial-load":
            return initialLoadStrategy;
        case "select-match":
            return matchSelectionStrategy;
        case "table-selector":
            return leagueTableStrategy;
        case "select-lineup":
            return leaguelineUpStrategy
        case "open-match-selection":
            return () => ["open-match"];
        case "lineup-selected-home":
            return () => ["lineup-home"]
        case "lineup-selected-away":
            return() => ["lineup-away"]


        default:
            return () => []

    }
}
