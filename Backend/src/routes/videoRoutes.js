const express = require("express");
const router = express.Router();

const authMiddleware = require("../middlewares/authMiddleware");

const {
    createVideo,
    getAllVideos,
    getVideoById,
    likeVideo,
    addComment,
    bookmarkVideo,
    getComments,
} = require("../controllers/videoController");

// Video CRUD
router.post("/", authMiddleware, createVideo);
router.get("/", getAllVideos);
router.get("/:id", getVideoById);

// Likes
router.post("/:id/like", authMiddleware, likeVideo);

// Comments
router.post("/:id/comment", authMiddleware, addComment);
router.get("/:id/comments", getComments);

// Bookmarks
router.post("/:id/bookmark", authMiddleware, bookmarkVideo);

module.exports = router;