// The push() method adds elements to the end of an array, while pop() removes the last element.

let fruits = ['apple', 'banana'];

// push() adds elements to the end
let newLength = fruits.push('orange');
console.log(fruits);     // ['apple', 'banana', 'orange']
console.log(newLength);  // 3 (push returns the new array length)

// You can push multiple elements at once
fruits.push('grape', 'kiwi');
console.log(fruits);     // ['apple', 'banana', 'orange', 'grape', 'kiwi']

// pop() removes and returns the last element
let lastFruit = fruits.pop();
console.log(lastFruit);  // 'kiwi'
console.log(fruits);     // ['apple', 'banana', 'orange', 'grape']

// Important notes about push() and pop():

// push() returns the new length of the array
// pop() returns the removed element
// Both methods modify the original array (they are destructive)
// pop() on an empty array returns undefined.

let numbers = [2, 3, 4];

// unshift() adds elements to the beginning
let newLength = numbers.unshift(1);
console.log(numbers);    // [1, 2, 3, 4]
console.log(newLength);  // 4 (unshift returns the new array length)

// You can unshift multiple elements at once
numbers.unshift(-1, 0);
console.log(numbers);    // [-1, 0, 1, 2, 3, 4]

// shift() removes and returns the first element
let firstNumber = numbers.shift();
console.log(firstNumber); // -1
console.log(numbers);     // [0, 1, 2, 3, 4]
// Important notes about unshift() and shift():

// unshift() returns the new length of the array
// shift() returns the removed element
// Both methods modify the original array (they are destructive)
// shift() on an empty array returns undefined.


// Implementing a Queue (First-In-First-Out)

let queue = [];

// Adding items to the queue
queue.push(1);
queue.push(2);
queue.push(3);
console.log(queue); // [1, 2, 3]

// Removing items from the queue
let firstItem = queue.shift();
console.log(firstItem); // 1
console.log(queue);     // [2, 3]
