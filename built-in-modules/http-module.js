const http = require("http");

// The method requires two parameters, 
// the request of the user and the response to the user's request
const server = http.createServer((req, res)=>{
    if (req.url === "/") {
        return res.end("Welcome to our home page");
    }
    if (req.url === "/about") {
        return res.end("Here is our info");
    }
    return res.end(`
        <h1>Oops!</h1>
        <p>We can't seem to find the page you are looking for</p>
        <a href="/">Back to Home</a>
        `);
})

// The port to listen from
server.listen(5000);