// Renaming Imports
// Sometimes names clash, so we can rename them:

// math.js
export const add = (a, b) => a + b;
export const subtract = (a, b) => a - b;

// main.js
import { add as sum, subtract as minus } from './math.js';

console.log(sum(5, 3));     // 8
console.log(minus(5, 3));   // 2


// Importing Everything
// If a module exports many things, you can import them all at once:

// mathUtils.js
export const add = (a, b) => a + b;
export const subtract = (a, b) => a - b;
export const multiply = (a, b) => a * b;
export const divide = (a, b) => a / b;

// main.js
import * as mathUtils from './mathUtils.js';

console.log(mathUtils.add(5, 3));      // 8
console.log(mathUtils.multiply(4, 2)); // 8