import http from 'http';
import fs from 'fs/promises';
import url from 'url';
import path from 'path';
import dotenv from 'dotenv';

dotenv.config();
const __filename = url.fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

console.log(__dirname);
console.log(__filename);

const myUrl = new URL(
  'https://example.com/products?id=10'
);

console.log(myUrl.hostname)
console.log(myUrl.pathname)
console.log(myUrl.searchParams.get('id'))

const server = http.createServer(async (req, res) => {  
    let filePath; 
    
    if(req.url === '/') {
        // res.setHeader('Content-Type', 'text/plain');
        // res.statusCode = 200;
        filePath = path.join(__dirname, 'public', 'index.html');
        // res.writeHead(200, {'Content-Type': 'text/plain'});
        // res.end('Hello World\n');
    }
    else if(req.url === '/about') { 
        filePath = path.join(__dirname, 'public', 'about.html');
        // res.writeHead(200, {'Content-Type': 'text/plain'});
        // res.end('About Page\n');
    }

    const data = await fs.readFile(filePath);

    res.writeHead(200, {'Content-Type': 'text/html'});
        res.end(data);

      
});

server.listen(process.env.PORT, () => {
    console.log('Server running at http://localhost:' + process.env.PORT + '/');
})

