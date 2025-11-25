import express from "express";
import Post from "../models/Post.js";
import { auth } from "../middleware/auth.js";
import { upload } from "../middleware/upload.js";

const router = express.Router();

// Create post
router.post("/", auth, upload.single("image"), async (req, res) => {
  try {
    const { content } = req.body;
    const post = new Post({
      user: req.userId,
      content,
      image: req.file ? `/uploads/${req.file.filename}` : undefined,
    });

    await post.save();
    await post.populate("user", "firstName lastName profilePicture");
    res.status(201).json(post);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
});

// Get feed posts
router.get("/feed", auth, async (req, res) => {
  try {
    const posts = await Post.find()
      .populate("user", "firstName lastName profilePicture")
      .populate("comments.user", "firstName lastName profilePicture")
      .sort({ createdAt: -1 })
      .limit(50);

    res.json(posts);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
});

// Like post
router.post("/:id/like", auth, async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);

    if (!post) {
      return res.status(404).json({ message: "Post not found" });
    }

    const likeIndex = post.likes.indexOf(req.userId);

    if (likeIndex === -1) {
      post.likes.push(req.userId);
    } else {
      post.likes.splice(likeIndex, 1);
    }

    await post.save();
    res.json(post);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
});

// Add comment
router.post("/:id/comment", auth, async (req, res) => {
  try {
    const { text } = req.body;
    const post = await Post.findById(req.params.id);

    if (!post) {
      return res.status(404).json({ message: "Post not found" });
    }

    post.comments.push({ user: req.userId, text });
    await post.save();
    await post.populate("comments.user", "firstName lastName profilePicture");

    res.json(post);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
});

export default router;
