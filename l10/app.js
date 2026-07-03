//package.json->It store the information about the project and its dependencies
//npm->npm (Node Package Manager) is a package manager for JavaScript that allows developers to install, share, and manage dependencies for their projects. It comes bundled with Node.js and provides a command-line interface to interact with the npm registry, where developers can find and publish packages.

//npm.cmd init -y->This command initializes a new Node.js project by creating a package.json file with default values. The '-y' flag automatically answers 'yes' to all prompts, allowing for a quick setup without manual input.

//npm i express->This command installs the Express framework as a dependency in the Node.js project. It downloads the Express package from the npm registry and adds it to the project's node_modules directory, allowing developers to use Express features in their application.and packagelock.json file is updated with the installed package information.

//express->Express is a popular web application framework for Node.js that simplifies the process of building web applications and APIs. It provides a set of features and tools to handle routing, middleware, request/response handling, and more, making it easier to create robust and scalable web applications.

//REST APIs->REST (Representational State Transfer) APIs are a set of architectural principles for designing networked applications. RESTful APIs use HTTP methods (GET, POST, PUT, DELETE) to perform operations on resources, which are typically represented in JSON or XML format. They are stateless, meaning each request from a client contains all the information needed to process it, and they often follow a resource-based approach to organize endpoints.

//There are two type of dependencies in package.json file:
//1. dependencies->These are the packages that your application needs to run in production. They are essential for the core functionality of your application and are installed when you run 'npm install' without any flags.->PRODUCTION MODE
//2. devDependencies->These are the packages that are only needed during the development phase of your application. They are not required for the application to run in production and are typically used for testing, building, or other development tasks. You can install them using 'npm install --save-dev' or 'npm i -D'.->DEVLOPMENT MODE

const express = require('express');

//first step to create a web server
const app = express(); //by calling express() function we create an instance of express application and store it in app variable

// we can use app.get(),app.put(),app.post(),app.delete(),app.patch() methods to handle different types of HTTP requests

//app.get method is used to handle GET requests from the client. It takes two arguments: the route (URL path) and a callback function that defines how to respond to the request. The callback function receives two parameters: req (the request object) and res (the response object). Inside the callback, you can define the logic to process the request and send a response back to the client.

app.get('/home', (req, res) => {
    res.send('<h1>Welcome to Home Page</h1>');
})

app.get('/about', (req, res) => {
    const user = {
        name: Bhaskar,
        work: 'love anni',
    }
    res.send(user);
})

app.get('/api/v1/user/profile', (req, res) => {
    res.status(200).json({  //json method is used to send a JSON response to the client. It automatically sets the Content-Type header to application/json and converts the JavaScript object or array into a JSON string before sending it as the response.
        success: true,
        user: {
            name: 'Bhaskar',
            work: 'love anni',
        }
    });

})

app.get('/api/v1/product/:productId/comment/:commentId', (req, res) => {
    const id = req.params.productId;
    const commentId = req.params.commentId;
    //const {id,commentId}=req.params; //destructuring assignment to extract the productId and commentId parameters from the req.params object and assign them to variables named id and commentId. This allows you to access the values directly using the variables instead of req.params.productId and req.params.commentId.


    console.log(id, commentId);

    const product = {
        id: id,
        commentId: commentId,
        name: 'mobile',
        price: 10000,
    }
    res.status(200).json({
        success: true,
        product,//directly send to server without using res.send(product) because res.json() method automatically converts the JavaScript object into a JSON string and sends it as the response to the client.
    });

})

app.listen(3000, () => {
    console.log('server is running on port 3000');
})

//nodemon->nodemon is a utility that monitors for any changes in your source code and automatically restarts your server. It is particularly useful during development, as it eliminates the need to manually stop and restart the server every time you make changes to your code. You can install nodemon globally using npm and run your application with it to enable automatic restarts.
//nodemon is in devdependencies because it is only needed during development and not in production. It helps developers by providing a smoother workflow, allowing them to see the effects of their code changes immediately without having to restart the server manually.
