
import Article from "../model/Article.js";
import Save from "../model/Save.js";
import Like from "../model/Like.js";

/* ---------------- CREATE ---------------- */
export const createArticle = async (req, res) => {
  const article = await Article.create({
    ...req.body,
    author: req.user._id,
  });

  res.status(201).json(article);
};

/* ---------------- GET ALL (pagination) ---------------- */
export const getAllArticles = async (req, res) => {
  const page = Number(req.query.page) || 1;
  const limit = 6;
  const skip = (page - 1) * limit;

  const total = await Article.countDocuments();

  const articles = await Article.find()
    .populate("author", "firstName lastName username avatar") //  FIXED
    .sort({ createdAt: -1 })
    .skip(skip)
    .limit(limit);

  res.json({
    articles,
    totalPages: Math.ceil(total / limit),
    currentPage: page,
  });
};

/* ---------------- GET SINGLE ---------------- */
export const getArticleById = async (req, res) => {
  const article = await Article.findById(req.params.id)
    .populate("author", "firstName lastName username avatar"); //  FIXED

  if (!article) return res.status(404).json({ message: "Not found" });

  res.json(article);
};

/* ---------------- UPDATE ---------------- */
export const updateArticle = async (req, res) => {
  const article = await Article.findById(req.params.id);

  if (!article) return res.status(404).json({ message: "Not found" });

  if (!article.author.equals(req.user._id)) {
    return res.status(403).json({ message: "Unauthorized" });
  }

  Object.assign(article, req.body);
  await article.save();

  // return updated with author info
  const updated = await Article.findById(article._id)
    .populate("author", "firstName lastName username avatar"); // 

  res.json(updated);
};

/* ---------------- DELETE ---------------- */
export const deleteArticle = async (req, res) => {
  await Article.findByIdAndDelete(req.params.id);
  res.json({ message: "Article deleted" });
};

/* ---------------- GET MY ARTICLES ---------------- */
export const getMyArticles = async (req, res) => {
  try {
    const userId = req.user._id;

    //  Populate author here
    const articles = await Article.find({ author: userId })
      .populate("author", "firstName lastName username avatar") //  FIXED
      .sort({ createdAt: -1 });

    const saves = await Save.find({ user: userId });
    const likes = await Like.find({ user: userId });

    const savedIds = saves.map((s) => s.article.toString());
    const likedIds = likes.map((l) => l.article.toString());

    const updatedArticles = articles.map((article) => ({
      ...article.toObject(),
      saved: savedIds.includes(article._id.toString()),
      liked: likedIds.includes(article._id.toString()),
    }));

    res.json(updatedArticles);
  } catch (error) {
    console.error("Get my articles error:", error);
    res.status(500).json({ message: "Server error" });
  }
};

export const getArticlesByUser = async (req, res) => {
  try {
    const userId = req.params.id;
    const articles = await Article.find({ author: userId });
    res.json(articles);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};