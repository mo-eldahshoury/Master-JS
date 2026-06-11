// Testing OOP Code
// Testing object-oriented code requires some special considerations. Here's how to approach it:

class ShoppingCart {
    #items = new Map();

    addItem(item, quantity = 1) {
        const currentQuantity = this.#items.get(item.id) || 0;
        this.#items.set(item.id, currentQuantity + quantity);
    }

    removeItem(itemId, quantity = 1) {
        const currentQuantity = this.#items.get(itemId);
        if (!currentQuantity) {
            throw new Error('Item not in cart');
        }

        if (quantity >= currentQuantity) {
            this.#items.delete(itemId);
        } else {
            this.#items.set(itemId, currentQuantity - quantity);
        }
    }

    getQuantity(itemId) {
        return this.#items.get(itemId) || 0;
    }

    clear() {
        this.#items.clear();
    }
}

// Testing the Shopping Cart
function runTests() {
    // Test 1: Adding items
    console.log('Testing addItem...');
    const cart = new ShoppingCart();
    const item = { id: 1, name: 'Test Item' };

    cart.addItem(item, 2);
    console.assert(cart.getQuantity(1) === 2, 'Adding item failed');

    // Test 2: Adding same item multiple times
    cart.addItem(item);
    console.assert(cart.getQuantity(1) === 3, 'Adding additional quantity failed');

    // Test 3: Removing items
    console.log('Testing removeItem...');
    cart.removeItem(1, 2);
    console.assert(cart.getQuantity(1) === 1, 'Removing items failed');

    // Test 4: Removing too many items
    cart.removeItem(1, 5);
    console.assert(cart.getQuantity(1) === 0, 'Complete removal failed');

    // Test 5: Error handling
    console.log('Testing error handling...');
    try {
        cart.removeItem(999);
        console.assert(false, 'Should have thrown error for non-existent item');
    } catch (error) {
        console.assert(error.message === 'Item not in cart', 'Wrong error message');
    }

    console.log('All tests completed!');
}

runTests();


// Debugging OOP Code
// When debugging object-oriented code, here are some useful techniques:

class Debuggable {
    constructor() {
        this.debugMode = false;
    }

    enableDebug() {
        this.debugMode = true;
    }

    log(...args) {
        if (this.debugMode) {
            console.log(`[${this.constructor.name}]`, ...args);
        }
    }
}

class UserService extends Debuggable {
    #users = new Map();

    constructor() {
        super();
        this.log('Service initialized');
    }

    addUser(user) {
        this.log('Adding user:', user);

        try {
            this.#validateUser(user);
            this.#users.set(user.id, user);
            this.log('User added successfully');
        } catch (error) {
            this.log('Error adding user:', error.message);
            throw error;
        }
    }

    #validateUser(user) {
        if (!user.id || !user.name) {
            throw new Error('Invalid user data');
        }
    }
}

// Usage with debugging
const userService = new UserService();
userService.enableDebug(); // Turn on debugging

// This will log successfully
userService.addUser({ id: 1, name: 'John' });

// This will log an error
try {
    userService.addUser({ id: 2 });
} catch (error) {
    // Handle error
}


