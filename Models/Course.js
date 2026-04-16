import mongoose from "mongoose";

const courseSchema=new mongoose.Schema({
    title:String,
    description:String,
    price:Number,
    thubnail:String,
    content:[{
        title:String,
        videoUrl:String,
    }
],
    createdBy:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User"
    }
},
    {timestamps:true}
);
export default mongoose.model("Course",courseSchema)