// Built-in Object Methods
// Objects come with several useful built-in methods:

let user = {
  name: "John",
  age: 30,
  city: "New York",
};

// Get all keys
console.log(Object.keys(user)); // ["name", "age", "city"]

// Get all values
console.log(Object.values(user)); // ["John", 30, "New York"]

// Get key-value pairs as arrays
console.log(Object.entries(user)); // [["name", "John"], ["age", 30], ["city", "New York"]]