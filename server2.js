import http from 'http';


const users=[{
    id: 1,
    name: 'John Doe',
    email: 'john@gmail.com'
},
{
    id: 2,
    name: 'Jane Smith',
    email: 'jane@gmail.com'
}]


const loggerMiddlewear = (req, res, next) => {
    console.log(`${req.method} ${req.url}`);
    next();
}

const jsonMiddlewear = (req, res, next) => {
    res.setHeader('Content-Type', 'application/json');
    next();
}


//create post handler

const postHandler = (req, res) => {
    let body='';

    req.on('data',(chunk)=>{
        body+=chunk;
    })

    req.on('end',()=>{
        let userData = JSON.parse(body);
        users.push(userData);
        res.statusCode = 201;
        res.end(JSON.stringify({message: 'User created successfully', data: userData}));
    })

}


const server = http.createServer(async (req, res) => {  
    loggerMiddlewear(req, res, () => {
        jsonMiddlewear(req, res, () => {

            console.log(req.headers)
        let parseUrl = new URL(req.url, `http://${req.headers.host}`);

    //console.log("parsed URL:", new URL(req.url, 'http://localhost/3000').pathname);
    if(req.url === '/users' && req.method === 'GET') {
        res.statusCode = 200;
        res.end(JSON.stringify({data:users}));
    }
    else if(req.url.startsWith('/user') && req.method === 'GET') {
        let newUrl = new URL(req.url, `http://${req.headers.host}`);
        let userId = newUrl.searchParams.get('id');
        let userData = users.find(item => item.id == userId);
        res.statusCode = 200;
        res.end(JSON.stringify({data: userData}));
    }   

    else if(parseUrl.pathname == '/user/create' && req.method === 'POST') {
        postHandler(req, res);
    }
    else{
        res.statusCode = 404;
        res.end(JSON.stringify({error: 'User not found'}));
    }
        
})
})
})


server.listen(3000, () => {
    console.log('Server running at http://localhost:3000/');    

})