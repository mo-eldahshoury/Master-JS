// Working with Query Parameters
// Query parameters are a common way to pass data to a server in a URL. They are typically used to filter or sort data, or to specify the format of the response.

// For example, if you want to get a list of posts from the JSONPlaceholder API, you can use query parameters to filter the results:
async function getPostsWithParams() {
    // Creating URL with parameters
    const baseUrl = '<https://jsonplaceholder.typicode.com/posts>';
    const params = new URLSearchParams({
        userId: 1,
        _limit: 5
    });

    try {
        const response = await fetch(`${baseUrl}?${params}`);
        const data = await response.json();
        console.log('Posts:', data);
    } catch (error) {
        console.error('Error:', error);
    }
}

