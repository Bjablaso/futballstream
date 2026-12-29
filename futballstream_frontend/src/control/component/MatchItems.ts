import type {Match, Team, Score, League, FutballStore} from "../../shared/types.ts";


/* -------------------------------------------------------------------------- */
/*                          COMPONENT REFERENCES                              */
/* -------------------------------------------------------------------------- */

/**
 * Holds references to the individual DOM elements
 * belonging to a single match row.
 */
export interface MatchRowElements {
    row: HTMLDivElement;
    homeTeam: HTMLSpanElement;
    homeColor: HTMLDivElement;
    score: HTMLDivElement;
    awayTeam: HTMLSpanElement;
    awayColor: HTMLDivElement;
    status: HTMLDivElement;
}


/**
 * Stores existing match components by fixture ID.
 * Allows individual elements to be updated without
 * repeatedly querying or recreating the DOM.
 */
const matchRows = new Map<string, MatchRowElements>();


/* -------------------------------------------------------------------------- */
/*                          COMPONENT CREATION                                */
/* -------------------------------------------------------------------------- */

/**
 * Creates and populates a match component.
 * Registers the component references in the Map.
 */
function createMatchItem(match: Match): MatchRowElements {


    // Create the outer match row container.
    const container = document.createElement("div");


    container.classList.add(
        "match-row",
        "bg-bluish-black",
        "hoverable"
    );

    container.id = match.fixtureId;

    // Create the home team container.
    const hometeam = document.createElement("div");

    hometeam.classList.add(
        "match-home",
        "font-text-white"
    );

    // Create the home team name.
    const homeTeamName = document.createElement("span");

    // Create the home team color indicator.
    const homColor = document.createElement("div");

    homColor.classList.add(
        "match-team-color",
        "bg-home"
    );

    // Create the match score.
    const score = document.createElement("div");

    score.classList.add(
        "match-score",
        "font-text-lightgray"
    );

    // Create the away team container.
    const away = document.createElement("div");

    away.classList.add(
        "match-away",
        "font-text-white"
    );

    // Create the away team color indicator.
    const awayColor = document.createElement("div");

    awayColor.classList.add(
        "match-team-color",
        "bg-away"
    );

    // Create the away team name.
    const awayTeamName = document.createElement("span");

    // Create the match status container.
    const status = document.createElement("div");

    status.classList.add("match-status");

    // Assemble the parent-child relationships.
    hometeam.append(homeTeamName, homColor);
    away.append(awayColor, awayTeamName);

    container.append(
        hometeam,
        score,
        away,
        status
    );

    // Store references to the created elements.
    const elements: MatchRowElements = {
        row: container,
        homeTeam: homeTeamName,
        homeColor: homColor,
        score,
        awayTeam: awayTeamName,
        awayColor,
        status
    };

    // Register the component for future updates.
    matchRows.set(match.fixtureId, elements);

    // Populate the component with initial match data.
    updateMatchItem(match);

    return elements;
}


/* -------------------------------------------------------------------------- */
/*                          COMPONENT RETRIEVAL                                */
/* -------------------------------------------------------------------------- */

/**
 * Retrieves an existing match component by fixture ID.
 */
export function getMatchItem(
    fixtureId: string
): MatchRowElements | undefined {

    return matchRows.get(fixtureId);
}


/* -------------------------------------------------------------------------- */
/*                          COMPONENT REMOVAL                                  */
/* -------------------------------------------------------------------------- */

/**
 * Removes a match component from the DOM
 * and deletes its stored references.
 */
export function removeMatchItem(
    fixtureId: string
): void {

    // Retrieve the existing component.
    const elements = getMatchItem(fixtureId);

    if (!elements) return;

    // Remove the component from the DOM.
    elements.row.remove();

    // Remove the component references.
    matchRows.delete(fixtureId);
}


/* -------------------------------------------------------------------------- */
/*                          INDIVIDUAL UPDATES                                 */
/* -------------------------------------------------------------------------- */

/**
 * Updates the home team name and color.
 */
export function updateMatchHome(
    fixtureId: string,
    team: Team
): void {

    const elements = getMatchItem(fixtureId);

    if (!elements) return;

    // Update the home team name.
    elements.homeTeam.textContent = team.teamInfo.name ?? "";

    // Update the home team color.
    elements.homeColor.style.backgroundColor =
        team.teamInfo.color ?? "";
}


/**
 * Updates the away team name and color.
 */
export function updateMatchAway(
    fixtureId: string,
    team: Team
): void {

    const elements = getMatchItem(fixtureId);

    if (!elements) return;

    // Update the away team name.
    elements.awayTeam.textContent = team.teamInfo.name ?? "";

    // Update the away team color.
    elements.awayColor.style.backgroundColor =
        team.teamInfo.color ?? "";
}


/**
 * Updates only the match score.
 */
export function updateMatchScore(
    fixtureId: string,
    score: Score
): void {

    const elements = getMatchItem(fixtureId);

    if (!elements) return;

    // Retrieve the home and away scores.
    const { home, away } = score;

    // Update the score element.
    elements.score.textContent = `${home}-${away}`;
}


/**
 * Updates only the match clock and status.
 */
export function updateMatchStatus(
    fixtureId: string,
    match: Match
): void {

    const elements = getMatchItem(fixtureId);

    if (!elements) return;

    const { status, minutes } = match;

    // Determine whether the match has finished.
    const isFinished = ["FT", "AET", "PEN"].includes(status);

    // Format the match minute.
    const formattedMinute = String(minutes ?? 0).padStart(2, "0");

    // Update the status text.
    elements.status.textContent = isFinished
        ? "FT"
        : `LIVE ${formattedMinute}'`;

    // Update the background and text colors.
    elements.status.classList.toggle("bg-lime-green", !isFinished);
    elements.status.classList.toggle("font-text-black", !isFinished);

    elements.status.classList.toggle("bg-draw", isFinished);
    elements.status.classList.toggle("font-text-white", isFinished);
}


/* -------------------------------------------------------------------------- */
/*                          COMPLETE MATCH UPDATE                              */
/* -------------------------------------------------------------------------- */

/**
 * Updates every element belonging to an existing match.
 * Reuses the individual update functions.
 */
export function updateMatchItem(
    match: Match
): void {

    const { fixtureId } = match;

    // Update home team information.
    updateMatchHome(fixtureId, match.home);

    // Update away team information.
    updateMatchAway(fixtureId, match.away);

    // Update match score.
    updateMatchScore(fixtureId, match.score);

    // Update match status.
    updateMatchStatus(fixtureId, match);
}


/* -------------------------------------------------------------------------- */
/*                          COMPONENT RENDERING                                */
/* -------------------------------------------------------------------------- */
/**
 * Renders the available matches for the selected league.
 *
 * Responsibilities:
 *
 * 1. Initial render:
 *    Create and populate match components when none exist.
 *
 * 2. Same league:
 *    Update existing match components while preserving
 *    their DOM references.
 *
 * 3. Different league:
 *    Reuse existing match components, associate them
 *    with new fixture IDs and update their contents.
 *
 * Additional behavior:
 * - Create additional components when required.
 * - Remove surplus components.
 * - Maintain accurate fixture references in the Map.
 * - Preserve existing DOM elements and event listeners.
 */
export function renderMatchSelection(
    league: League
): void {

    // const league = state.leagues
    // Retrieve the match selector body container.
    const container = document.querySelector<HTMLElement>(
        ".widget-match-selector-body"
    );
    const MAX_MATCHES = 5;

    if (!container) return;

    // Retrieve the incoming league information.
    const leagueID = String(league.id);
    const matches = league.todayMatches.slice(0, MAX_MATCHES);

    // Retrieve the currently displayed league ID.
    const currentLeagueID = container.dataset.leagueId;

    // Retrieve existing match components.
    const existingRows = container.querySelectorAll(".match-row");

    // Associate the container with the incoming league.
    container.dataset.leagueId = leagueID;


    /* ---------------------------------------------------------------------- */
    /*                        NO AVAILABLE MATCHES                             */
    /* ---------------------------------------------------------------------- */

    if (matches.length === 0) {

        container.replaceChildren();
        matchRows.clear();

        container.textContent = "No matches available today.";

        return;
    }


    /* ---------------------------------------------------------------------- */
    /*                 CONDITION 1: INITIAL COMPONENT CREATION                  */
    /* ---------------------------------------------------------------------- */

    if (existingRows.length === 0) {

        // Remove any previous empty-state message.
        container.replaceChildren();

        // Clear obsolete references.
        matchRows.clear();

        for (const match of matches) {

            // Create and populate the match component.
            const elements = createMatchItem(match);

            // Register the component references.
            matchRows.set(match.fixtureId, elements);

            // Insert the component into the DOM.
            container.append(elements.row);
        }

        return;
    }


    /* ---------------------------------------------------------------------- */
    /*                 CONDITION 2: SAME LEAGUE                                */
    /* ---------------------------------------------------------------------- */

    if (currentLeagueID === leagueID) {

        // Retrieve incoming fixture IDs.
        const fixtureIds = new Set(
            matches.map(match => match.fixtureId)
        );

        // Remove fixtures that are no longer available.
        for (const fixtureId of matchRows.keys()) {

            if (!fixtureIds.has(fixtureId)) {
                removeMatchItem(fixtureId);
            }
        }

        // Update existing fixtures or create missing fixtures.
        for (const [index, match] of matches.entries()) {

            let elements = getMatchItem(match.fixtureId);

            if (elements) {

                // Update all existing component values.
                updateMatchItem(match);

            } else {

                // Create a newly available fixture.
                elements = createMatchItem(match);

                // Register the new component.
                matchRows.set(match.fixtureId, elements);
            }

            // Maintain the correct display order.
            const currentRow = container.children.item(index);

            if (currentRow !== elements.row) {
                container.insertBefore(elements.row, currentRow);
            }
        }

        return;
    }


    /* ---------------------------------------------------------------------- */
    /*                 CONDITION 3: DIFFERENT LEAGUE                           */
    /* ---------------------------------------------------------------------- */

    // Retrieve existing component references for reuse.
    const reusableRows = Array.from(matchRows.values());

    // Remove previous fixture associations.
    // The actual DOM elements remain available.
    matchRows.clear();

    for (const [index, match] of matches.entries()) {

        let elements = reusableRows[index];

        if (elements) {

            // Associate the existing row with the new fixture.
            elements.row.id = match.fixtureId;

            // Register the new fixture association.
            matchRows.set(match.fixtureId, elements);

            // Update all component values.
            updateMatchItem(match);

        } else {

            // Create additional components when required.
            elements = createMatchItem(match);

            // Register the new component.
            matchRows.set(match.fixtureId, elements);
        }

        // Maintain the correct display order.
        const currentRow = container.children.item(index);

        if (currentRow !== elements.row) {
            container.insertBefore(elements.row, currentRow);
        }
    }

    // Remove surplus components from the previous league.
    for (let i = matches.length; i < reusableRows.length; i++) {
        reusableRows[i].row.remove();
    }
}

export function updateWidgetMatchInformation(
    match: Match,
    league: League
): void {

    const homeTeam = document.getElementById("widget-home-team-name");
    const awayTeam = document.getElementById("widget-home-away-name");
    const leagueName = document.getElementById("widget-league-name");

    if (homeTeam) homeTeam.textContent = match.home.teamInfo.name;
    if (awayTeam) awayTeam.textContent = match.away.teamInfo.name;
    if (leagueName) leagueName.textContent = league.name;
}
