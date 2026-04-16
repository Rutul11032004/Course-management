import Order from "../Models/Order.js";
import Course from "../Models/Course.js"
import User from "../Models/User.js";

//buy course

export const buycourse = async (req,res)=>{
    const{courseId}=req.body;
    try{
        const user=await User.findById(req.user.id);
        const course=await Course.findById(courseId);
        
        if(!course){
            return res.status(404).json({message:"Course Not Found"})
        }
        if(user.parchaseCourses.includes(course._id)){
            return res.status(400).json({message:"Course already purchased"})
        }
        //create order

        const order =await Order.create({
            user:req.user.id,
            course:course._id,
            amount:course.price,
            status:"completed"
        });
    user.parchaseCourses.push(course._id);
        await user.save();
        res.status(200).json({message:"Course Purchased Successfully",order
        })
    }
    catch(error){
        res.status(500).json({message:"Error while buying course",error})
    }
}