// What is a Callback Function?
// You've actually been using callback functions already! Remember our array methods? Let's recall a familiar example:
const numbers = [1, 2, 3, 4, 5];

numbers.forEach(function (number) {
    console.log(number);
});

// Or with arrow function
numbers.map(number => number * 2);

// These functions we pass into forEach and map are callback functions - functions that we pass to another function to be executed later. Let's break this down:

// Regular function that does something
function greet(name) {
    console.log(`Hello, ${name}!`);
}

// Function that takes another function as an argument
function executeGreeting(callbackFn) {
    callbackFn('John');
}

// Pass greet as a callback
executeGreeting(greet);  // Outputs: Hello, John!
// In this example, greet is a callback function that gets passed to executeGreeting. When executeGreeting is called, it executes the callback function with the argument 'John'.

// In this simple example:
// greet is our callback function
// executeGreeting is a function that accepts a callback
// The callback is executed inside executeGreeting

// Moving to Asynchronous Callbacks
// Now let's see how callbacks work with asynchronous operations. We'll start with setTimeout:

console.log('Starting...');

setTimeout(function () {
    console.log('2 seconds have passed!');
}, 2000);

console.log('Finishing...');

// Outputs:
// Starting...
// Finishing...
// (2 seconds later) 2 seconds have passed!

// What's happening here?

// The code starts executing
// We set up a timer with a callback function
// JavaScript continues executing other code
// When the timer finishes, it executes our callback

// Let's make this more practical with multiple steps:

function makeBreakfast() {
    console.log('Starting breakfast preparation...');

    setTimeout(() => {
        console.log('1. Toasting bread...');

        setTimeout(() => {
            console.log('2. Bread is toasted! Adding butter...');

            setTimeout(() => {
                console.log('3. Butter added! Making eggs...');

                setTimeout(() => {
                    console.log('4. Eggs are ready! Breakfast is served!');
                }, 2000);  // Cooking eggs
            }, 1000);  // Adding butter
        }, 2000);  // Toasting
    }, 1000);  // Initial preparation
}

makeBreakfast();

// Run this code and you'll see each step happen in sequence, but notice how the code is starting to nest deeply. This is a preview of what we call "callback hell" - we'll talk about that soon.

// Example: Loading User Data the Ancient Way
// Let's simulate loading user data from a server:

function getUser(id, callback) {
    console.log(`Fetching user ${id} from database...`);

    // Simulate database delay
    setTimeout(() => {
        // Simulate a user object
        const user = {
            id: id,
            name: 'John Doe',
            email: 'john@example.com'
        };

        // Pass user data to callback
        callback(user);
    }, 1500);
}

function getUserPosts(userId, callback) {
    console.log(`Fetching posts for user ${userId}...`);

    setTimeout(() => {
        // Simulate posts
        const posts = [
            { id: 1, title: 'Post 1' },
            { id: 2, title: 'Post 2' }
        ];

        callback(posts);
    }, 1500);
}

// Using our functions
getUser(1, function (user) {
    console.log('Got user:', user);

    // Now get their posts
    getUserPosts(user.id, function (posts) {
        console.log('Got posts:', posts);

        // What if we needed more data?
        // We'd have to nest another callback...
    });
});

// Error Handling with Callbacks
// In real-world scenarios, things can go wrong. Here's how we typically handle errors with callbacks:

function getUser(id, successCallback, errorCallback) {
    console.log(`Fetching user ${id}...`);

    setTimeout(() => {
        // Simulate random error
        if (Math.random() > 0.5) {
            // Success case
            const user = { id: id, name: 'John' };
            successCallback(user);
        } else {
            // Error case
            errorCallback(new Error('Failed to fetch user'));
        }
    }, 1000);
}

// Using the function with error handling
getUser(1,
    // Success callback
    (user) => {
        console.log('Success:', user);
    },
    // Error callback
    (error) => {
        console.log('Error:', error.message);
    }
);

// Callback Hell

getUser(1, (user) => {
    getUserPosts(user.id, (posts) => {
        getPostComments(posts[0].id, (comments) => {
            getCommentAuthor(comments[0].id, (author) => {
                console.log('Finally got the author!', author);
                // But what if we need more data?
                // Keep nesting more callbacks?
            }, (error) => {
                console.log('Error getting author:', error);
            });
        }, (error) => {
            console.log('Error getting comments:', error);
        });
    }, (error) => {
        console.log('Error getting posts:', error);
    });
}, (error) => {
    console.log('Error getting user:', error);
});

// Best Practices with Callbacks
// Even though we'll learn better ways to handle asynchronous operations, callbacks are still important to understand. Here are some best practices:

// Instead of
button.addEventListener('click', function () {
    // 50 lines of code here...
});

// Better
function handleClick() {
    // Handle click logic
}
button.addEventListener('click', handleClick);

// Use meaningful names:

// Not clear
getData(function (d) { });

// Better
getData(function handleUserData(userData) { });


// Handle errors appropriately:

function processData(data, successCb, errorCb) {
    if (!data) {
        errorCb(new Error('No data provided'));
        return;
    }
    successCb(data);
}
