import {League, Match} from "../../shared/types";
import { createIcons, Trophy, ChevronRight } from "lucide";




function createLeagueItem(league: League): HTMLDivElement {

    // Create the main league container
    const league_item = document.createElement("league-selector-item-select-item");
    const setup_one = document.getElementById("set-up-step-one")
    const setup_two = document.getElementById("set-up-step-two")
    league_item.classList.add(
        "league-selector-item-select-item",
        "bg-bluish-black",
        "hoverable",
        "border"

    );


    league_item.id = league.internalId;

    // Create the league color indicator
    const color_box = document.createElement("div");
    color_box.classList.add("color-box");
    color_box.style.backgroundColor = league.color;

    // Create the league abbreviation
    const abbreviation = document.createElement("div");
    abbreviation.classList.add("font-lg", "font-text-white");
    abbreviation.textContent = league.code;

    // Create the league information container
    const league_info = document.createElement("div");
    league_info.classList.add("league-info");

    // Create the league name
    const league_name = document.createElement("span");
    league_name.classList.add("font-2xs", "font-text-white");
    league_name.textContent = league.name;

    // Create the league region
    const league_region = document.createElement("span");
    league_region.classList.add("font-3xs", "font-text-lightgray");
    league_region.textContent = league.country;

    // Assemble the league information
    league_info.append(league_name, league_region);

    // Assemble the complete league component
    league_item.append(color_box, abbreviation, league_info);

    league_item.addEventListener("click", () => {
        setup_one.classList.add("hidden-content")
        setup_two.classList.remove("hidden-content")

    })

    return league_item;
}

export function renderContinentalLeague(league: League): void {

    const container = document.querySelector(".league-selector-item-five");
    const setup_one = document.getElementById("set-up-step-one")
    const setup_two = document.getElementById("set-up-step-two")

    if (!container) return;

    // Create trophy container
    const league_icon = document.createElement("div");
    league_icon.classList.add("league-icon", "trophy", "bg-lime-green");

    // Create trophy icon
    const trophy = document.createElement("i");
    trophy.setAttribute("data-lucide", "trophy");
    trophy.setAttribute("size", "24px");
    trophy.classList.add("font-md");

    league_icon.append(trophy);

    // Create league code
    const league_code = document.createElement("span");
    league_code.classList.add("league-code", "font-text-white", "font-sm");
    league_code.textContent = league.code;

    // Create league title
    const league_title = document.createElement("span");
    league_title.classList.add("league-title", "font-text-white", "font-2xs");
    league_title.textContent = league.name;

    // Create league subtitle
    const league_subtitle = document.createElement("span");
    league_subtitle.classList.add(
        "league-subtitle",
        "font-text-lightgray",
        "font-3xs"
    );
    league_subtitle.textContent = `${league.country} · league phase`;

    // Create arrow icon
    const league_arrow = document.createElement("i");
    league_arrow.classList.add("league-arrow", "font-text-lime-green");
    league_arrow.setAttribute("data-lucide", "chevron-right");

    // Assemble inner components
    container.replaceChildren(
        league_icon,
        league_code,
        league_title,
        league_subtitle,
        league_arrow
    );

    container.addEventListener("click", () => {
        setup_one.classList.add("hidden-content")
        setup_two.classList.remove("hidden-content")

    })


    createIcons({
        icons: { Trophy, ChevronRight }
    });
}


function createMatchItem(match: Match): HTMLDivElement {

    // Create match row
    const match_row = document.createElement("div");
    match_row.classList.add("match-row", "bg-bluish-black", "hoverable");

    // Create home team
    const match_home = document.createElement("div");
    match_home.classList.add("match-home", "font-text-white");

    const home_name = document.createElement("span");
    home_name.textContent = match.home.teamInfo.name;

    const home_color = document.createElement("div");
    home_color.classList.add("match-team-color", "bg-home");

    match_home.append(home_name, home_color);

    // Create match score
    const match_score = document.createElement("div");
    match_score.classList.add("match-score", "font-text-lightgray");
    match_score.textContent = `${match.home.scores} - ${match.away.scores}`;

    // Create away team
    const match_away = document.createElement("div");
    match_away.classList.add("match-away", "font-text-white");

    const away_color = document.createElement("div");
    away_color.classList.add("match-team-color", "bg-away");

    const away_name = document.createElement("span");
    away_name.textContent = match.away.teamInfo.name;

    match_away.append(away_color, away_name);

    // Create match status
    const match_status = document.createElement("div");
    match_status.classList.add("match-status", "bg-lime-green", "font-text-black");
    match_status.textContent = `LIVE`;

    // Assemble match row
    match_row.append(match_home, match_score, match_away, match_status);

    // setup_one.addEventListener("click", () => {
    //     setup_one.classList.remove("hidden-content")
    //     setup_two.classList.add("hidden-content")
    // })

    // match_row.addEventListener("click", () => {
    //
    // })

    return match_row;
}



export function renderLeagueSelector(leagues: League[]): void {

    const container = document.querySelector(
        ".league-selector-item-select"
    );

    if (!container) return;

    container.replaceChildren();

    leagues.forEach((league) => {
        if (league.internalId === "000") {
            renderContinentalLeague(league);
            return
        }
        const league_item = createLeagueItem(league);
        container.append(league_item);
    });
}



function renderMatchSelector(matches: Match[]): void {

    // Select the match container
    const container = document.querySelector(".widget-match-selector-body");

    if (!container) return;

    // Remove previously rendered matches
    container.replaceChildren();

    // Create and append a maximum of six matches
    matches.slice(0, 6).forEach((match) => {

        const match_item = createMatchItem(match);


        match_item.addEventListener("click", () => {

            // Store the selected match in the application state.

            // Fetch additional match information, including lineups,
            // league standings, and recent team results.

            // Notify subscribed observers to update the overlay components.

            // Close the setup dialog and display the streamer control panel.

            // Start listening for live match updates.

        });

        container.append(match_item);
    });
}


