import { Router } from "express";
import { requireAuth } from "../middleware/require-auth";
import { apiLimiter } from "../middleware/rate-limit";
import * as resumeController from "../controllers/resume.controller.js";

const router = Router();

router.post("/add-resume", apiLimiter, requireAuth, resumeController.uploadResume);
router.get("/list", apiLimiter, requireAuth, resumeController.getResumeList);
router.post("/generate-questions", apiLimiter, requireAuth, resumeController.generateResumeQuestions)

export default router;
