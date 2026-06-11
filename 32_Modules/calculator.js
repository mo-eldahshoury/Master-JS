// Default Exports
// When a module has a main thing it exports, we use default export:

export default class Calculator {
    add(a, b) {
        return a + b;
    }

    subtract(a, b) {
        return a - b;
    }
}

// You can also have regular exports alongside default
export const VERSION = '1.0';

// main.js
import Calculator, { VERSION } from './calculator.js';

const calc = new Calculator();
console.log(calc.add(5, 3));  // 8
console.log(VERSION);         // '1.0'
