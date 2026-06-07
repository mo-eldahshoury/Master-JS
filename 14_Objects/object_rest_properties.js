// Object Rest Properties
// Object Rest Properties allow you to extract the remaining properties of an object after destructuring. This is useful when you want to separate specific properties from the rest of the object.
// Example: 

let user = {
  name: "John",
  age: 30,
  city: "New York",
  country: "USA",
};

// Using rest operator
let { name, age, ...rest } = user;
console.log(name); // "John"
console.log(age); // 30
console.log(rest); // { city: "New York", country: "USA" }
// In this example, we destructure the `name` and `age` properties from the `user` object, and the rest of the properties are collected into a new object called `rest`. The `rest` object contains the remaining properties of the original object.
