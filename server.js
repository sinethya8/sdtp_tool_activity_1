const http = require('http');
const fs = require('fs');
const path = require('path');
const querystring = require('querystring');

let storedName = '';

const server = http.createServer((req, res) => {
    if (req.method === 'GET' && req.url === '/') {
        // Serve index.html
        const indexPath = path.join(__dirname, 'index.html');
        fs.readFile(indexPath, 'utf8', (err, data) => {
            if (err) {
                res.writeHead(500, { 'Content-Type': 'text/plain' });
                res.end('Internal Server Error');
                return;
            }
            res.writeHead(200, { 'Content-Type': 'text/html' });
            res.end(data);
        });
    } else if (req.method === 'POST' && req.url === '/submit-name') {
        let body = '';
        req.on('data', chunk => {
            body += chunk.toString();
        });
        req.on('end', () => {
            const parsedBody = querystring.parse(body);
            if (parsedBody.name) {
                storedName = parsedBody.name;
            }
            // Redirect to GET /greeting
            res.writeHead(302, { 'Location': '/greeting' });
            res.end();
        });
    } else if (req.method === 'GET' && req.url === '/greeting') {
        res.writeHead(200, { 'Content-Type': 'text/html' });
        res.end(`
            <!DOCTYPE html>
            <html lang="en">
            <head>
                <meta charset="UTF-8">
                <meta name="viewport" content="width=device-width, initial-scale=1.0">
                <title>Greeting</title>
            </head>
            <body>
                <h1>Hello, ${storedName}!</h1>
                <a href="/">Go Back</a>
            </body>
            </html>
        `);
    } else {
        res.writeHead(404, { 'Content-Type': 'text/plain' });
        res.end('Not Found');
    }
});

const PORT = 3000;
server.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}/`);
});
