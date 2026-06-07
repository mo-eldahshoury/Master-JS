// ES6 introduced several quality of life improvements to object literal syntax that makes things look cleaner. This concept of making things easier and tidier is generally called “syntactic sugar”. Let’s see some of the features that you can use:

// Property Shorthand
// When your variable name matches the property name you want to use:
let name = "Alice";
let age = 30;

// Before ES6
let user1 = {
  name: name,
  age: age,
};

// With ES6
let user2 = {
  name, // same as name: name
  age, // same as age: age
};

// Method Shorthand
// Before ES6
let user1 = {
  sayHi: function () {
    console.log("Hi!");
  },
};

// With ES6
let user2 = {
  sayHi() {
    // no need for 'function' keyword
    console.log("Hi!");
  },
};

// Computed Property Names
// You can use expressions as property names by enclosing them in square brackets:
let propName = "greet";
let user = {
  [propName]() {
    console.log("Hello!");
  },
};

user.greet(); // Hello!

let propName = "age";
let prefix = "user";

let user = {
  [propName]: 30, // use variable as property name
  [prefix + "Id"]: 1, // compute property name
  ["get" + propName.toUpperCase()]() {
    // computed method name
    return this[propName];
  },
};

console.log(user.age); // 30
console.log(user.userId); // 1
console.log(user.getAGE()); // 30

// These features make your code cleaner and more concise, especially when working with dynamic property names or when the variable names match the property names.
