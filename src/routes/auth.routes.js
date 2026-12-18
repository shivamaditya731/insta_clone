const express=require('express');
const crypto=require('crypto');
const jwt=require('jsonwebtoken');
const userModel=require('../models/user.model');
const authController=require('../controllers/auth.controller');
const authRouter=express.Router();
authRouter.post('/register',authController.registerController);
authRouter.post('/login',authController.loginController);
module.exports=authRouter;