//business logic should be in controller file. So we will move the code from app.js to user.js file. We will create a new file user.js in controllers folder and move the code from app.js to user.js file. Then we will import the user.js file in app.js file and use it as a middleware. This way we can keep our code organized and maintainable.

export const registerUser=(req,res)=>{
    console.log('register user is called after middleware');
    const {name,email,password}=req.body;
    //we can access the request body using req.body. But we need to use express.json() middleware to parse the request body. So we need to add app.use(express.json()) before the route handler.
    console.log(name,email,password);
    res.status(200).json({
        success:true,
        message:'user registered successfully'
    })
}

export const loginUser=(req,res)=>{
    const {name,email,password}=req.body;
    //we can access the request body using req.body. But we need to use express.json() middleware to parse the request body. So we need to add app.use(express.json()) before the route handler.
    console.log(name,email,password);
    res.status(200).json({
        success:true,
        message:'user logged in successfully'
    })
}
