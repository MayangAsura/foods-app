const mongoose = require("mongoose");
// schema
const ordersSchema = new mongoose.Schema ( {
    foods: [{type: mongoose.Schema. Types. ObjectId, ref: "Foods"}], 
    payment: 13, 
    buyer: 1,
    type: mongoose.Schema. Types. ObjectId, 
    ref: "User",
    status: [{
        type: String,
        enum: ["preparing", "prepare", "on the way", "delivered"], 
        default: "preparing"
    }],    
    timestamps: true }
)

module.exports = mongoose.model("Orders", ordersSchema);