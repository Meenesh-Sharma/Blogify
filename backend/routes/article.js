import express from "express";
import {
  createArticle,
  getAllArticles,
  getArticleById,
  updateArticle,
  getArticlesByUser,
  deleteArticle,
  getMyArticles,
} from "../controllers/Article.js";
import { protect } from "../middleware/auth.js";

const router = express.Router();



//  Logged-in user's articles
router.get("/my-articles", protect, getMyArticles);

//  Create article
router.post("/", protect, createArticle);

// Update article (owner only – already handled in controller)
router.put("/:id", protect, updateArticle);

//  Delete article
router.delete("/:id", protect, deleteArticle);



// All articles (pagination)
router.get("/", getAllArticles);

//  Single article
router.get("/:id", getArticleById);

router.get("/user/:id", getArticlesByUser);

export default router;
