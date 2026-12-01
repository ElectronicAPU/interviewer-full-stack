import { Router } from "express";
import { getProfile } from "../controllers/user.controller";
import { requireAuth } from "../middleware/require-auth";
import { apiLimiter } from "../middleware/rate-limit";

const router = Router();

router.get("/profile", apiLimiter, requireAuth, getProfile);

export default router;
