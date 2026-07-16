const Course = require("../models/Course");
const User = require("../models/User");

// Get All Courses
const getCourses = async () => {
  return await Course.find();
};

// Add Course
const addCourse = async (courseData) => {
  return await Course.create(courseData);
};

// Delete Course
const deleteCourse = async (id) => {
  return await Course.findByIdAndDelete(id);
};

// Enroll Course
const enrollCourse = async (userId, courseId) => {
  const user = await User.findById(userId);

  if (!user) {
    throw new Error("User not found");
  }

  const alreadyEnrolled = user.enrolledCourses.some(
    (id) => id.toString() === courseId,
  );

  if (alreadyEnrolled) {
    throw new Error("You already enrolled in this course");
  }

  user.enrolledCourses.push(courseId);

  await user.save();

  return user;
};

// My Courses
const getMyCourses = async (userId) => {
  const user = await User.findById(userId).populate("enrolledCourses");

  if (!user) {
    throw new Error("User not found");
  }

  return user.enrolledCourses;
};

module.exports = {
  getCourses,
  addCourse,
  deleteCourse,
  enrollCourse,
  getMyCourses,
};
