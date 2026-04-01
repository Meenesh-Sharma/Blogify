import express from "express";
import { toggleSave, getSavedArticles } from "../controllers/Save.js";
import authMiddleware from "../middleware/auth.js";

const router = express.Router();

router.post("/:articleId", authMiddleware, toggleSave);
router.get("/", authMiddleware, getSavedArticles);

export default router;
