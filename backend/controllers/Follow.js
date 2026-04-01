import Follow from "../model/Follow.js";
import User from "../model/User.js";

// Follow a user
export const followUser = async (req, res) => {
  try {
    const followerId = req.user._id;
    const followingId = req.params.userId;

    if (followerId.toString() === followingId)
      return res.status(400).json({ message: "Cannot follow yourself" });

    const existingFollow = await Follow.findOne({ follower: followerId, following: followingId });

    if (existingFollow) return res.status(400).json({ message: "Already following" });

    const newFollow = await Follow.create({ follower: followerId, following: followingId });
    res.json({ following: true, follow: newFollow });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};

// Unfollow a user
export const unfollowUser = async (req, res) => {
  try {
    const followerId = req.user._id;
    const followingId = req.params.userId;

    const existingFollow = await Follow.findOne({ follower: followerId, following: followingId });

    if (!existingFollow) return res.status(400).json({ message: "Not following" });

    await existingFollow.deleteOne();
    res.json({ following: false });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};

// Get followers list with `following` flag
export const getFollowers = async (req, res) => {
  try {
    const followers = await Follow.find({ following: req.params.userId }).populate(
      "follower",
      "firstName lastName username avatar"
    );

    const followersWithFlag = await Promise.all(
      followers.map(async (f) => {
        const isFollowing = await Follow.exists({ follower: req.user._id, following: f.follower._id });
        return { ...f.follower.toObject(), following: !!isFollowing };
      })
    );

    res.json(followersWithFlag);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};

// Get following list with `following` flag
export const getFollowing = async (req, res) => {
  try {
    const following = await Follow.find({ follower: req.params.userId }).populate(
      "following",
      "firstName lastName username avatar"
    );

    const followingWithFlag = await Promise.all(
      following.map(async (f) => {
        const isFollowing = await Follow.exists({ follower: req.user._id, following: f.following._id });
        return { ...f.following.toObject(), following: !!isFollowing };
      })
    );

    res.json(followingWithFlag);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};