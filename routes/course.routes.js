const express = require("express");
const router = express.Router();

const {
  getAllCourses,
  createCourse,
  removeCourse,
  enroll,
  myCourses,
} = require("../controllers/course.controller");

const protect = require("../middlewares/auth.middleware");

// Public
router.get("/", getAllCourses);

// Admin
router.post("/", createCourse);
router.delete("/:id", removeCourse);

// Student
router.post("/:id/enroll", protect, enroll);
router.get("/my-courses", protect, myCourses);

module.exports = router;
