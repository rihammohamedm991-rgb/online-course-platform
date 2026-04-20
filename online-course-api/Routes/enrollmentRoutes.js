const router = require("express").Router();
const auth = require("../middleware/authMiddleware");
const Enrollment = require("../models/Enrollment");

// Enroll in course (Student only)
router.post("/", auth, async (req, res) => {
  if (req.user.role !== "student") {
    return res.status(403).json({ msg: "Only students can enroll" });
  }

  const existing = await Enrollment.findOne({
  student: req.user.id,
  course: req.body.courseId,
});

if (existing) {
  return res.status(400).json({ msg: "Already enrolled" });
}

  const enrollment = await Enrollment.create({
    student: req.user.id,
    course: req.body.courseId
  });

  res.json(enrollment);
});

module.exports = router;