import Course from "../Models/Course.js"

export const createCourse=async(req,res)=>{
    try{
        const course=await Course.create({
            ...req.body,
            createdBy:req.user.id
        });
        res.status(201).json({message:"Course Created",course})
    }
    catch(error){
        res.status(500).json({message:"Error while creating course",error})
    }
}

export const getAllCourses=async(req,res)=>{
    try{
        const courses=await Course.find().populate("createdBy","name email");
        res.status(200).json({message:"Courses fetched successfully",courses});
        res.json(courses);
    }
    catch(error){
        res.status(500).json({message:"Error while fetching courses",error})
    }
}
export const GetCourseById=async(req,res)=>{
    try{
        const course=await Course.findById(req.params.id).populate("createdBy","name email");
        if(!course){
            return res.status(404).json({message:"Course not found"});
        }
        res.json(course);   
    }
    catch(error){
        res.status(500).json({message:"Error while fetching course",error})
    }   
}


export const updateCourse=async(req,res)=>{
    try{
        const course=await Course.findById(req.params.id);
        if(!course){
            return res.status(404).json({message:"Course not found"});
        }
        if(course.createdBy.toString()!==req.user.id && req.user.role!=="admin"){
            return res.status(403).json({message:"Access denied"});
        }
        const updatedCourse=await Course.findByIdAndUpdate(
            req.params.id,req.body,{new:true}
        );
        res.json({message:"Course Updated Successfully",updatedCourse});
        res.json(updatedCourse);
    }
    catch(error){
        res.status(500).json({message:"Error while updating course",error})
    }
}


export const deleteCourse=async(req,res)=>{
    try{
         const course=await Course.findById(req.params.id);
        if(!course){
            return res.status(404).json({message:"Course not found"});
        }
        if(course.createdBy.toString()!==req.user.id && req.user.role!=="admin"){
            return res.status(403).json({message:"Access denied"});
        }
        await Course.findByIdAndDelete(req.params.id);
        res.json({message:"Course Deleted Successfully"})
    }
    catch(error){
        res.status(500).json({message:"Error while deleting course",error})
    }
}