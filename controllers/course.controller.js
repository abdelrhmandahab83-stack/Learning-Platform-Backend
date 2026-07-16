const {
  getCourses,
  addCourse,
  deleteCourse,
  enrollCourse,
  getMyCourses,
} = require("../services/course.service");

// Get All Courses
const getAllCourses = async (req, res, next) => {
  try {
    const courses = await getCourses();

    res.status(200).json({
      success: true,
      data: courses,
    });
  } catch (error) {
    next(error);
  }
};

// Create Course
const createCourse = async (req, res, next) => {
  try {
    const course = await addCourse(req.body);

    res.status(201).json({
      success: true,
      data: course,
    });
  } catch (error) {
    next(error);
  }
};

// Delete Course
const removeCourse = async (req, res, next) => {
  try {
    await deleteCourse(req.params.id);

    res.status(200).json({
      success: true,
      message: "Course Deleted Successfully",
    });
  } catch (error) {
    next(error);
  }
};

// Enroll Student
const enroll = async (req, res, next) => {
  try {
    await enrollCourse(req.user._id, req.params.id);

    res.status(200).json({
      success: true,
      message: "Enrolled Successfully",
    });
  } catch (error) {
    next(error);
  }
};

// My Courses
const myCourses = async (req, res, next) => {
  try {
    const courses = await getMyCourses(req.user._id);

    res.status(200).json({
      success: true,
      data: courses,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getAllCourses,
  createCourse,
  removeCourse,
  enroll,
  myCourses,
};
