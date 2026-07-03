import express from 'express';

const app = express();

app.use(function (req, res, next) {
    console.log('middleware is called');
    next(); //next() function is used to pass the control to the next middleware function in the stack. If we don't call next() function then the request will be left hanging and the response will not be sent to the client.
})

app.get('/home', (req, res) => {
    console.log('home page is called');
    res.send('home page is called');
})

app.listen(3000, () => {
    console.log('server is running on port 3000');
})