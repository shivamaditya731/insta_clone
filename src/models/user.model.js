const mongoose=require('mongoose');
const userSchema=new mongoose.Schema({
    username:{
        type:String,
        unique:[true, "Username already exists."],
        required:[true, "Username is required."]
    },
    email:{
        type:String,
        unique:[true, "Email already exists."],
        required:[true, "Email is required."]
    },
    password:{
        type:String,
        unique:true,
        required:true,
    },
    bio:String,
    profileImage:{
        type:String,
        default:"https://ik.imagekit.io/p6pzne7dj/istockphoto-2171382633-612x612.jpg"
    }
})
const userModel=mongoose.model('users',userSchema);
module.exports=userModel;