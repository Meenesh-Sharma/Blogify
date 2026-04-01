import express from "express";
import {
  getProfile,
  updateProfile,
   register,
   getProfileById,
   getUserProfile,
  login,
  getMe,
} from "../controllers/User.js";
import authMiddleware from "../middleware/auth.js";

import { protect } from "../middleware/auth.js";

const router = express.Router();



router.get("/profile", authMiddleware, getProfile);
router.put("/profile", authMiddleware, updateProfile);
router.get("/:id/profile", getProfileById);





router.post("/register", register);
router.post("/login", login);
router.get("/me", authMiddleware, getMe);
router.get("/:userId", protect, getUserProfile);

export default router;
