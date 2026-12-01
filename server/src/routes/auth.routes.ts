import { Router } from "express";
import * as authController from "../controllers/auth.controller.js"
import { authLimiter } from "../middleware/rate-limit.js";

const router = Router()

router.post("/register", authLimiter, authController.register)
router.post("/login", authLimiter, authController.login)

export default router