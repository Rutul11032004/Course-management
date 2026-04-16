import bcrypt from "bcrypt"
import JWT from "jsonwebtoken"
import User from "../Models/User.js"

export const register=async(req,res)=>{
    // const {name,email,password,adminSecret}=req.body;

    try{
        const{name,email,password,adminSecret}=req.body;

        let role="user";

        if(adminSecret && adminSecret===process.env.ADMIN_SECRET){
            role="admin";
        }

        const existingUser=await User.findOne({email});
        if(existingUser){
            return res.status(400).json({message:"User already exists"});
        }
        const hashedPassword=await bcrypt.hash(password,10);
        const user=User.create({
            name,
            email,
            password:hashedPassword,
            role
        });
        res.status(201).json({message:"userCreated",user})
    }
    catch(error){
        res.status(500).json({message:"error while creating User",error})
    }
}
export const login=async(req,res)=>{
    const {email,password}=req.body;

    try{
        const user=await User.findOne({email});
        if(!user){
            return res.status(404).json({message:"User not found"});
        }
        const isPasswordValid=await bcrypt.compare(password,user.password);
        if(!isPasswordValid){
            return res.status(400).json({message:"Invalid password"});
        }
        const token=JWT.sign({id:user._id,role:user.role},process.env.JWT_SECRET,{expiresIn:"1d"});
        res.status(200).json({messaghe:"login Successful",token})
    }
    catch(error){
        res.status(500).json({message:"error while login",error});
    }
}