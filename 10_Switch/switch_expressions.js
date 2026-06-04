let age = 25;

switch (true) {
    case age < 13:
        console.log("Child");
        break;
    case age < 20:
        console.log("Teenager");
        break;
    case age < 30:
        console.log("Young Adult");
        break;
    default:
        console.log("Adult");
}
// Outputs: Young Adult




// Here, we're using true as the switch expression. This technique allows us to use conditional expressions in each case. The switch statement evaluates each case until it finds one that evaluates to true, then executes that block of code.
// Using true as the switch expression effectively turns the switch statement into a series of if-else checks. The flow continues through each case until it either reaches a break statement or the end of the switch. This allows for more complex conditions than simple equality checks.