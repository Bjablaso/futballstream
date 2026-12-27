import {League, Match, Team} from "../../shared/types.ts";


export function updateTableItem(league: League, match: Match) {
    // const table = league.leagueTable;
    const table = tableSlicer(
        league.leagueTable,
        match.home.teamInfo.name,
        match.away.teamInfo.name,
    )

    const tableContainer = document.querySelector(".league-table-body");


    // Remove existing team rows while preserving the header.
    tableContainer
        ?.querySelectorAll(".league-table-row:not(:first-child)")
        .forEach(row => row.remove());

    const header = document.querySelector(".league-table-header");

    if (header) {
        header.textContent = `${league.name.toUpperCase()} TABLE`;
    }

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
        pointsGain.textContent = String(item.pointAccumulated);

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

    const MAX_NUMBER_OF_TEAM = table.length
    const FIRST_HALFS = Math.ceil(MAX_NUMBER_OF_TEAM/2)
    if(getLeagueTableCapacity() <= 0) return [];
    const CAPACITY = getLeagueTableCapacity();



    let endingMax: number = 0
    let slicedTable: Team[] = []

    if (starting < FIRST_HALFS && ending < FIRST_HALFS) {
        slicedTable =  table.slice(0, CAPACITY)

    }else if ( starting > FIRST_HALFS && ending < FIRST_HALFS) {
        slicedTable =  table.slice(-CAPACITY)
    }else{
        const windowSize = Math.floor(CAPACITY / 2);
        const leftBoundry = minPosition - Math.floor(windowSize / 2);
        const rightBoundry = leftBoundry + windowSize - 1;

        const firstWindow = table.slice(leftBoundry, rightBoundry + 1);

        const secondLeftBoundry = maxPosition - Math.floor(windowSize / 2);
        const secondRightBoundry = secondLeftBoundry + windowSize - 1;
        const secondWindow = table.slice(
            secondLeftBoundry,
            secondRightBoundry + 1
        );

        const slicedTable = [...new Set([...firstWindow, ...secondWindow])];
    }


    if(endingMax === 0) return [];




    return [... new Set([...slicedTable, table[maxPosition] ])].sort((a, b) => a.tablePosition - b.tablePosition);
}


function getLeagueTableCapacity(): number {
    const container = document.querySelector(".league-table-body");
    const row = document.querySelector(".league-table-row");

    const containerHeight = container?.clientHeight;
    const rowHight = row?.clientHeight
    console.log(rowHight);
    console.log(containerHeight);
    if(!rowHight || !containerHeight) return 0;


    return  Math.floor(container.clientHeight / row.clientHeight) -1;
}
