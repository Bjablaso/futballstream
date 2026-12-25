
import {selectNotificationStrategy} from "../../shared/notificationStrategies.ts";
import {StoreAction} from "../../shared/types.ts";
import {data} from "../../shared/data.ts";
import {store} from "../../store/store.ts";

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

    if (!container) return;

    container.addEventListener("click", (event) => {

        if (!(event.target instanceof Element)) return;

        // Retrieve the individual match row.
        const element = event.target.closest(".match-row");

        if (!element) return;

        // Retrieve the fixture ID.
        const id = element.id;

        console.log("match id is:", id);
    });
}
