// The traditional for loop is one of the most versatile ways to iterate over an array. It gives you complete control over the iteration process.

let fruits = ['apple', 'banana', 'orange', 'grape'];

// Basic forward iteration
for (let i = 0; i < fruits.length; i++) {
    console.log(`Fruit ${i + 1}: ${fruits[i]}`);
}

// Backward iteration
for (let i = fruits.length - 1; i >= 0; i--) {
    console.log(`Fruit ${i + 1}: ${fruits[i]}`);
}

// Skipping elements (every second element)
for (let i = 0; i < fruits.length; i += 2) {
    console.log(`Fruit ${i + 1}: ${fruits[i]}`);
}

// Performance Considerations
let largeArray = new Array(1000000).fill(1);

// Caching the length can improve performance in very large arrays
let len = largeArray.length;
for (let i = 0; i < len; i++) {
    // Operation
}

// Versus recalculating length each time
for (let i = 0; i < largeArray.length; i++) {
    // Operation
}
