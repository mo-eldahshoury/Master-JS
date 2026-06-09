// A Promise is a JavaScript object that represents the eventual completion (or failure) of an asynchronous operation. Think of it as a "promise" to return a value at some point in the future.
// Let's see how it looks with Promises:
function toastBread() {
    return new Promise((resolve, reject) => {
        console.log('Starting to toast bread...');

        setTimeout(() => {
            // Simulate success case
            resolve('Toasted bread');

            // Could simulate failure with:
            reject('Toaster is broken!');
        }, 2000);
    });
}

// Using the Promise
toastBread()
    .then(result => console.log(result))
    .catch(error => console.log('Error:', error));

console.log('Doing other things while bread is toasting...');

// Starting to toast bread...
// Doing other things while bread is toasting...
// (after 2 seconds) Toasted bread


// Why setTimeout in Our Examples?
// In real-world applications, we typically use Promises with operations that take time to complete, like:
// Fetching data from a server
// Reading files
// Making database queries
// Since we can't actually connect to a server or database in these examples, we use setTimeout to simulate these time-consuming operations. The setTimeout function helps us mimic the delay that would occur when, for example, waiting for a database to return our data or a server to respond to our request.

// When you see setTimeout in our examples, think of it as a placeholder for any real-world operation that takes time to complete. The principles are exactly the same - whether we're waiting 2 seconds for our setTimeout or waiting for a response from a real server.