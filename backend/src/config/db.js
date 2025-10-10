const mongoose = require("mongoose");
const { mongodbURL } = require("../secret");

const connectDB= async (option={})=>{
    try {
        await mongoose.connect(mongodbURL,option);
        console.log("Connected to DB")

        mongoose.connection.on('error',(error)=>{
            console.error("DB connection failed ",error);
        })
    } catch (error) {
            console.error("Could not connect to DB",error.toString());
    }
}


module.exports= connectDB;