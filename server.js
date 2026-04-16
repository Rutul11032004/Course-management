import express from "express";
import cors from "cors";
import authRoutes from "./Routes/Auth_Route.js";
import courseRoutes from "./Routes/Course_Route.js"
import {connectDB} from "./config/db.js";
import dotenv from "dotenv";
import orderRoutes from "./Routes/Order_Route.js"

dotenv.config();
connectDB();



const app=express();

app.use(cors());
app.use(express.json());

app.use("/api/auth",authRoutes);
app.use("/api/courses",courseRoutes)
app.use("/api/orders",orderRoutes)

app.get("/",(req,res)=>{
    res.send("api is running");
})

const PORT=process.env.PORT 

app.listen(PORT,()=>{
    console.log('server is running ')
})