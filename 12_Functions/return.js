// Functions in JavaScript can return a value using the return statement. This allows a function to compute a value and pass it back to the code that called the function.

// Here's a simple example:
function add(a, b) {
    return a + b;
}

let result = add(3, 5);
console.log(result); // Outputs: 8

// The return statement immediately stops the execution of a function and returns control to the calling code. Any code after the return statement in a function will not be executed:
function gradeScore(score) {
    if (score >= 90) {
        return "A";
    }
    if (score >= 80) {
        return "B";
    }
    return "C";
}

console.log(gradeScore(95)); // Outputs: A
console.log(gradeScore(85)); // Outputs: B
console.log(gradeScore(75)); // Outputs: C