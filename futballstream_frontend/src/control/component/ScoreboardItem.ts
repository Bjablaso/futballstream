import { GameResult, Match,} from "../../shared/types.ts";



export function updateScoreBoardHomeTeamName(match: Match):void{
    const element = document.querySelector(".HomeTeamName");
    if (!element) return;
    element.textContent = match.home.teamInfo.name ?? ""

}

export function updateScoreBoardHomeAwayName(match: Match):void{
    const element = document.querySelector(".AwayTeamName");
    if (!element) return;
    element.textContent = match.away.teamInfo.name ?? ""
}

export function updateScoreBoardMatchScore(match: Match):void{
 const element = document.querySelector(".Score");
    // @ts-ignore
    element.textContent = match.score.home + " - " + match.score.away ;
}

export function updateMatchClock(time: string | null):void{
    if (!time) {
        console.log("0")
        return
    }
    const element = document.querySelector(".ClockTime");
    if (!element) return;

    element.textContent = time +"'"
}

export function updateLeagueName(league_name: string ):void{

    const element = document.querySelector(".leagueheader");
    console.log("Here", league_name);
    if (!element) return;
    element.textContent = league_name;

}


// <li class="resultli bg-win font-text-black">W</li>
// <li class="resultli bg-draw font-text-white">D</li>
//  <li class="resultli bg-loss font-text-white">L</li>


export function updateLastFiveMatchRecord(record: GameResult[], elementName: string):void{

    const container = document.querySelector(elementName);
    if (!container) return;

    container.replaceChildren()
    record.forEach(item => {

        const listItem = document.createElement("li");
        listItem.classList.add("resultli")
        cssResultApplier(item, listItem);
        container.append(listItem);
        // listItem.textContent = item;

        console.log(item)
    })



}

function cssResultApplier(item:GameResult, listItem: HTMLElement ){
    switch(item){
        case "W":
            listItem.classList.add(
                "bg-win",
                "font-text-black");
            listItem.textContent = item;
            break;
        case "D":
            listItem.classList.add(
                "bg-draw",
                "font-text-white"
            )
            listItem.textContent = item;
            break;
        case "L":
            listItem.classList.add(
                "bg-loss",
                "font-text-white"
                )
            listItem.textContent = item;
            break;
        default :
            listItem.classList.remove(
                "game_result_record",
                "bg-loss",
                "font-text-white");
            listItem.textContent = "TD";

    }

}

export function updateLastFiveTeamCode(
    code: string | null,
    selector: string
): void {

    const element = document.querySelector(selector);

    if (!element) return;

    element.textContent = code ?? "";
}
