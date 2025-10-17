import express from "express";
import dotenv from "dotenv";
import mongoose from "mongoose";
import cors from "cors";
import cookieParser from "cookie-parser";
import Article from "./articles.model.js";

dotenv.config();

let env = {
  port: process.env.PORT,
  token: process.env.TOKEN,
  mongoURI: process.env.MONGO_URI,
  DB_name: process.env.DB_NAME
};

const post = async (req, res) => {
  try {
    let article = await Article.create({ ...req.body });
    res.status(201).json({ message: "Article has been created!", article });
  } catch (err) {
    console.log(err);
  }
};

const getArticle = async (req, res) => {
  try {
    let articles = await Article.find();
    res.status(200).json(articles);
  } catch (err) {
    console.log(err);
  }
};

const getArticleById = async (req, res) => {
  try {
    let article = await Article.findById(req.params.id);
    res.status(200).json(article);
  } catch (err) {
    console.log(err);
  }
};

const deleteArticle = async (req, res) => {
  checkIdArticle(req, res);
  try {
    let article = await Article.findByIdAndDelete(req.params.id);
    if (!article) return res.status(404).json("Article not found!");
    res.status(200).json("Article deleted");
  } catch (err) {
    console.log(err);
  }
};

const updateArticle = async (req, res) => {
  checkIdArticle(req, res);
  try {
    let article = await Article.findByIdAndUpdate(
      req.params.id,
      { $set: req.body },
      { new: true }
    );
    if (!article) return res.status(404).json("Article not found");
    res.status(200).json({ message: "Article updated", updateArticle: article });
  } catch (err) {
    console.log(err);
  }
};

const checkIdArticle = (req, res) => {
  let idLength = req.params.id.length;
  if (idLength < 24 || idLength > 24) {
    return res.status(404).json("Article not found!");
  }
};

let routerArticle = express.Router();
routerArticle.post("/add", post);
routerArticle.get("/get", getArticle);
routerArticle.get("/get/:id", getArticleById);
routerArticle.delete("/delete/:id", deleteArticle);
routerArticle.put("/update/:id", updateArticle);

let app = express();
const PORT = env.port || 8080;

mongoose
  .connect(env.mongoURI, { dbName: env.DB_name })
  .then(() => console.log("Connected to MongoDB successfully!"))
  .catch(err => console.log(err));

app.use(express.json());
app.use(cors());
app.use(cookieParser());
app.use("/api/article", routerArticle);

app.listen(PORT, () => {
  console.log(`LISTENING AT http://localhost:${PORT}`);
});