import mongoose from "mongoose";

const orderSchema=new mongoose.Schema({
    user:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User"
    },
    course:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"Course"
    },
    amount:Number,
    status:{
        type:String,
        default:"completed"}
},{timeStepms:true});

export default mongoose.model("Order",orderSchema);