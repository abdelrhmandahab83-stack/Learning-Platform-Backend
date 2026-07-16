const express = require("express");
const router = express.Router();

const {
  register,
  login,
  getProfile,
} = require("../controllers/auth.controller");

const { registerValidator } = require("../validators/register.validator");
const { loginValidator } = require("../validators/login.validator");

const validate = require("../middlewares/validation.middleware");
const protect = require("../middlewares/auth.middleware");

// Register
router.post("/register", registerValidator, validate, register);

// Login
router.post("/login", loginValidator, validate, login);

// Protected Route
router.get("/profile", protect, getProfile);

module.exports = router;
