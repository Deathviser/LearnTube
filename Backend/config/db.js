const mongoose = require("mongoose");

const connectDB = async()=>{
    try{
        await mongoose.connect(process.env.MONGO_URI);
        console.log("MongoDB Connected");
    }catch(err){
        console.error("MongoDb connection Failed");
        console.error(error.message);
        process.exit(1);  
    }
};

module.exports=connectDB;