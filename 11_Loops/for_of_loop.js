let name = "JavaScript";

for (let char of name) {
    console.log("Character: " + char);
}

// In this example, we have a string "JavaScript". The for...of loop iterates over each character in the string and prints it to the console. The output will be:
// Character: J
// Character: a

// This loop automatically iterates over each character in the string, assigning it to char in each iteration.
// The for...of loop is a convenient way to iterate over iterable objects like strings, arrays, and more. It provides a clean syntax for accessing each element without needing to manage an index variable.