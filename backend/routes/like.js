import express from "express";
import { toggleLike, getLikedArticles } from "../controllers/Like.js";
import authMiddleware from "../middleware/auth.js";

const router = express.Router();

router.post("/:articleId", authMiddleware, toggleLike);
router.get("/", authMiddleware, getLikedArticles);

export default router;
