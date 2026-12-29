/**
 * main.ts — THE ENTRY POINT (wires everything together)
 *
 * What this file does:
 *  - It's the one file the bundler starts from. esbuild follows its imports
 *    and builds the single JS file your HTML loads.
 *  - Order matters:
 *      1. Import renderers first, so the subscribers are listening
 *         and the UI draws its initial state.
 *      2. Then start the API connection, so data begins flowing in.
 *
 * This file contains no logic of its own. It only starts things.
 */

import { fitToScreen } from './fit';
fitToScreen(document.getElementById('app')!);

// import './shared/renderers';            // 1. subscribers are registered
// import { connectToMatch } from './shared/api';
//
// connectToMatch('12345');         // 2. data starts flowing in


// run this in treminal

// npx esbuild src/main.ts --bundle --outfile=dist/football-stream.js
