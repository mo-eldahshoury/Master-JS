// Event Listener Syntax
// element.addEventListener(event, function, useCapture);

// Example 1: Adding Event Listeners
element.addEventListener(eventType, handlerFunction);

// You can use either named functions or anonymous functions.
// Named function
function handleClick() {
    showMessage('Button clicked!');
}
button.addEventListener('click', handleClick);

// Anonymous function
button.addEventListener('click', () => {
    showMessage('Button clicked!');
});

// Removing Event Listeners
element.removeEventListener(eventType, handlerFunction);

// To remove an event listener, you must use the same function reference that was used to add it.
// Example:
button.removeEventListener('click', handleClick);
// Note: You can't remove anonymous function listeners, which is one reason to use named functions.

// Passing Parameters to Event Handlers
function showCustomMessage(message) {
    showMessage(`Custom message: ${message}`);
}

button.addEventListener('click', () => {
    showCustomMessage('Hello from parameter!');
});

// Types of Events
// Mouse Events:
const button = document.getElementById('clickButton');
const box = document.getElementById('hoverBox');
const displayArea = document.getElementById('displayArea');

function showMessage(text) {
    displayArea.textContent = text;
}

// Click event
button.addEventListener('click', () => {
    showMessage('Button clicked!');
});

// Mouse over and out
box.addEventListener('mouseover', () => {
    showMessage('Mouse is over the box');
    box.classList.add('highlight');
});

box.addEventListener('mouseout', () => {
    showMessage('Mouse left the box');
    box.classList.remove('highlight');
});

// Keyboard Events:
const inputField = document.getElementById('inputField');

inputField.addEventListener('keydown', (event) => {
    showMessage(`Key pressed: ${event.key}`);
});

inputField.addEventListener('keyup', () => {
    showMessage('Key released');
});

// Form Events:
const form = document.getElementById('myForm');
form.addEventListener('submit', (event) => {
    event.preventDefault();
    showMessage('Form submitted!');
});

// Window Events:
window.addEventListener('resize', () => {
    showMessage('Window resized!');
});
window.addEventListener('scroll', () => {
    showMessage('Window scrolled!');
});

// Document Events:
// Shows a message when the page(HTML content, JS code, CSS code if there is any) is loaded to the browser.

document.addEventListener('DOMContentLoaded', () => {
    showMessage('Document is ready!');
});

window.addEventListener('load', () => {
    showMessage('Page is fully loaded!');
});

// Event Handlers vs Event Listeners
// Event Handlers (using HTML attributes or element properties)
// There are two ways to assign events to elements:
<button onclick="showMessage('Button clicked!')">Click Me</button>  

// Using JavaScript property
button.onclick = () => {
    showMessage('Button clicked!');
};
// Event Listeners (using addEventListener)
button.addEventListener('click', () => {
    showMessage('Button clicked!');
});
