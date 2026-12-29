// pitch is devide into 4 spaces verital [ goalkeeper, defender, midfielder attacker]
// horizontally the defender will determine the number of column in each row
import {Match, Team} from "../../shared/types.ts";
import {createJersey} from "./jersey.ts";

function pitch(
    teamFormation: Team
): void {

    // Retrieve formation including the goalkeeper.
    const formation = convertFormationToArray(teamFormation);
    // Determine grid dimensions.
    const row = formation.length;
    const largestRow = largestValue(formation);

    const container = document.querySelector<HTMLElement>(
        ".formation-container"
    );

    if (!container) return;

    container.replaceChildren();

    const teamColor = teamFormation.teamInfo.color ?? "#FFFFFF";

    const rgb = hexToRgb(teamColor)
    const textColor = getTextColor(rgb.r, rgb.g, rgb.b);


    // Remove the previous formation.
    container.querySelector(".formation-container")?.remove();

    container.style.setProperty("--rows", String(row));



    let playerIndex = 0;

    for (let i = formation.length - 1; i >= 0; i--) {
        const numberOfPlayers = formation[i];

        const formationRow = document.createElement("div");
        const rowWidth = container.clientWidth;
        const jerseyWidth = (rowWidth / largestRow) * 0.60;

        console.log("Container width:", container.clientWidth);
        console.log("Row width:", rowWidth);
        console.log("Jersey width:", jerseyWidth);

        formationRow.classList.add("formation-row");

        for (let j = 0; j < numberOfPlayers; j++) {
            // position by persentage
            const jerseySVG = createJersey(8, teamFormation.teamInfo.color, textColor )
            jerseySVG.classList.add("all-players");

            // Raise outside players only when there are more than two.
            if (
                numberOfPlayers > 2 &&
                (j === 0 || j === numberOfPlayers - 1)
            ) {
                jerseySVG.classList.add("outer-player");
            }
            jerseySVG.style.width = `${jerseyWidth}px`;
            jerseySVG.style.height = "auto";


            formationRow.append(jerseySVG);

            playerIndex++;

        }
        container.append(formationRow);

    }


}

function convertFormationToArray(formation: Team): number[] {

    const array_num = formation.teamFormation
        .split("-")
        .map(Number);

    return [
        1,
        ...array_num
    ];
}

function largestValue(arr: number[]): number {
    if (arr.length === 0) {
        return 0;
    }

    let largest = 0

    for( let i = 0; i < arr.length; i++ ){
        largest = Math.max(largest, arr[i]);
    }
    return largest
}


function getTextColor(r: number, g: number, b: number): string {

    const linearize = (value: number) => {
        const c = value / 255;
        return c <= 0.04045
            ? c / 12.92
            : ((c + 0.055) / 1.055) ** 2.4;
    };

    const luminance =
        0.2126 * linearize(r) +
        0.7152 * linearize(g) +
        0.0722 * linearize(b);

    return luminance > 0.179 ? "black" : "white";
}


function hexToRgb(hex: string) {
    hex = hex.replace("#", "");

    const r = parseInt(hex.slice(0, 2), 16);
    const g = parseInt(hex.slice(2, 4), 16);
    const b = parseInt(hex.slice(4, 6), 16);

    return { r, g, b };
}


export function updateLineupOptions(match: Match): void {

    const homeTeam = document.getElementById("home-team-lineup");
    const awayTeam = document.getElementById("away-team-lineup");
    const formation = document.getElementById("line-up-formation");

    // Populate the initial lineup information.
    if (homeTeam) homeTeam.textContent = match.home.teamInfo.code;
    if (awayTeam) awayTeam.textContent = match.away.teamInfo.code;
    if (formation) formation.textContent = match.home.teamFormation;
}

export function updateHomeLineup(team: Team): void {

    const formation = document.getElementById("line-up-formation");

    if (formation) {
        formation.textContent = team.teamFormation;
    }

    pitch(team);
}

export function updateAwayLineup(team: Team): void {

    const formation = document.getElementById("line-up-formation");

    if (formation) {
        formation.textContent = team.teamFormation;
    }

    pitch(team);
}
