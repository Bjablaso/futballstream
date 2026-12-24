import type { FutballStore } from "../shared/types";

// @ts-ignore
/**
 * Defines the initial application state before
 * receiving football information from the backend.
 */

export const initialState: FutballStore = {

    leagues: [],

    selectedLeagueId: null,
    selectedMatchId: null,

    alert: null,

    // delayed: false,
    loading: false,
    error: null
};
