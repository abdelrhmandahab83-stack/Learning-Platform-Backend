const { registerUser } = require("../services/auth.service");
const { loginUser } = require("../services/login.service");

// Register
const register = async (req, res, next) => {
  try {
    const user = await registerUser(req.body);

    const responseUser = user.toObject();
    delete responseUser.password;

    res.status(201).json({
      success: true,
      message: "User registered successfully",
      data: responseUser,
    });
  } catch (error) {
    console.log("========== ERROR ==========");
    console.log(error);
    console.log(error.stack);
    console.log("===========================");

    next(error);
  }
};

// Login
const login = async (req, res, next) => {
  try {
    const { email, password, adminCode } = req.body;

    const data = await loginUser(email, password, adminCode);

    res.status(200).json({
      success: true,
      message: "Login successful",
      data,
    });
  } catch (error) {
    console.log("========== ERROR ==========");
    console.log(error);
    console.log(error.stack);
    console.log("===========================");

    next(error);
  }
};

// Profile
const getProfile = async (req, res) => {
  res.status(200).json({
    success: true,
    data: req.user,
  });
};

module.exports = {
  register,
  login,
  getProfile,
};
