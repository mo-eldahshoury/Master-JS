// Best Practices

// Keep inheritance chains shallow

// Try not to go deeper than 2-3 levels
// If you need more, consider composition
// Follow the Liskov Substitution Principle

// If your code works with an Animal, it should work with a Dog
// Child classes should be usable anywhere their parent is used
// Favor composition over inheritance when in doubt

// Inheritance creates tight coupling
// Composition is more flexible
// Use meaningful names and relationships

// Good - clear relationship
class Animal { }
class Dog extends Animal { }

// Bad - unclear relationship
class Utility { }
class UserProfile extends Utility { }
