const http=require('http');

const server=http.createServer((req,res)=>{
    res.writeHead(200,{'Content-Type':'text/plain'});  //200 means ok
    res.end('Hello, I am coming from web server!'); //output on localhost:8000
});

server.listen(8000,()=>{
    console.log('Server is running on port 8000');
})
