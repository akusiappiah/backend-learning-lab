
const http = require("http");

const server = http.createServer((req, res) => {

    if (req.url === "/") {
        res.writeHead(200, { "Content-Type": "text/plain" });
        res.end("Welcome to my Node.js application!");

    } else if (req.url === "/products") {
        res.writeHead(200, { "Content-Type": "text/plain" });
        res.end("Here are all our products.");

    } else if (req.url === "/categories") {
        res.writeHead(200, { "Content-Type": "text/plain" });
        res.end("Here are all our categories.");

    } else {
        res.writeHead(404, { "Content-Type": "text/plain" });
        res.end("404 - Page not found.");
    }

});

server.listen(3000, () => {
    console.log("Server running on http://localhost:3000");
});
