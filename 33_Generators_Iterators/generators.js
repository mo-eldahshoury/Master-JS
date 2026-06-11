// Understanding Iterators
// You've already been using iterators without knowing it! When you use a for...of loop, you're using an iterator:

// These are all iterable
const array = [1, 2, 3];
const string = "hello";
const set = new Set([1, 2, 3]);
const map = new Map([['a', 1], ['b', 2]]);

// They all work with for...of
for (const item of array) console.log(item);
for (const char of string) console.log(char);
for (const item of set) console.log(item);
for (const [key, value] of map) console.log(key, value);



// What are Generators?
// Generators are functions that can pause and resume their execution. Think of them as functions that can return multiple values over time, not all at once.

// Here's a simple generator:

function* numberGenerator() {
    yield 1;
    yield 2;
    yield 3;
}

const gen = numberGenerator();
console.log(gen.next().value); // 1
console.log(gen.next().value); // 2
console.log(gen.next().value); // 3
console.log(gen.next().value); // undefined

// Or use it in a for...of loop
for (const num of numberGenerator()) {
    console.log(num); // 1, 2, 3
}



// Practical Use Cases
// 1. Creating ID Generators
function* createIds() {
    let id = 1;
    while (true) {
        yield `user_${id}`;
        id++;
    }
}

const userIds = createIds();
console.log(userIds.next().value); // "user_1"
console.log(userIds.next().value); // "user_2"
console.log(userIds.next().value); // "user_3"

// 2. Pagination Helper
function* paginate(array, pageSize) {
    for (let i = 0; i < array.length; i += pageSize) {
        yield array.slice(i, i + pageSize);
    }
}

const items = ['a', 'b', 'c', 'd', 'e', 'f', 'g'];
const pages = paginate(items, 3);

console.log(pages.next().value); // ['a', 'b', 'c']
console.log(pages.next().value); // ['d', 'e', 'f']
console.log(pages.next().value); // ['g']

// 3. Creating Range Function
function* range(start, end, step = 1) {
    let current = start;
    while (current <= end) {
        yield current;
        current += step;
    }
}

// Use it like Python's range
for (const num of range(0, 10, 2)) {
    console.log(num); // 0, 2, 4, 6, 8, 10
}



// Working with Generator Objects
// Generators have some interesting features:

function* demo() {
    console.log('Start');
    const a = yield 1;
    console.log('Got:', a);
    const b = yield 2;
    console.log('Got:', b);
}

const gen = demo();
console.log(gen.next().value);      // Prints "Start", returns 1
console.log(gen.next('hello').value); // Prints "Got: hello", returns 2
console.log(gen.next('world').value); // Prints "Got: world", returns undefined



// Best Practices
// Use Generators for Sequences
// Good: Clear sequence generation
function* fibonacci() {
        let prev = 0, curr = 1;
        while (true) {
            yield curr;
            [prev, curr] = [curr, prev + curr];
        }
    }

// Avoid: Complex state management
let prev = 0, curr = 1;
function getNextFib() {
    const temp = curr;
    curr = prev + curr;
    prev = temp;
    return curr;
}

// Consider Memory Usage
// Good: Generate values on demand
function* largeRange(max) {
    for (let i = 0; i < max; i++) {
        yield i;
    }
}

// Bad: Store all values in memory
function getLargeRange(max) {
    const numbers = [];
    for (let i = 0; i < max; i++) {
        numbers.push(i);
    }
    return numbers;
}


