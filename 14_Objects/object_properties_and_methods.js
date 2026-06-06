// Checking if Properties Exist
// JavaScript provides several ways to check if a property exists in an object:

let user = {
  name: "John",
  age: 30,
};

// Using hasOwnProperty method
console.log(user.hasOwnProperty("name")); // true
console.log(user.hasOwnProperty("height")); // false

// Using Object.hasOwn (modern way)
console.log(Object.hasOwn(user, "name")); // true
console.log(Object.hasOwn(user, "height")); // false

// Using 'in' operator
console.log("name" in user); // true
console.log("height" in user); // false

