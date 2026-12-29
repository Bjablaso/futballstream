
import {selectNotificationStrategy} from "../../shared/notificationStrategies.ts";
import {StoreAction} from "../../shared/types.ts";
import {data} from "../../shared/data.ts";
import {store} from "../../store/store.ts";
import settingData from '../../data/setting.json'

/**
 * Registers user interactions for league selection.
 *
 * - Retrieve all available league components.
 * - Attach a click event listener to each component.
 * - Retrieve the selected league's internal ID.
 * - Dispatch the corresponding client action to the store.
 */
export function registerLeagueSelection(): void {
   // const container = document.querySelector('.league-selector-item-select');
    const elementList = document.querySelectorAll('.league-selector-item-select-item');

    // get the id upon click
    for (const element of elementList) {
        element.addEventListener('click', (e) => {
            const id = element.id
            const league =  data.find(item => item.internalId === id);

            if (!league) return;

            const action: StoreAction = {
                type: "select-league",
                leagueId: league.id
            }

          store.dispatch(action);

        })
    }
}

export function registureMatchSelection(): void {

    const container = document.querySelector(
        ".widget-match-selector-body"
    );
    const set_up = document.querySelector<HTMLDialogElement>("#setup")

    if (!container) return;

    container.addEventListener("click", (event) => {

        if (!(event.target instanceof Element)) return;

        // Retrieve the individual match row.
        const element = event.target.closest(".match-row");

        if (!element) return;

        // Retrieve the fixture ID.
        const id = element.id;




        const action: StoreAction = {
            type: "select-match",
            fixtureId: id
        }
        const action_two: StoreAction = {
            type: "set-selected-match",
            fixtureId: id
        }




        store.dispatch(action);
        store.dispatch(action_two);

        console.log("match id is:", id);
        if (!set_up) return;
        set_up?.close();

        toggleOverlayVisibility()

        // settingData.widgetItemList.forEach(item=>{
        //     const element = document.getElementById(item);
        //     element?.classList.toggle("hidden-content")
        // })
        //
        //
        //
        // const eye_open = document.querySelector("#eye-open")
        // const eye_close = document.querySelector("#eye-close")
        //
        // if (!eye_close) return;
        // if(!eye_open) return;
        //
        // eye_open?.classList.toggle("hidden-content")
        // eye_close?.classList.toggle("hidden-content")
    });
}



export function registerTableSelection(): void {

    console.log("1. Registering table selection");

    const tableLable = document.querySelector(".league-table-box");

    console.log("2. Table element:", tableLable);

    if (!tableLable) return;

    tableLable.addEventListener("click", () => {
        console.log("HTML TABLE CLICKED");

        console.log("3. Table clicked");

        const id = store.getState().selectFixtureID;

        console.log("4. Stored fixture ID:", id);

        if (!id) return;

        const action: StoreAction = {
            type: "table-selector",
            fixtureId: id
        };

        console.log("5. Dispatching:", action);

        store.dispatch(action);
    });
}

export function registureLineupSelection(): void {

    const container = document.getElementById("#line-up-text")
    const homeTeam = document.getElementById("home-team-lineup")
    const awayTeam = document.getElementById("away-team-lineup")
    const formation = document.getElementById("line-up-formation");


    if (!container || !homeTeam || !awayTeam) return;

    container?.addEventListener("click", () => {
        console.log("User Click Line UP");

        const state = store.getState();
        const id = state.selectFixtureID;

        if (!id) return;



        const action: StoreAction = {
            type: "select-lineup",
            fixtureId: id
        }
        store.dispatch(action);


    })

    awayTeam?.addEventListener("click", () => {

        if(homeTeam.classList.contains("lineup-selector")) {
            homeTeam.classList.remove("lineup-selector");
            awayTeam.classList.toggle("lineup-selector");
        }
        const id = store.getState().selectFixtureID;

        if (!id) return;

        // @ts-ignore
        const action: StoreAction = {
            type: "lineup-selected-away",
            fixtureId: id
        }

        store.dispatch(action);


    })

    homeTeam?.addEventListener("click", () => {
        if(awayTeam.classList.contains("lineup-selector")){
            awayTeam?.classList.remove("lineup-selector")
            homeTeam?.classList.toggle("lineup-selector")
        } // else do nothing


        const id = store.getState().selectFixtureID;
        if (!id) return;

        // @ts-ignore
        const action: StoreAction = {
            type: "lineup-selected-home",
            fixtureId: id
        }

        store.dispatch(action);

    })


}


export function registerWidgetMatchChange(): void {
    const button = document.getElementById("widget-change-match")
    const widget_control_box = document.querySelector(".widget-control-container")
    button?.addEventListener("click", () => {
        const id = store.getState().selectFixtureID;
        if (!id) return;
        const action: StoreAction = {
            type: "open-match-selection",
        }

        widget_control_box?.classList.toggle("hidden-content");
        store.dispatch(action);


    })
}




export function toggleOverlayVisibility(): void {

    settingData.widgetItemList.forEach(item => {
        const element = document.getElementById(item);
        element?.classList.toggle("hidden-content");
    });

    const eye_open = document.querySelector("#eye-open");
    const eye_close = document.querySelector("#eye-close");

    eye_open?.classList.toggle("hidden-content");
    eye_close?.classList.toggle("hidden-content");
}
