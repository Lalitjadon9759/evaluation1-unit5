const express = require("express");
const ReviewModel = require("../models/review.model");

const reviewRouter = express.Router();

reviewRouter.post("/add-review",async(req,res)=>{
    try{
        const review=await ReviewModel.create(req.body);
        res.status(201).json({msg:"Review added",review});
    }catch(error){
        res.status(500).json({msg:"Something went wrong while adding review",error});
    }
});

reviewRouter.get("/restro/:restroId", async(req,res)=>{
    try{
        const {restroId}=req.params;
        const reviews=await ReviewModel.find({restro:restroId }).populate("restro");
        res.status(200).json({msg:"Reviews fetched",reviews});
    }catch(error){
        res.status(500).json({msg:"Something went wrong while fetching reviews",error});
    }
});

reviewRouter.delete("/delete-review/:reviewId", async(req,res)=>{
    try {
        const {reviewId}=req.params;
        await ReviewModel.findByIdAndDelete(reviewId);
        res.status(200).json({msg:"Review deleted successfully"});
    } catch(error){
        res.status(500).json({msg:"Something went wrong while deleting review",error});
    }
});

module.exports = reviewRouter;
