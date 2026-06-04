// Using Boolean() function
console.log(Boolean(1));       // true
console.log(Boolean(0));       // false
console.log(Boolean("hello")); // true
console.log(Boolean(""));      // false
console.log(Boolean(null));    // false
console.log(Boolean(undefined));// false


// Boolean Conversion Rules:

// Falsy values (convert to false):
// 0, null, undefined, NaN, "" (empty string), false
// All other values are truthy (convert to true), including:
// Any non-zero number
// Any non-empty string
// The boolean true