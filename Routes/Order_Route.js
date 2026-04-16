import express from "express";
import { buycourse } from "../Controllers/order_controller.js";
import { authMiddleware } from "../Middleware/auth_middleware.js";

const router=express.Router();

router.post("/buy/",authMiddleware,buycourse);

export default router;