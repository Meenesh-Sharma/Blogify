import Like from "../model/Like.js";
import Article from "../model/Article.js";

export const toggleLike = async (req, res) => {
  try {
    const userId = req.user._id;
    const articleId = req.params.articleId;

    const existingLike = await Like.findOne({
      user: userId,
      article: articleId,
    });

    if (existingLike) {
      await existingLike.deleteOne();

      await Article.findByIdAndUpdate(articleId, {
        $inc: { likesCount: -1 },
      });

      return res.json({
        liked: false,
      });
    }

    await Like.create({
      user: userId,
      article: articleId,
    });

    await Article.findByIdAndUpdate(articleId, {
      $inc: { likesCount: 1 },
    });

    res.json({
      liked: true,
    });

  } catch (error) {
    console.error("Like error:", error);
    res.status(500).json({
      message: "Server error",
    });
  }
};  

export const getLikedArticles = async (req, res) => {
  try {
    const likes = await Like.find({ user: req.user._id })
      .populate("article");

    const articles = likes.map((like) => like.article);

    res.json(articles);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};