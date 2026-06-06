// Copying Objects
// Like arrays, objects can be copied using the spread operator:

let user = {
  name: "John",
  age: 30,
};

// Creating a copy using spread operator
let userCopy = { ...user };
userCopy.name = "Jane";

console.log(user.name); // "John"
console.log(userCopy.name); // "Jane"