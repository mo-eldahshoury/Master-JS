// Infinite loops occur when the loop condition always evaluates to true, causing the loop to run indefinitely. This can crash your program or browser. Here's an example:

// WARNING: This is an infinite loop. Do not run this code!
for (let i = 0; i < 5; i--) {
    console.log(i);
}

// In this case, i keeps decreasing and will always be less than 5, so the loop never ends.

// Another example

// WARNING: This is an infinite loop. Do not run this code!
let x = 0;
while (x < 5) {
    console.log(x);
    // x is never incremented, so condition is always true
}

// Always ensure that your loop has a way to terminate. For for loops, make sure your counter is moving towards the termination condition. For while and do...while loops, ensure that something inside the loop body can make the condition false.

// You can control the flow of loops using break and continue statements:

// Using break
for (let i = 0; i < 10; i++) {
    if (i === 5) break;
    console.log(i);
}

// Using continue
for (let i = 0; i < 5; i++) {
    if (i === 2) continue;
    console.log(i);
}

// break exits the loop entirely, while continue skips the rest of the current iteration and moves to the next one.