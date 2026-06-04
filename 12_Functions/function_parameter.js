// Parameters allow us to pass information to functions.
function greet(name, time) {
    console.log("Good " + time + ", " + name + "!");
}

greet("Alice", "morning"); // Good morning, Alice!
greet("Bob", "evening");   // Good evening, Bob!

// In this function, name and time are parameters. When we call the function, we provide actual values for these parameters, which are called arguments.

// It's important to understand the difference:
// Parameters are variables listed in the function declaration.
// Arguments are the actual values passed to the function when it's called.
// When a function is called, the argument values are copied to the corresponding parameters. The function then works with these local copies. This means that any changes made to the parameters inside the function don't affect the original values outside the function.

// We can also set default values for parameters 
function greetWithDefault(name = "Guest") {
    console.log("Welcome, " + name + "!");
}

greetWithDefault();        // Welcome, Guest!
greetWithDefault("David"); // Welcome, David!

// Remember, JavaScript is flexible with parameters.