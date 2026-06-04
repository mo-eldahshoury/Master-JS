// Using Number() function
console.log(Number("123"));   // 123
console.log(Number(""));      // 0
console.log(Number("  "));    // 0
console.log(Number(true));    // 1
console.log(Number(false));   // 0
console.log(Number(null));    // 0
console.log(Number(undefined));// NaN
console.log(Number("hello")); // NaN

// Using parseInt() and parseFloat()
console.log(parseInt("123"));     // 123
console.log(parseFloat("3.14"));  // 3.14

// Unary plus operator
console.log(+"123");  // 123
console.log(+true);   // 1

// Number Conversion Rules:
// undefined becomes NaN.
// null becomes 0.
// true becomes 1, false becomes 0.
// Strings:
// Empty strings or strings with only whitespace become 0.
// Strings that represent valid numbers are converted to that number.
// Strings that don't represent valid numbers become NaN.