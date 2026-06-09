// Promise States
// A Promise can be in one of three states:
// 1. Pending: The initial state, neither fulfilled nor rejected.
// 2. Fulfilled: The operation completed successfully, and the promise has a value.
// 3. Rejected: The operation failed, and the promise has a reason for the failure.

// Let's see how these states work in practice:

// Let's create Promises in different states
const pendingPromise = new Promise((resolve, reject) => {
    // This Promise stays pending because we never call resolve or reject
});

const fulfilledPromise = new Promise((resolve, reject) => {
    resolve('Success!');
});

const rejectedPromise = new Promise((resolve, reject) => {
    reject('Something went wrong');
});

console.log('Pending Promise:', pendingPromise);
console.log('Fulfilled Promise:', fulfilledPromise);
console.log('Rejected Promise:', rejectedPromise);

// Creating and Using Promises
// We can create a Promise that simulates an asynchronous operation, like fetching data from a server. Let's see how we can use the states of Promises in a practical example:

function getUser(id) {
    return new Promise((resolve, reject) => {
        // Simulating database lookup
        console.log(`Looking up user ${id} in database...`);

        setTimeout(() => {
            // Simulate random success/failure
            if (Math.random() > 0.1) {  // 90% success rate
                const user = {
                    id: id,
                    name: 'John Doe',
                    email: 'john@example.com'
                };
                resolve(user);
            } else {
                reject(new Error('Failed to fetch user'));
            }
        }, 1500);
    });
}

// Using the Promise
getUser(1)
    .then(user => {
        console.log('Got user:', user);
    })
    .catch(error => {
        console.log('Error:', error.message);
    })
    .finally(() => {
        console.log('Operation completed (success or failure)');
    });
