// Promise Methods
// Promises come with several useful static methods:

// Promise.all
// Takes an array of Promises and returns a new Promise that resolves when all of the input Promises resolve, or rejects if any of them reject.
const promise1 = Promise.resolve(3);
const promise2 = new Promise(resolve => setTimeout(() => resolve(42), 1000));
const promise3 = Promise.resolve('foo');

Promise.all([promise1, promise2, promise3])
    .then(values => {
        console.log('All promises completed:', values);
        // values is [3, 42, 'foo']
    });


// Promise.race()
// Resolves or rejects as soon as one Promise resolves or rejects:
const promise1 = new Promise(resolve => setTimeout(() => resolve('Quick'), 1000));
const promise2 = new Promise(resolve => setTimeout(() => resolve('Slow'), 2000));

Promise.race([promise1, promise2])
    .then(result => {
        console.log('Fastest promise was:', result);  // Outputs: 'Quick'
    });


// Promise.allSettled()
// Waits for all Promises to complete, regardless of success or failure:

const promises = [
    Promise.resolve(1),
    Promise.reject('error'),
    new Promise(resolve => setTimeout(() => resolve(3), 1000))
];

Promise.allSettled(promises)
    .then(results => {
        console.log('All promises settled:', results);
        // Shows status and value/reason for each Promise
    });

    