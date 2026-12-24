const express=require('express');
const multer=require('multer');
const postController=require('../controllers/post.controller');
const postRouter=express.Router();
postRouter.post('/',postController.postCreate);
module.exports=postRouter;