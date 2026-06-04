// Besides these primitive data types, JavaScript has one complex data type: Object. We'll cover objects in depth in a later section, but here's a brief introduction:

// An object is a collection of properties, where each property is a key-value pair. The key is a string (or symbol) that identifies the property, and the value can be any data type, including another object. Objects are used to store and organize data in a structured way.

// Here's an example of how to create an object in JavaScript:
let person = {
    name: "John",
    age: 30,
    isStudent: false
};

console.log(person.name); // Outputs: John
console.log(typeof person); // Outputs: object

// Arrays are also objects
let arr = [1, 2, 3];
console.log(typeof arr); // Outputs: object