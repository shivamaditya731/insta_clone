const express=require('express');
const mongoose=require('mongoose');
const cookieParser=require('cookie-parser');
const authRouter=require('./routes/auth.routes');
const app=express();
app.use(express.json());
app.use(cookieParser());
app.use('/api/authh',authRouter);
module.exports=app;