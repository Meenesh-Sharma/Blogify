import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import morgan from "morgan";
import connectDB from "./config/db.js";

import userRoutes from "./routes/user.js";
import articleRoutes from "./routes/article.js";
import likeRoutes from "./routes/like.js";
import saveRoutes from "./routes/save.js";
import followRoutes from "./routes/follow.js";
import searchRoutes from "./routes/search.js";


dotenv.config();
connectDB();

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

if (process.env.NODE_ENV === "development") {
  app.use(morgan("dev"));
}

app.use("/api/users", userRoutes);
app.use("/api/articles", articleRoutes);
app.use("/api/likes", likeRoutes);
app.use("/api/saves", saveRoutes);
app.use("/api/follows", followRoutes);
app.use("/api", searchRoutes);

const PORT = process.env.PORT;
app.listen(PORT, () =>
  console.log(` Server running on port ${PORT}`)
);
