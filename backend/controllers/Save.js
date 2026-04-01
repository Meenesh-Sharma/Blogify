import Save from "../model/Save.js";
import Article from "../model/Article.js";

export const toggleSave = async (req, res) => {
  try {
    const userId = req.user._id;
    const articleId = req.params.articleId;

    const existingSave = await Save.findOne({
      user: userId,
      article: articleId,
    });

    if (existingSave) {
      await existingSave.deleteOne();

      await Article.findByIdAndUpdate(articleId, {
        $inc: { savesCount: -1 },
      });

      return res.json({
        saved: false,
      });
    }

    await Save.create({
      user: userId,
      article: articleId,
    });

    await Article.findByIdAndUpdate(articleId, {
      $inc: { savesCount: 1 },
    });

    res.json({
      saved: true,
    });

  } catch (error) {
    console.error("Save error:", error);
    res.status(500).json({
      message: "Server error",
    });
  }
};

export const getSavedArticles = async (req, res) => {
  try {
    const saves = await Save.find({ user: req.user._id })
      .populate("article");

    const articles = saves.map((save) => save.article);

    res.json(articles);
  } catch (error) {
    console.error("Fetch saves error:", error);
    res.status(500).json({ message: "Server error" });
  }
};