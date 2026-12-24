import {emptyTeam, FutballStore} from "./types";

export type Listener<T> = (state: T) => void;

export class Store<T extends object> {
    private state: T;
    private listeners = new Set<Listener<T>>();

    constructor(initialState: T) {
        this.state = initialState;
    }

    getState(): T {
        return { ...this.state };
    }

    setState(partial: Partial<T>) {
        this.state = { ...this.state, ...partial };
        this.listeners.forEach(l => l(this.getState()));
    }

    subscribe(listener: Listener<T>) {
        this.listeners.add(listener);
        listener(this.getState()); // render once right away with the current state
        return () => this.listeners.delete(listener);
    }
}



export const futballStore = new Store<FutballStore>({
    scoreBoard: {
        homeTeam: emptyTeam(),
        awayTeam: emptyTeam(),
    },
    resultColor: '#4A525D',
    gameResult: 'D',
    table: [],
});
