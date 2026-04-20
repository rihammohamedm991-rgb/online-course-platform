const router = require("express").Router();
const auth = require("../middleware/authMiddleware");
const Lesson = require("../models/Lesson");

// Create Lesson (Instructor only)
router.post("/", auth, async (req, res) => {
  if (req.user.role !== "instructor") {
    return res.status(403).json({ msg: "Not allowed" });
  }

  const lesson = await Lesson.create(req.body);
  res.json(lesson);
});

// Get Lessons by Course
router.get("/:courseId", async (req, res) => {
  const lessons = await Lesson.find({ course: req.params.courseId });
  res.json(lessons);
});
// Delete Lesson (Instructor only)
router.delete("/:id", auth, async (req, res) => {
  const lesson = await Lesson.findById(req.params.id);

  if (!lesson) {
    return res.status(404).json({ msg: "Lesson not found" });
  }

  await lesson.deleteOne();

  res.json({ msg: "Lesson deleted" });
});

module.exports = router;