// Handling Multiple Requests

// Sometimes you need to make multiple requests:

async function getPostAndComments(postId) {
    try {
        // Get post and its comments in parallel
        const [postResponse, commentsResponse] = await Promise.all([
            fetch(`https://jsonplaceholder.typicode.com/posts/${postId}`),
            fetch(`https://jsonplaceholder.typicode.com/posts/${postId}/comments`)
        ]);

        // Parse both responses
        const post = await postResponse.json();
        const comments = await commentsResponse.json();

        return {
            post,
            comments
        };
    } catch (error) {
        console.error('Error fetching post and comments:', error);
        throw error;
    }
}

// Using the function
getPostAndComments(1)
    .then(data => {
        console.log('Post:', data.post);
        console.log('Comments:', data.comments);
    })
    .catch(error => console.error('Error:', error));


// Best Practices
// Always handle errors properly:

async function fetchData(url) {
    try {
        const response = await fetch(url);
        if (!response.ok) throw new Error('Network response was not ok');
        return await response.json();
    } catch (error) {
        console.error('Error:', error);
        throw error;
    }
}

// Use appropriate HTTP methods:
// GET for retrieving data
// POST for creating new data
// PUT/PATCH for updating data
// DELETE for removing data

// Set proper headers:

const headers = {
    'Content-Type': 'application/json',
    // Add any other required headers
};

// Handle loading and error states in real applications:

async function fetchWithStatus() {
    let isLoading = true;
    try {
        // Show loading state
        console.log('Loading...');

        const response = await fetch(url);
        const data = await response.json();

        // Handle success
        console.log('Data loaded:', data);
    } catch (error) {
        // Handle error
        console.error('Error loading data:', error);
    } finally {
        // Always hide loading state
        isLoading = false;
        console.log('Loading finished');
    }
}


