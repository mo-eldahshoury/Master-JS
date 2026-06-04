for (let i = 0; i < 5; i++) {
    console.log("Iteration number: " + i);
}

// Let's break down how the for loop works:

// Initialization: let i = 0
// This part is executed once before the loop starts.
// It typically initializes a counter variable (in this case, i).
// Condition: i < 5
// This is checked before each iteration of the loop.
// If it's true, the loop body executes. If false, the loop ends.
// Loop body: console.log("Iteration number: " + i);
// This is the code that runs during each iteration.
// Increment/Decrement: i++
// This is executed at the end of each iteration.
// It usually modifies the counter variable.
// The sequence of execution is:

// Initialize i to 0.
// Check if i < 5. If true, continue; if false, exit the loop.
// Execute the loop body.
// Increment i.
// Go back to step 2.
// This process repeats until the condition becomes false.