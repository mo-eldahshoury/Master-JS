// The ternary operator is a shorthand way of writing an if...else statement. Its syntax is:

// condition ? expressionIfTrue : expressionIfFalse

let age = 20;
let canVote = age >= 18 ? "Yes" : "No";
console.log("Can vote:", canVote) // Output: Can vote: Yes

// In this example, the condition is age >= 18. If the condition is true, canVote will be assigned "Yes". If the condition is false, canVote will be assigned "No".

let age = 20;
let canVote;
if (age >= 18) {
    canVote = "Yes";
} else {
    canVote = "No";
}
console.log("Can vote:", canVote);

// The ternary operator is a more concise way to achieve the same result as the if...else statement. It can be especially useful for simple conditions and assignments, but for more complex logic, using if...else may improve readability.

// Multiple Ternary Operators
let age = 15;
let category = age < 13 ? "Child" : age < 18 ? "Teenager" : "Adult";
console.log("Age category:", category);

// This is equivalent to:

let age = 15;
let category;
if (age < 13) {
    category = "Child";
} else if (age < 18) {
    category = "Teenager";
} else {
    category = "Adult";
}
console.log("Age category:", category);

// While multiple ternary operators can make your code more concise, they can also make it less readable. Use them judiciously and consider readability over brevity.