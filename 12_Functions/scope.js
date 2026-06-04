// When you declare variables inside a function, they are only accessible within that function. This concept is known as scope. Let's explore this:

let globalVar = "I'm global";

function scopeExample() {
    let localVar = "I'm local";
    console.log(globalVar);  // I'm global
    console.log(localVar);   // I'm local
}

scopeExample();
console.log(globalVar);  // I'm global
console.log(localVar);   // Throws an error: localVar is not defined

// globalVar is defined outside any function, making it a global variable. It can be accessed from anywhere in your code, including inside functions.
// localVar is defined inside scopeExample, making it a local variable. It can only be accessed within scopeExample.
