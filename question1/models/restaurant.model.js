const mongoose = require("mongoose");

const restroSchema = new mongoose.Schema({
    name:{type: String, required: true },
    cuisine:{type: String, enum:["italian","maxican","indian","chinese","others"]},
    address:{type: String, required:true },
    averageRating:{type: Number},
});

const Restromodel = mongoose.model("Restaurant", restroSchema);

module.exports = Restromodel;
