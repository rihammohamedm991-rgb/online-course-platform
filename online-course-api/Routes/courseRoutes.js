const router = require("express").Router();
const auth = require("../middleware/authMiddleware");
const Course = require("../models/Course");

// Create Course (Instructor only)
router.post("/", auth, async (req, res) => {
  if (req.user.role !== "instructor") {
    return res.status(403).json({ msg: "Not allowed" });
  }

  const course = await Course.create({
    ...req.body,
    instructor: req.user.id
  });

  res.json(course);
});

// Get Courses (Pagination)
router.get("/", async (req, res) => {
  const page = req.query.page || 1;
  const limit = 5;

  const courses = await Course.find()
   .populate("instructor", "name email") 
   .skip((page - 1) * limit)
    .limit(limit);

  res.json(courses);
});

router.get("/my-courses", auth, async (req, res) => {
  try{
    const courses = await Course.find({ instructor: req.user.id })
    .populate("instructor", "name email");
    res.json(courses);
  } catch (err) {
    res.status(500).json({ msg: "Server error" });

  }});

 //search courses
router.get("/search", async (req, res) => {
  const keyword = req.query.q;

  const courses = await Course.find({
    title: { $regex: keyword, $options: "i" }
  });

  res.json(courses);
});
    //Delete Course (Instructor only)
router.delete("/:id", auth, async (req, res) => {
  const course = await Course.findById(req.params.id);

  if (!course) {
    return res.status(404).json({ msg: "Course not found" });
  }

  // لازم يكون نفس الانستراكتور
  if (course.instructor.toString() !== req.user.id) {
    return res.status(403).json({ msg: "Not allowed" });
  }

  await course.deleteOne();

  res.json({ msg: "Course deleted" });
});


module.exports = router;