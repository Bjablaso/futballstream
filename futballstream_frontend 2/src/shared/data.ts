import InternalData from "../data/leagues.json";
import {FutballStore, League, Match, StoreAction} from "./types.ts";
import {store} from "../store/store.ts";

interface InternalLeague {
    id: string;
    internalId: string;
    code: string;
    name: string;
    country: string;
    type: "domestic" | "continental";
    color: string;
}

export function findMatchFixture(
    action: StoreAction,
    state: FutballStore
): Match | undefined {

    if (
        action.type !== "select-match" &&
        action.type !== "table-selector" &&
        action.type !== "select-lineup" &&
        action.type !== "lineup-selected-home" &&
        action.type !== "lineup-selected-away"
    ) return;

    return state.leagues
        .flatMap(item => item.todayMatches)
        .find(m => m.fixtureId === action.fixtureId);
}


export function findLeagueFromFixture(
    action: StoreAction,
    state: FutballStore
): League | undefined {

    if (
        action.type !== "select-match" &&
        action.type !== "table-selector"
    ) return;

    return state.leagues.find(item =>
        item.todayMatches.some(
            m => m.fixtureId === action.fixtureId
        )
    );
}

export const data: InternalLeague[] = InternalData.leagues as InternalLeague[];


