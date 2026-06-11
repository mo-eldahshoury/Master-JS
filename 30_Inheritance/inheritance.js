// Understanding Inheritance
// In programming, inheritance is a way to create new classes based on existing ones. Think of it like genetic inheritance: just as you inherit traits from your parents, a class can inherit properties and behaviors from another class.

// Let's start with a simple example:

class Animal {
    constructor(name) {
        this.name = name;
        this.energy = 100;
    }

    eat(food) {
        console.log(`${this.name} eats ${food}`);
        this.energy += 10;
    }

    sleep() {
        console.log(`${this.name} sleeps`);
        this.energy += 20;
    }
}

class Dog extends Animal {
    // Dog gets everything from Animal plus its own features
    bark() {
        this.energy -= 5;
        console.log(`${this.name} barks: Woof!`);
    }
}

const rex = new Dog('Rex');


// Let's examine what happened here:

console.log(rex.name);    // "Rex"
console.log(rex.energy);  // 100
rex.eat('kibble');       // "Rex eats kibble"
console.log(rex.energy);  // 110
rex.bark();              // "Rex barks: Woof!"
console.log(rex.energy);  // 105

// When we use extends, we're telling JavaScript that Dog should have everything Animal has, plus any extra features we add. This is why rex can both eat (from Animal) and bark (from Dog).

// How JavaScript Handles Inheritance
// You might be wondering: "How does Dog know how to create the name and energy properties if we didn't write a constructor?" The answer is that JavaScript automatically handles this for us.

// When we don't define a constructor in the child class (Dog), JavaScript secretly creates one that looks like this:

class Dog extends Animal {
    // JavaScript automatically creates this constructor:
    // constructor(...args) {
    //     super(...args);
    // }

    bark() {
        this.energy -= 5;
        console.log(`${this.name} barks: Woof!`);
    }
}

// This automatic constructor passes all arguments directly to the parent's constructor. That's why we could create rex with just a name, and it worked!



// When Inheritance Goes Wrong

// Inheritance isn't always the best solution. Let's look at a common mistake:

class Vehicle {
    constructor(speed) {
        this.speed = speed;
    }

    move() {
        console.log(`Moving at ${this.speed} mph`);
    }
}

// Seems fine at first...
class Car extends Vehicle {
    constructor(speed) {
        super(speed);
        this.wheels = 4;
    }
}

// But then...
class Boat extends Vehicle {  // Uh oh...
    constructor(speed) {
        super(speed);
        this.propellers = 1;
    }
    // A boat doesn't really need wheels...
}

// And it gets worse...
class Airplane extends Vehicle {  // This is getting messy
    constructor(speed) {
        super(speed);
        this.wings = 2;
        // What about propellers?
        // What about wheels (some planes have them)?
    }
}

// This is where composition becomes useful. Instead of inheritance, we can compose objects from smaller, focused pieces:

// Create specific behaviors
const canMove = {
    move() {
        console.log(`Moving at ${this.speed} mph`);
    }
};

const canFly = {
    fly() {
        console.log(`Flying at ${this.speed} mph and ${this.altitude} feet`);
    }
};

const canFloat = {
    float() {
        console.log(`Floating in water`);
    }
};

// Now we can mix and match
class Car {
    constructor(speed) {
        this.speed = speed;
        // Add moving capability
        Object.assign(this, canMove);
    }
}

class Boat {
    constructor(speed) {
        this.speed = speed;
        // Add moving AND floating capabilities
        Object.assign(this, canMove, canFloat);
    }
}

class Airplane {
    constructor(speed, altitude) {
        this.speed = speed;
        this.altitude = altitude;
        // Add moving AND flying capabilities
        Object.assign(this, canMove, canFly);
    }
}

const car = new Car(60);
const boat = new Boat(40);
const plane = new Airplane(500, 30000);

car.move();   // "Moving at 60 mph"
boat.move();  // "Moving at 40 mph"
boat.float(); // "Floating in water"
plane.fly();  // "Flying at 500 mph and 30000 feet"


