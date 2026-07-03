import express from 'express'; 

const router = express.Router();

router.route('/register').post((req, res) => {
    const {name,email,password}=req.body;
    //we can access the request body using req.body. But we need to use express.json() middleware to parse the request body. So we need to add app.use(express.json()) before the route handler.
    console.log(name,email,password);
    res.status(200).json({
        success:true,
        message:'user registered successfully'
    })
});

router.route('/login').post((req,res)=>{
    const {name,email,password}=req.body;
    //we can access the request body using req.body. But we need to use express.json() middleware to parse the request body. So we need to add app.use(express.json()) before the route handler.
    console.log(name,email,password);
    res.status(200).json({
        success:true,
        message:'user logged in successfully'
    })
});

export default router;