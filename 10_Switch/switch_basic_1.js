// The Importance of Break
// The break statement is crucial in a switch statement. Without it, execution will continue to the next case, even if it doesn't match. This is called "falling through". While sometimes useful, it's often not the desired behavior.

let fruit = "apple";
let response;

switch (fruit) {
    case "banana":
        response = "Banana is good!";
        break;
    case "apple":
        response = "How do you like them apples?";
        // No break here!
    case "orange":
        response += " Orange you glad I didn't say banana again?";
        break;
    default:
        response = "I'm not familiar with that fruit.";
}

console.log(response);
// Outputs: How do you like them apples? Orange you glad I didn't say banana again?