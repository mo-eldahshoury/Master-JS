// JavaScript is a loosely typed language, which means it allows implicit type coercion when operations involve mismatched types. This can sometimes lead to... interesting results.

// For example, when you use the + operator with a string and a number, JavaScript will convert the number to a string and concatenate them:
console.log("The answer is: " + 42); // Outputs: The answer is: 42
// However, if you use the - operator, JavaScript will try to convert the string to a number:
console.log("42" - 10); 
// Outputs: 32
// But if the string cannot be converted to a number, it will result in NaN (Not a Number):
console.log("hello" - 10); // Outputs: NaN
// The == operator also performs type coercion when comparing values:
console.log(0 == false); // Outputs: true

// However, the === operator does not perform type coercion and checks for both value and type:
console.log(0 === false); // Outputs: false 


console.log(5 + "5"); // Outputs: 55 (string)
console.log("5" - 3); // Outputs: 2 (number)
console.log("5" * "3"); // Outputs: 15 (number)
console.log(true + 1); // Outputs: 2 (number)


// Remember, in JavaScript, type coercion is like a box of chocolates - you never know what you're gonna get! (Unless you use strict equality ===, but we'll get to that later.)
// While convenient, implicit coercion can lead to unexpected results, so it's important to be aware of how JavaScript handles different types in operations. To avoid confusion, it's often recommended to use strict equality (===) and explicit type conversion when necessary.