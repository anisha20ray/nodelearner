import express from 'express'; 
import { registerUser } from '../controllers/user.js';
import { loginUser } from '../controllers/user.js';
import { authenticateUser } from '../middleware/isauthenticated.js';

const router = express.Router();

router.route('/register').post(authenticateUser, registerUser);

router.route('/login').post(loginUser); 

export default router;