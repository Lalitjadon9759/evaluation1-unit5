const mongoose = require("mongoose");

const reviewSchema = new mongoose.Schema({
    text:{type: String, required: true },
    rating:{type: Number, min: 1, max: 5 },
    restro:{type: mongoose.Schema.Types.ObjectId, ref: "Restaurant", required:true}
});

const ReviewModel=mongoose.model("Review",reviewSchema);

module.exports=ReviewModel;
