import { Router } from "express";
import { getLandingStats } from "../controllers/landing.controller.js";

const router = Router();

// GET /api/landing/stats — real marketplace counts (public, cached 10 min)
router.get("/stats", getLandingStats);

export default router;
