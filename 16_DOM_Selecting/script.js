// getElementById

let mainTitle = document.getElementById('main-title');
console.log(mainTitle);

// Let's change its color so we can see we've selected it correctly
mainTitle.style.color = 'blue';

// Try selecting a non-existent ID:
let nonExistent = document.getElementById('non-existent');
console.log(nonExistent); // This will log 'null' since the element doesn't exist

// getElementsByClassName
let items = document.getElementsByClassName('item');
console.log(items); // This will log an HTMLCollection of elements with the class 'item'    

// getElementsByTagName

let paragraphs = document.getElementsByTagName('p');
console.log(paragraphs);

// Change all paragraphs
for(let p of paragraphs) {
    p.style.fontSize = '32px';
}

// querySelector
let firstItem = document.querySelector('.item');
console.log(firstItem); // This will log the first element with the class 'item'    

// querySelectorAll
let allItems = document.querySelectorAll('.item');
console.log(allItems); // This will log a NodeList of all elements with the class 'item'

// Change all items
allItems.forEach(item => {
    item.style.backgroundColor = 'yellow';
}); 

// Practical Examples
// Select all elements with class 'special' inside elements with class 'box'
let specialBoxes = document.querySelectorAll('.box .special');
specialBoxes.forEach(box => {
    box.style.backgroundColor = "red";
});

// Select the first paragraph that has both 'text' and 'special' classes
let specialText = document.querySelector('p.text.special');
specialText.style.textDecoration = 'underline';

// Select all list items except the special one
let regularItems = document.querySelectorAll('li.item:not(.special)');
regularItems.forEach(item => {
    item.style.color = 'gray';
});

