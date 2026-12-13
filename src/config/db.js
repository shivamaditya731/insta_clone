const dns = require('dns');
dns.setServers(['8.8.8.8', '1.1.1.1']);
const mongoose=require('mongoose');
function connectToDB(){
    mongoose.connect(process.env.MONGO_URI)
    .then(()=>{
        console.log('Connected to Database');
    })
    .catch(err=>{
        console.log("Connection failed",err.message);
    })
}
module.exports=connectToDB;