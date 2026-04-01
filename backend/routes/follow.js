import express from "express";
import { followUser, unfollowUser, getFollowers, getFollowing } from "../controllers/Follow.js";
import { protect } from "../middleware/auth.js";

const router = express.Router();

router.post("/:userId/follow", protect, followUser);
router.post("/:userId/unfollow", protect, unfollowUser);
router.get("/:userId/followers", protect, getFollowers);
router.get("/:userId/following", protect, getFollowing);

export default router;