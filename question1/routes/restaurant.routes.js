const express = require("express");
const Restromodel = require("../models/restaurant.model");

const restaurantRouter = express.Router();

restaurantRouter.post("/add-restro", async(req,res)=>{
    try{
        let restro = await Restromodel.create(req.body);
        res.status(201).json({msg:"Restaurant created",restaurant:restro});
    } catch(error){
        res.status(500).json({msg:"Something went wrong in post",error});
    }
});

restaurantRouter.get("/:restroId", async(req,res)=>{
    const {restroId}=req.params;
    try{
        let restro = await Restromodel.findById(restroId);
        res.status(200).json({msg:"Restaurant details",restaurant:restro});
    }catch(error){
        res.status(500).json({msg:"Something went wrong in get",error});
    }
});

restaurantRouter.patch("/update-restro/:restroId", async(req,res)=>{
    try{
        const {restroId}=req.params;
        let restro=await Restromodel.findByIdAndUpdate(restroId,req.body,{new:true});
        res.status(200).json({ msg:"Restaurant updated",restaurant: restro});
    } catch(error){
        res.status(500).json({msg:"Something went wrong in update",error});
    }
});

module.exports = restaurantRouter;
