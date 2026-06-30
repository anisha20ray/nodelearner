const http=require('http');

const server=http.createServer((req,res)=>{
    if(req.url==='/'){
        res.writeHead(200,{'Content-Type':'text/plain'})
        res.end("HOME PAGE");
    }else if(req.url==='/api/user'){
        const user={
            name:'John Doe',
            age:30,
            email:'john.doe@example.com'
        };

        const data=JSON.stringify(user);
        console.log(data);
        
        res.writeHead(200,{'Content-Type':'application/json'});
        res.end(JSON.stringify(user));//res.end(data) also works
    }else if(req.url==='/login'){
        res.writeHead(200,{'Content-Type':'text/plain'});
        res.end('Login successful');
    }else if(req.url==='/signup'){
     res.writeHead(200,{'Content-Type':'text/plain'});   
     res.end('Signup successful');
    }else{
        res.writeHead(404,{'Content-Type':'text/plain'});
        res.end('<h1>Page not found</h1>');
    }

    //handling a post method request which is used to fill a form and send data to the server
//to get the data from the form we need to use req.on('data') and req.on('end') methods
//GET,PUT,POST,DELETE are the methods used in HTTP requests
if (req.method === 'POST' && req.url === '/submit') {
    let body = '';
    req.on('data', (chunk) => {
        body += chunk.toString(); //convert buffer to string
    });

    //end event is triggered when all the data has been received
    req.on('end', () => {
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ success: true, message: 'Data submitted successfully' })); //send the data back to the client
    });
} else {
    req.on('end', () => {
        res.writeHead(404, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ success: false, message: 'Page not found' })); //send the data back to the client
    });
}
});





//why we are using 8002 because 8001 is already used by l7/app.js

server.listen(8002,()=>{
    console.log('Server is running on port 8002');
})