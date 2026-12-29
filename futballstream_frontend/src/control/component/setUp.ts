import {toggleOverlayVisibility} from "./user-interactions.ts";

export function openMatchSelection(): void {

    const setup = document.querySelector<HTMLDialogElement>("#setup");
    const stepOne = document.getElementById("set-up-step-one");
    const stepTwo = document.getElementById("set-up-step-two");


    if (!setup || !stepOne || !stepTwo) return;

    stepOne.classList.add("hidden-content");
    stepTwo.classList.remove("hidden-content");

    if (!setup.open) {
        setup.showModal();
    }

    toggleOverlayVisibility()
}
