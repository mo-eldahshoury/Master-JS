// Adding Custom Properties with Constructors

// But what if we want to add properties specific to dogs, like breed? Now we need our own constructor:

class Animal {
    constructor(name) {
        this.name = name;
        this.energy = 100;
    }

    eat(food) {
        console.log(`${this.name} eats ${food}`);
        this.energy += 10;
    }
}

class Dog extends Animal {
    constructor(name, breed) {  // Our own constructor
        super(name);           // Call parent constructor first!
        this.breed = breed;    // Then add dog-specific properties
    }

    bark() {
        console.log(`${this.name} the ${this.breed} barks: Woof!`);
    }
}

// const rex = new Dog('Rex', 'German Shepherd');

// Now we see something new: the super() call. When we write our own constructor in a child class, we MUST call super() before using this or adding our own properties.

// If you forget to call super(), you'll get this error:

// ReferenceError: Must call super constructor in derived class
// before accessing 'this' or returning from derived constructor

// The rule is simple:

// If you don't write a constructor in the child class, JavaScript handles everything automatically
// If you DO write a constructor in the child class, you MUST call super() first
// You'll need to write a constructor in the child class when:
// You want to add new properties (like breed in our Dog class)
// You need to do some setup when the object is created
// You need to modify how the parent's constructor is called
// Here's what happens step by step when creating a new Dog:

const rex = new Dog('Rex', 'German Shepherd');

// Under the hood:
// 1. Dog constructor starts
// 2. super(name) calls Animal constructor
//    - Creates the base object
//    - Sets name and energy
// 3. Dog constructor continues
//    - Sets breed
// 4. Object is fully created

console.log(rex);
/* Output shows the final object:
Dog {
    name: "Rex",
    energy: 100,
    breed: "German Shepherd"
}
*/

