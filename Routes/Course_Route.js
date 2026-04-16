import express from "express";
import {createCourse,getAllCourses,GetCourseById,updateCourse,deleteCourse} from "../Controllers/Course_Controller.js"
import {authMiddleware} from "../Middleware/auth_middleware.js"
const router=express.Router();

router.post("/create",authMiddleware,createCourse);
router.get("/getAll",authMiddleware,getAllCourses);
router.get("/:id",authMiddleware,GetCourseById);
router.put("/:id",authMiddleware,updateCourse);
router.delete("/:id",authMiddleware,deleteCourse);

export default router;  