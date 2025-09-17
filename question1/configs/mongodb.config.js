const mongoose = require("mongoose");

const connectToDb=async()=>{
    try {
        await mongoose.connect("mongodb://127.0.0.1:27017/restaurant");
        console.log("Connected to DB");
    } catch(err){
        console.error("Error in connecting DB:", err);
    }
};

module.exports = connectToDb;
