/**
 * Scales the 1920 x 1080 design to fill whatever size OBS or Streamlabs
 * gives the browser source, keeping it centered with the right shape.
 */
// src/fit.js
// Scales the 1920 x 1080 design to fill whatever size OBS or Streamlabs
// gives the browser source, keeping it centered with the right shape.

const DESIGN_W = 1920;
const DESIGN_H = 1080;

function fitToScreen() {
    const app = document.getElementById('app');
    if (!app) return;

    const scale = Math.min(window.innerWidth / DESIGN_W, window.innerHeight / DESIGN_H);
    const x = (window.innerWidth - DESIGN_W * scale) / 2;
    const y = (window.innerHeight - DESIGN_H * scale) / 2;

    app.style.transform = `translate(${x}px, ${y}px) scale(${scale})`;
}

fitToScreen();                                  // fit once on load
window.addEventListener('resize', fitToScreen); // re-fit if the source is resized
