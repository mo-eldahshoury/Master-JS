// Encapsulation and Privacy
// In object-oriented programming, we often want to hide certain properties or methods from the outside world. JavaScript now provides several ways to achieve this:

// Private Fields (Modern Way)
// The # prefix makes properties and methods truly private:

class BankAccount {
    #balance = 0;  // Private field
    #transactions = [];

    constructor(initialBalance) {
        if (initialBalance > 0) {
            this.#balance = initialBalance;
            this.#logTransaction('initial deposit', initialBalance);
        }
    }

    // Public methods to interact with private fields
    getBalance() {
        return this.#balance;
    }

    deposit(amount) {
        if (amount <= 0) {
            throw new Error('Deposit amount must be positive');
        }

        this.#balance += amount;
        this.#logTransaction('deposit', amount);
        return this.#balance;
    }

    withdraw(amount) {
        if (amount <= 0) {
            throw new Error('Withdrawal amount must be positive');
        }

        if (amount > this.#balance) {
            throw new Error('Insufficient funds');
        }

        this.#balance -= amount;
        this.#logTransaction('withdrawal', amount);
        return this.#balance;
    }

    // Private method
    #logTransaction(type, amount) {
        this.#transactions.push({
            type,
            amount,
            date: new Date()
        });
    }

    // Public method to view transaction history
    getTransactionHistory() {
        // Return a copy to prevent modification
        return [...this.#transactions];
    }
}

const account = new BankAccount(1000);

console.log(account.getBalance()); // 1000
account.deposit(500);            // Works
account.withdraw(200);           // Works
// console.log(account.#balance);   // Error! Can't access private field
// account.#logTransaction();       // Error! Can't access private method

// Why is this useful?

// Prevents external code from accidentally breaking your object's internal state
// Allows you to change internal implementation without affecting code that uses your class
// Makes it clear which parts of your class are meant to be used by others




