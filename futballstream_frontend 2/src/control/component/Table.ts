import {League, Match, Team} from "../../shared/types.ts";


export function updateTableItem(league: League, match: Match) {
    // const table = league.leagueTable;
    const table = tableSlicer(
        league.leagueTable,
        match.home.teamInfo.name,
        match.away.teamInfo.name,
    )

    const tableContainer = document.querySelector(".league-table-body");

    if(!table) return;
    table.forEach((item, index) => {
        const itemRow = document.createElement("div") ;
        itemRow.classList.add("league-table-row");
        itemRow.id = String("00"+index)
        const position = document.createElement("div");
        const teamName = document.createElement("div");
        const numberOfGamesPlayed = document.createElement("div");
        const  goalDifference = document.createElement("div");
        const pointsGain = document.createElement("div");


        if(item.tablePosition === 0) return

        // populate row
        position.textContent = String(item.tablePosition)
        teamName.textContent = item.teamInfo.name
        numberOfGamesPlayed.textContent = String(item.gamePlayed)
        goalDifference.textContent = String(item.goalDifference)
        position.textContent = String(item.pointAccumulated)

        if (item.teamInfo.name === match.home.teamInfo.name) {
            itemRow.classList.add(
                "table-row-match-team", "font-text-white");


        }

        if (item.teamInfo.name === match.away.teamInfo.name) {
            itemRow.classList.add(
                "table-row-match-team", "font-text-white");


        }



        // add color to



        // add part to row
        itemRow?.append(
            position,
            teamName,
            numberOfGamesPlayed,
            goalDifference,
            pointsGain
        )
        // #add table row to table
        tableContainer?.append(itemRow);

    })






    // <div class="league-table-row">
    //     <div>#</div>
    // <div>Team</div>
    // <div>P</div>
    // <div>GD</div>
    // <div>Pts</div>
    // </div>
}

function tableSlicer(table: Team[], homeTeamName: string | null, awayTeamName: string | null): Team[]{

    if(!table) return [];
    if(!homeTeamName) return [];
    if(!awayTeamName) return [];

// homeTeamName: string, awayTeamName: string
    let starting =  table.findIndex(item => item.teamInfo.name === homeTeamName)
    let ending = table.findIndex(item => item.teamInfo.name === awayTeamName)

    const maxPosition = Math.max(starting, ending)
    const minPosition = Math.min(starting, ending)
    console.log("Capacity", getLeagueTableCapacity());
    if(getLeagueTableCapacity() <= 0) return [];

    const endingMax = maxPosition +  getLeagueTableCapacity()

    const  slicedTable =  table.slice(maxPosition, endingMax)


    return [... new Set([...slicedTable, table[minPosition] ])].sort((a, b) => b.tablePosition - a.tablePosition);
}


function getLeagueTableCapacity(): number {
    const container = document.querySelector(".league-table-body");
    const row = document.querySelector(".league-table-row");

    const containerHeight = container?.clientHeight;
    const rowHight = row?.clientHeight
    console.log(rowHight);
    console.log(containerHeight);
    if(!rowHight || !containerHeight) return 0;


    return  Math.floor(container.clientHeight / row.clientHeight) - 2;
}
