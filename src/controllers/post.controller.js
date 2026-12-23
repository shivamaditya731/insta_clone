const mongoose=require('mongoose');
const postModel = require('../models/post.model');
async function postCreate(req,res) {
    const {caption,imageUrl,user}=req.body;
    const post=await postModel.create({
        caption,imgUrl,user
    })
    res.status(201).json({
        message:"Post created successfully",post
    })
}
module.exports={postCreate};