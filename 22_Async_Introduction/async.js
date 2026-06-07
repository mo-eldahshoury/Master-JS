// Understanding Synchronous vs Asynchronous Code

// Let's start with a real-world analogy:

// Imagine you're at a coffee shop. In a synchronous (one thing at a time) scenario:

// You order coffee
// The barista makes your coffee
// You wait, doing nothing else
// You get your coffee
// Only then can the next person order
// But in an asynchronous scenario (how coffee shops actually work):

// You order coffee
// You get a receipt with an order number
// You can sit down, check your phone, chat with friends
// When your coffee is ready, they call your number
// Meanwhile, other people have been ordering too
// Let's see this difference in code.

// Synchronous operations happen in sequence
console.log('Starting...');
console.log('Doing something...');
console.log('Finishing...');

// Outputs in order:
// Starting...
// Doing something...
// Finishing...

// But what if one of these operations takes time? Let's simulate this using setTimeout:

console.log('Starting...');

// setTimeout simulates an operation that takes time
setTimeout(() => {
    console.log('Doing something...');
}, 2000);  // Wait for 2 seconds

console.log('Finishing...');

// Outputs:
// Starting...
// Finishing...
// (2 seconds later) Doing something...

// This is asynchronous programming - the code doesn't stop and wait for setTimeout to finish. It continues executing the next lines while setTimeout does its work in the background.

// Why Do We Need Asynchronous Programming?
// In JavaScript, we need asynchronous programming for operations that might take time, such as:
// Fetching data from a server
// Reading files
// Making database queries
// Complex calculations
// Timers and intervals

// Here's a practical example of why synchronous code can be problematic: 
// Imagine this is synchronous
function getDataFromServer() {
    // This would freeze your entire program!
    // Wait for 5 seconds...
    const startTime = Date.now();
    while (Date.now() - startTime < 5000) { }
    return "Data from server";
}

console.log('Starting to get data...');
const data = getDataFromServer();  // Program freezes here!
console.log('Got data:', data);
console.log('This message is delayed!');

// Run this code and you'll notice your whole program freezes for 5 seconds. Nothing else can happen - no button clicks, no animations, nothing!
// Here's the asynchronous version:    
console.log('Starting to get data...');

// Simulating server request with setTimeout
setTimeout(() => {
    console.log('Got data: Data from server');
}, 5000);

console.log('This message appears immediately!');

// In this version:
// The program doesn't freeze
// Other code can run while waiting
// The user interface stays responsive

// Common Asynchronous Operations
// Timers
setTimeout(() => {
    console.log('Timer finished!');
}, 1000);

// User Events (we saw these in the Events module)
button.addEventListener('click', () => {
    console.log('Button clicked!');
});

// Getting data from a server (we'll cover this in detail later)
fetch('<https://api.example.com/data>')
    .then(response => response.json())
    .then(data => console.log(data));

// Reading files (in Node.js)
fs.readFile('file.txt', (error, data) => {
    if (error) console.error(error);
    console.log(data);
});

// In summary, asynchronous programming allows us to perform tasks without blocking the main thread of execution. This is crucial for creating responsive applications that can handle multiple tasks at once without freezing or becoming unresponsive.

// The JavaScript Event Loop

//To understand asynchronous programming, it helps to know how JavaScript handles it. JavaScript is single-threaded, meaning it can only do one thing at a time. So how does it handle asynchronous operations? 
console.log('1'); // Synchronous

setTimeout(() => {
    console.log('2'); // Asynchronous
}, 0);

console.log('3'); // Synchronous

// Outputs:
// 1
// 3
// 2

// Even though we set the timeout to 0 milliseconds, '2' is still printed last! This is because:

// JavaScript puts asynchronous operations in a separate queue
// It finishes all current synchronous code first
// Only then does it check the queue for completed asynchronous operations
// This is known as the "Event Loop". Think of it like a restaurant:

// The main JavaScript thread is like a single chef
// Asynchronous operations are like orders that take time to prepare
// The Event Loop is like the manager checking if any orders are ready to serve
