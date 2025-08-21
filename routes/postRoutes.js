const express = require("express");
const router = express.Router();
const Post = require("../models/post");

// Post yaratish
router.post("/posts", async (req, res) => {
  try {
    const post = await Post.create({
      title: req.body.title,
      content: req.body.content,
      user: req.body.userId
    });
    res.json(post);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
