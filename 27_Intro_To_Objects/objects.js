// Objects in JavaScript: A Quick Recap
// Objects are a fundamental data structure in JavaScript that allow us to store and organize data in a structured way. They consist of key-value pairs, where each key is a string (or symbol) and the value can be any data type, including other objects.

// Creating an Object

// A simple object as we've seen before
const person = {
    name: 'John',
    age: 30,
    greet() {
        console.log(`Hello, my name is ${this.name}`);
    }
};

// (Almost) Everything is an Object in JavaScript

// Before we dive into prototypes, there's something important to understand: in JavaScript, almost everything you work with is an object. Let's see what this means:

// Numbers have methods - they're objects!
const num = 42;
console.log(num.toString()); // "42"
console.log((42).toFixed(2)); // "42.00"

// Strings have methods too
const str = "hello";
console.log(str.toUpperCase()); // "HELLO"

// Even functions are objects
function greet() {
    console.log('Hi!');
}
console.log(typeof greet); // "function"
console.log(greet instanceof Object); // true

// Arrays are objects
const arr = [1, 2, 3];
console.log(typeof arr); // "object"

// The only primitives that aren't objects are:
// - null
// - undefined
// - numbers (they're automatically converted to Number objects when needed)
// - strings (they're automatically converted to String objects when needed)
// - booleans (they're automatically converted to Boolean objects when needed)
// - symbols

// JavaScript automatically "wraps" primitives when needed
const primitive = "hello";
console.log(primitive.length); // 5 - JavaScript temporarily converts to String object

// This is why you can do things like:

// This works because JavaScript temporarily converts the string to an object
"hello".toUpperCase();

// Same with numbers
(123).toString();

// And booleans
true.toString();

// Understanding that most things in JavaScript are objects (or can behave like objects) helps explain why the prototype system is so powerful - it's the backbone of how JavaScript provides functionality to almost everything in the language.

// Understanding Prototypes

// Now, here's where JavaScript gets interesting. Every object in JavaScript has something called a "prototype". Think of a prototype as a blueprint that contains shared properties and methods. Let's explore this:

const car = {
    brand: 'Toyota'
};

// Let's look at car's prototype
console.log(Object.getPrototypeOf(car));
/* You'll see something like:
{
    constructor: ƒ Object()
    hasOwnProperty: ƒ hasOwnProperty()
    toString: ƒ toString()
    ...and more methods
}
*/

// This is why we can call methods like toString() on any object
console.log(car.toString()); // "[object Object]"

// But where did toString() come from? The car object doesn't have it!
console.log(car.hasOwnProperty('toString')); // false

// When you try to access a property or method on an object, JavaScript:

// First looks in the object itself
// If not found, it looks in the object's prototype
// If still not found, it looks in the prototype's prototype
// This continues until it reaches the end of the prototype chain (null)
// This is called the "prototype chain". Let's visualize it:

const myString = "Hello";

// myString's prototype chain:
// myString -> String.prototype -> Object.prototype -> null

console.log(myString.toUpperCase()); // From String.prototype
console.log(myString.toString());    // From Object.prototype


// Constructor Functions

// Now, let's learn about constructor functions - JavaScript's traditional way of creating multiple similar objects:

// This is a constructor function - note the capital letter
function Person(name, age) {
    // 'this' will refer to the new object being created
    this.name = name;
    this.age = age;
}

// Adding a method to Person's prototype
Person.prototype.greet = function() {
    console.log(`Hello, I'm ${this.name}`);
};

// Creating new Person objects using the 'new' keyword
const john = new Person('John', 30);
const jane = new Person('Jane', 25);

john.greet(); // "Hello, I'm John"
jane.greet(); // "Hello, I'm Jane"

// Let's break down what happens when we use new:

// A new empty object is created
// This object's prototype is set to Person.prototype
// The constructor function runs with this set to the new object
// The new object is returned
// We can verify this:

console.log(john.hasOwnProperty('name')); // true - directly on john
console.log(john.hasOwnProperty('greet')); // false - on the prototype

// Check john's prototype
console.log(Object.getPrototypeOf(john) === Person.prototype); // true

// Check the prototype chain
console.log(john instanceof Person); // true
console.log(john instanceof Object); // true


