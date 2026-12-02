import { Router } from "express";
import * as mediaController from "../controllers/media.controller.js";
import { apiLimiter } from "../middleware/rate-limit.js";
import { requireAuth } from "../middleware/require-auth.js";
import { uploadMedias } from "../middleware/upload.js";

const router = Router();

router.post("/add", apiLimiter, requireAuth, uploadMedias, mediaController.addMedias);

export default router;
