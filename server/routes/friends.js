import express from "express";
import FriendRequest from "../models/FriendRequest.js";
import User from "../models/User.js";
import { auth } from "../middleware/auth.js";

const router = express.Router();

// Send friend request
router.post("/request", auth, async (req, res) => {
  try {
    const { receiverId } = req.body;

    const existing = await FriendRequest.findOne({
      sender: req.userId,
      receiver: receiverId,
      status: "pending",
    });

    if (existing) {
      return res.status(400).json({ message: "Friend request already sent" });
    }

    const friendRequest = new FriendRequest({
      sender: req.userId,
      receiver: receiverId,
    });

    await friendRequest.save();
    res.status(201).json(friendRequest);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
});

// Get pending friend requests
router.get("/requests", auth, async (req, res) => {
  try {
    const requests = await FriendRequest.find({
      receiver: req.userId,
      status: "pending",
    }).populate("sender", "firstName lastName profilePicture");

    res.json(requests);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
});

// Accept/Reject friend request
router.put("/request/:id", auth, async (req, res) => {
  try {
    const { status } = req.body; // 'accepted' or 'rejected'
    const friendRequest = await FriendRequest.findById(req.params.id);

    if (!friendRequest) {
      return res.status(404).json({ message: "Friend request not found" });
    }

    friendRequest.status = status;
    await friendRequest.save();

    if (status === "accepted") {
      await User.findByIdAndUpdate(friendRequest.sender, {
        $push: { friends: friendRequest.receiver },
      });
      await User.findByIdAndUpdate(friendRequest.receiver, {
        $push: { friends: friendRequest.sender },
      });
    }

    res.json(friendRequest);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
});

export default router;
