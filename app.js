const http = require('http');

const server = http.createServer((req, res) => {
    res.writeHead(200, {'Content-Type': 'text/html'});
    res.end(`
    <html>
    <body style="background:#1a1a40;color:white;font-family:Georgia;text-align:center">
    <h1 style="color:#f5a623;margin-top:80px">Toqeer Node Server</h1>
    <p style="font-size:20px">Server is Live and Running!</p>
    <p>NodeJS v18 | Docker Container | Port 3000</p>
    </body>
    </html>`);
});

server.listen(3000, () => {
    console.log('Toqeer Node Server running on port 3000');
});
