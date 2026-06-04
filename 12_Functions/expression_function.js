let greet = function(name) {
    console.log("Hello, " + name);
};

greet("Alice"); // Outputs: Hello, Alice

// In a function expression, we assign an anonymous function to a variable. We can then use this variable to call the function.
// Function expressions can also be used to create immediately invoked function expressions (IIFE), which are functions that are executed immediately after they are defined:
(function() {
    console.log("This is an IIFE!");
})(); // Outputs: This is an IIFE!
