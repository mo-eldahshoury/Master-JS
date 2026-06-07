console.log(document);

// DOM Tree Structure

// Get the main div
let mainDiv = document.getElementById('main');

// Explore its structure
console.log('Parent element:', mainDiv.parentElement);
console.log('First child:', mainDiv.firstElementChild);
console.log('All children:', mainDiv.children);
console.log('Number of children:', mainDiv.children.length);

// Live Preview of DOM Changes
// Change the text color of the h1
document.querySelector('h1').style.color = 'blue';

// Change the background of paragraphs with the 'highlight' class
let highlightedPara = document.querySelector('.highlight');
highlightedPara.style.backgroundColor = 'yellow';

// Add some text to the first list item
document.querySelector('li').textContent += ' (modified)';

// When you save the script.js, you should see:
// The heading turn blue
// The second paragraph get a yellow background
// "(modified)" added to the first list item
// These changes happen because JavaScript is modifying the DOM, which the browser then reflects in the visual presentation of the page. Just a quick note, the methods you used might confuse you at the beginning, in the end you did not learn about them yet. But this is just a representation of how we can add interaction to our web pages with JavaScript via the DOM and we will talk about the methods used here in the next sections.
