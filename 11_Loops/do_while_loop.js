// The do...while loop is similar to the while loop, but it executes the code block at least once before checking the condition.

let count = 0;

do {
    console.log("Count is: " + count);
    count++;
} while (count < 5);

// Here's the sequence:

// The loop body executes.
// The condition count < 5 is checked.
// If true, go back to step 1. If false, end the loop.
// This loop is useful when you want to execute the code block at least once, regardless of the condition.