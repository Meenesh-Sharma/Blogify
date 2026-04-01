import User from "../model/User.js";
import Article from "../model/Article.js";

export const search = async (req, res) => {
  try {
    const query = req.query.q?.trim();

    if (!query) {
      return res.json({ articles: [], users: [] });
    }

    /* ---------------- USERS ---------------- */
    const users = await User.find({
      $or: [
        { username: { $regex: query, $options: "i" } },
        { firstName: { $regex: query, $options: "i" } },
        { lastName: { $regex: query, $options: "i" } },
      ],
    });

    //  Extract user IDs
    const userIds = users.map((u) => u._id);

    /* ---------------- ARTICLES ---------------- */
    const articles = await Article.find({
      $or: [
        // search in content
        { title: { $regex: query, $options: "i" } },
        { description: { $regex: query, $options: "i" } },

        // 🔥 search by author
        { author: { $in: userIds } },
      ],
    }).populate("author", "firstName lastName username");

    res.json({ users, articles });

  } catch (err) {
    console.error("SEARCH ERROR:", err);
    res.status(500).json({ message: "Search failed" });
  }
};