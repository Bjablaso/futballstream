import type {
    FutballStore,
    StoreAction,
    SubscriptionType,
    Listener, stateType
} from "../shared/types";

import { footballReducer } from "../shared/futballReducer";
import { initialState } from "../shared/initialState";
import {
    selectNotificationStrategy
} from "../shared/notificationStrategies";
import {data} from "../shared/data.ts";


/**
 * ============================================================
 * STORE
 * ============================================================
 *
 * Design Patterns:
 *
 * - Observer Pattern
 * - Function-Based Strategy Pattern
 * - Reducer Pattern
 *
 * The Store maintains centralized application information
 * and manages communication between state updates and
 * registered observers.
 *
 * Each component registers a callback function under a
 * specific subscription group.
 *
 * Incoming actions are passed to the reducer to determine
 * the next application state.
 *
 * Once the state has been updated, the notification process
 * selects the appropriate strategy and executes the relevant
 * subscriber callbacks.
 *
 *
 * SUBSCRIBER COLLECTION
 *
 * A Map associates each subscription group with a Set
 * containing its registered callback functions.
 *
 * Map<SubscriptionType, Set<Listener>>
 *
 * This allows the Store to retrieve specific subscriber
 * groups without iterating through every registered listener.
 *
 *
 * ADVANCED FEATURE IMPLEMENTATION
 *
 * Selective Notifications:
 *
 * - Identify the action responsible for the state update.
 * - Select the corresponding notification strategy.
 * - Execute the strategy.
 * - Retrieve the affected subscription groups.
 * - Notify only the relevant subscribers.
 *
 * Incremental DOM Updates:
 *
 * - Individual components retain their own DOM references.
 * - Observers determine which component information changed.
 * - Existing DOM elements are updated whenever possible.
 *
 * Subscription Management:
 *
 * - Prevent duplicate callback registrations.
 * - Support independent component subscriptions.
 * - Allow components to unsubscribe.
 * - Remove unused subscriber references.
 *
 * State Management:
 *
 * - Maintain a single source of football information.
 * - Prevent unnecessary state notifications.
 * - Preserve unaffected state references.
 */

export class Store {

    // Current application state.
    private state: FutballStore;

    // Collection of registered subscriber groups.
    private listeners: Map<SubscriptionType, Set<Listener<any>>>
        = new Map();


    /**
     * Initialize the application store.
     */
    constructor(initialState: FutballStore) {

        this.state = initialState;
    }


    /** for( let [key, value] of this.listeners ) {
     for(let strategy of strategySubType) {
     if(typeof key === strategy) {

     }
     }
     }
     * Retrieve the current application state.
     */
    getState(): Readonly<FutballStore> {

        return this.state;
    }


    /**
     * Register an observer under a subscription group.
     */
    subscribe<T extends stateType>(
        type: SubscriptionType,
        listener: Listener<T>
    ): () => void {


       if(!this.listeners.has(type)) {
           this.listeners.set(type, new Set<Listener<T>>());
       }

       const subscriptionGroup = this.listeners.get(type);
       subscriptionGroup?.add(listener);
        return () => {};
    }


    /**
     * Remove a registered observer.
     */
    unsubscribe<T extends stateType>(
        type: SubscriptionType,
        listener: Listener<T>
    ): void {

        // Retrieve the corresponding subscription group.
        const subscriptionGroup = this.listeners.get(type);

        subscriptionGroup?.delete(listener);

        if(subscriptionGroup?.size === 0) {
            this.listeners.delete(type);
        }

    }


    /**
     * Receive and process incoming actions.
     */
    dispatch(action: StoreAction): void {

        // Retrieve the resulting state.
        // Pass the current state and action to the reducer.
        const newState: FutballStore = footballReducer( this.state, action );

        if(!newState) return;


        if(this.state !== newState) {
            this.state = newState;
        }
        this.notify(action);

    }


    /**
     * Notify relevant subscriber groups.
     */
    private notify(action: StoreAction): void {

        // Select the appropriate notification strategy.
        // Execute the strategy using the action and current state.
        const strategy = selectNotificationStrategy(action)
        strategy(action, this.state)

        // Retrieve the affected subscription groups.
        const notificationStrategy = selectNotificationStrategy(action)
        const strategySubType = notificationStrategy(action, this.state)

        for (let types of strategySubType) {
            this.listeners.get(types)?.forEach((item)=>{
                item(this.state, action)
            })
        }
    }

}


// Shared application store instance.
export const store = new Store(initialState);
