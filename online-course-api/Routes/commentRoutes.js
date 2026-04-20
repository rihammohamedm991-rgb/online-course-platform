const router = require("express").Router();
const auth = require("../middleware/authMiddleware");
const Comment = require("../models/Comment");

// Add comment
router.post("/", auth, async (req, res) => {
  const comment = await Comment.create({
    text: req.body.text,
    user: req.user.id,
    lesson: req.body.lessonId
  });

  res.json(comment);
});

// Get comments for lesson
router.get("/:lessonId", async (req, res) => {
  const comments = await Comment.find({ lesson: req.params.lessonId })
    .populate("user", "name");

  res.json(comments);
});

module.exports = router;