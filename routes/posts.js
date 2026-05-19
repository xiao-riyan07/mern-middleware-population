// routes/posts.js

const express = require("express");
const router = express.Router();

const Post = require("../models/Post");

// GET all posts with population

router.get("/", async (req, res) => {
  try {
    const posts = await Post.find().populate("author", "username email");

    res.json(posts);
  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
});

module.exports = router;
