/**
 * Shared data shapes used by both pages: match, team, lineup, standings,
 * events, and the session layout. They mirror what the Main Service sends,
 * so the overlay and control panel always agree on the format.
 */

/**
 * Shared data shapes used by both pages. They mirror what the Main Service
 * sends, so the overlay and control panel always agree on the format.
 * Start small; add fields as the backend grows.
 */

// ---------------------------------widget Data ---------------- ////
/* ============================================================
   WIDGET INFORMATION
   ============================================================ */

// Commented out for now.
// Widget configuration is currently handled separately.

// export interface WidgetControl {
//     id: string;
//     title: string;
//     description: string;
//     toggleId: string;
//     enabled: boolean;
// }

export interface WidgetLayout {
    visible: boolean;
    pinned: boolean;
    x: number; // Fraction of canvas width, 0..1
    y: number; // Fraction of canvas height, 0..1
}


/* ============================================================
   TEAM INFORMATION
   ============================================================ */

// Previously not exported.
// Exported to allow reuse across different modules.

export interface TeamInfo {
    id: number | null;
    code: string | null;
    name: string | null;
    logoUrl: string | null;
    color: string ;
}

export type GameResult = "W" | "L" | "D";

export type ResultColor = "#C6F24E" | "#E5484D" | "#4A525D";

export interface Team {
    teamInfo: TeamInfo;
    gamePlayed: number;
    goalDifference: number;
    pointAccumulated: number;
    tablePosition: number;
    lastFiveGames: GameResult[];
    teamFormation: string;
}


/* ============================================================
   LEAGUE INFORMATION
   ============================================================ */

export interface League {
    id: number;
    internalId: string;
    name: string;
    code: string;
    country: string;
    type: string;
    color: string;
    todayMatches: Match[];
    leagueTable: Team[];
}


/* ============================================================
   MATCH INFORMATION
   ============================================================ */

export interface Score {

    // home: number;
    // away: number;

    // Allow null when scores are unavailable or the match
    // has not started.

    home: number | null;
    away: number | null;
}

export type MatchStatus =
    | "NS"    // Not Started
    | "1H"    // First Half
    | "HT"    // Half Time
    | "2H"    // Second Half
    | "ET"    // Extra Time
    | "P"     // Penalty Shootout
    | "FT"    // Full Time
    | "AET"   // After Extra Time
    | "PEN"   // Finished After Penalties
    | "PST"   // Postponed
    | "CANC"  // Cancelled
    | "ABD"   // Abandoned
    | "SUSP"; // Suspended

export interface Match {
    fixtureId: string;
    kickoffUtc: string;
    status: MatchStatus;
    // Current elapsed match time in minutes.
    elapsed: number | null;
    home: Team;
    away: Team;
    // score: { home: number; away: number };
    // Reuse the existing Score interface.
    score: Score;
    // Starting lineups may be unavailable before kickoff.
    homeLineup: Lineup | null;
    awayLineup: Lineup | null;
    // Collection of events associated with this match.
    events: MatchEvent[];
    minutes: string | null;
}


/* ============================================================
   LINEUP INFORMATION
   ============================================================ */

export interface LineupPlayer {
    number: number;
    name: string;
    position: "G" | "D" | "M" | "F";

    // grid: string;
    // Allow null when grid positioning is unavailable.

    grid: string | null; // Example: "2:3" = row 2, column 3
}

export interface Lineup {
    teamId: number;
    formation: string; // Example: "4-3-3"
    startXI: LineupPlayer[];
}


/* ============================================================
   MATCH EVENTS AND ALERTS
   ============================================================ */

// TODO: Define the structure of an incoming match alert.

export interface MatchEventAlert {

}

// TODO: Define the structure of individual match events.

export interface MatchEventAlert {
    alertId: string;
    event: MatchEvent;
    message: string;
    duration: number; // Display duration in milliseconds
}
export interface MatchEvent {
    eventId: string;
    fixtureId: number;
    type: MatchEventType;
    minute: number;
    teamId: number;
    player: string | null;
    assist: string | null;
    description: string | null;
}


/* ============================================================
   RESULT COLOR CONFIGURATION
   ============================================================ */

// Static configuration stored outside the application state.

export const resultColors: Record<GameResult, ResultColor> = {
    W: "#C6F24E",
    L: "#E5484D",
    D: "#4A525D"
};


/* ============================================================
   FOOTBALL APPLICATION STORE
   ============================================================ */

export interface FutballStore {

    // Available leagues and their associated football data.

    leagues: League[];
    /* ---------------- Streamer Selections ---------------- */
    // References League.internalId
    selectedLeagueId: string | null;
    selectFixtureID: string | null;
    // References Match.fixtureId

    /* ---------------- Match Alerts ----------------------- */
    // alert: MatchEventAlert;
    // Allow null when there is no active alert.
    alert: MatchEventAlert | null;
    /* ---------------- Result Colors ---------------------- */
    // resultColor: ResultColor;
    // Moved outside the store into static resultColors configuration.
    /* ---------------- Application Status ----------------- */
    loading: boolean;

    error: string | null;
}

// ---------- Initial state ----------

// Builds one blank team. A function, so every call gives a new copy.
export const emptyTeam = (): Team => ({
    teamInfo: {
        id: null,
        code: null,
        name: null,
        logoUrl: null,
        color: "",
    },
    // formation: '', // Moved to Lineup
    // scores: null,  // Moved to Match.score
    tablePosition: 0,
    gamePlayed: 0,
    goalDifference: 0,
    pointAccumulated: 0,
    lastFiveGames: [],
    teamFormation: "",
});

export type WidgetName =
    | "scoreboard"
    | "line-up"
    | "league-table"
    | "event-alerts";
export type MatchEventType =
    | "goal"
    | "yellow"
    | "red"
    | "sub"
    | "penalty"
    | "var"
    | "own-goal";

/** Every message the Main Service can push to the overlay. */
/**
 * Every football-related message the Main Service
 * can push to the application.
 */
export type ServerMessage =
    { type: "matches";  leagueId: number; matches: Match[]; }
    | { type: "match";  leagueId: number; match: Match; }
    // Update the current match score.
    | { type: "score"; fixtureId: number; score: Score; elapsed: number | null; status: MatchStatus; }
    // Update the match clock and status.
    | { type: "match-status"; fixtureId: number; elapsed: number | null; status: MatchStatus; }
    // Update team lineups.
    | { type: "lineup"; fixtureId: number; homeLineup: Lineup | null; awayLineup: Lineup | null; }
    // Update league standings.
    | { type: "league-table"; leagueId: number; leagueTable: Team[]; }
    // Register an event in match history.
    | { type: "event"; event: MatchEvent; }
    // Display an incoming event notification.
    | { type: "alert"; alert: MatchEventAlert; }
    // Notify the application of delayed live data.
    | { type: "delayed"; fixtureId: number; };


/* ============================================================
   STORE SUBSCRIPTIONS
   ============================================================ */

/**
 * Identifies the different subscriber groups within
 * the application.
 */
export type SubscriptionType =
    | "league-selector"
    | "match-selection"
    | "match-selected"
    | "table-selected"
    | "open-match"
    | "lineup-option"
    | "scoreboard"
    | "clock"
    | "lineup-home"
    | "lineup-away"
    | "league-table"
    | "alert"
    | "score"
    | "time"
    | "match";


/**
 * Represents a callback function registered by a component
 * to receive updated application information.
 */

export type stateType = FutballStore | League | MatchEventAlert
// export type Listener<T extends stateType = FutballStore> = (state: T) => void;
export type Listener<T extends stateType> =
    (state: T,
     action: StoreAction) => void;


/**
 * Represents actions initiated by the streamer
 * or the application itself.
 */
export type ClientAction =
    | {
    type: "initial-load";
    leagues: League[];
}
    | {
    type: "select-league";
    leagueId: string;
}
    | {
    type: "select-match";
    fixtureId: string;
}
|{
    type: "table-selector";
    fixtureId: string;
}
|{
    type: "set-selected-match";
    fixtureId: string;
}
|{
   type: "select-lineup"
    fixtureId: string;
}
|
{
    type: "lineup-selected-away";
    fixtureId: string;
}
|{
        type: "lineup-selected-home";
        fixtureId: string;
}
|{
    type: "open-match-selection"
}
// | {
//     type: "select-another-match";
//     fixtureId: string;
// }


//type: "select-team-lineup"

/**
 * Combines incoming backend messages and actions
 * initiated by the frontend.
 */
export type StoreAction = ServerMessage | ClientAction;


/**
 * Defines the common signature for notification strategies.
 *
 * Each strategy determines which subscriber groups
 * should receive an update.
 */
export type NotificationStrategy = (
    action: StoreAction,
    state: FutballStore
) => SubscriptionType[];
