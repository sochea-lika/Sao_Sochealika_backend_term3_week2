// server.js
const http = require('http');

const server = http.createServer((req, res) => {
    const url = req.url;
    const method = req.method;

    console.log(`Received ${method} request for ${url}`);

    // if (url === '/' && method === 'GET') {
    //     res.writeHead(200, { 'Content-Type': 'text/html' });
    //     return res.end(`
    //         <html>
    //             <head><title>Home</title></head>
    //             <body>
    //                 <h1>Welcome to the Home Page</h1>
    //                 <p>This is a simple Node.js server.</p>
    //             </body>
    //         </html>
    //     `);
    // }else if(method ==="GET" && url ==="/about"){
    //     res.writeHead(200,{'Content-Type':'text/plain'});
    //     res.end('at CADT, we love node.js!');
    
    // }else if (method === 'GET' && url === '/contact'){
    //     res.writeHead(200,{'Content-Type':'text/plain'});
    //     res.end('Contact us vai emai...');
    // }else if (method === 'GET' && url === '/products'){
    //     res.writeHead(200,{'Content-Type':'text/plain'});
    //     res.end('Buy one get one..');
        
    // }else if (method === 'GET' && url === '/projects'){
    //     res.writeHead(200,{'Content-Type':'text/plain'});
    //     res.end('Here are our products ');
    // }else{
    //     res.writeHead(404,{'Content-Type':'text/plain'});
    //     res.end('404 not found!');
    // }

      switch(true){
        case method === 'GET'&& url === '/':
           res.writeHead(200, { 'Content-Type': 'text/html' });
            return res.end(`
                <html>
                    <head><title>Home</title></head>
                    <body>
                        <h1>Welcome to the Home Page</h1>
                        <p>This is a simple Node.js server.</p>
                    </body>
                </html>
            `);
            break;
        case method === 'GET' && url === '/about':
            res.writeHead(200,{'Content-Type':'text/plain'});
            res.end('at CADT, we love node.js!');
            break;
        case method === 'GET' && url === '/contact':
           res.writeHead(200,{'Content-Type':'text/plain'});
           res.end('Contact us vai emai...');
         case method === 'GET' && url === '/products':
             res.writeHead(200,{'Content-Type':'text/plain'});
             res.end('Buy one get one...');
            break;
        case method === 'GET' && url === '/projects':
           res.writeHead(200,{'Content-Type':'text/plain'});
           res.end('Here are our products ');
        default:
            res.writeHead(404,{'Content:Type':'text/plain'});
            res.end('This is not found!');
        
    }
});

server.listen(3000, () => {
    console.log('Server is running at http://localhost:3000');
});
