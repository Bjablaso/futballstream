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



export const data: InternalLeague[] = InternalData.leagues as InternalLeague[];


