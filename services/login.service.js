const User = require("../models/User");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

const loginUser = async (email, password, adminCode) => {
  // Check if user exists
  const user = await User.findOne({ email });

  if (!user) {
    throw new Error("Invalid email or password");
  }

  return new Promise((resolve, reject) => {
    bcrypt.compare(password, user.password, (err, result) => {
      if (err) {
        return reject(new Error("Error comparing passwords"));
      }

      if (!result) {
        return reject(new Error("Invalid email or password"));
      }

      // ==========================
      // Admin Authentication
      // ==========================
      if (user.role === "admin") {
        if (!adminCode) {
          return reject(new Error("Admin code is required"));
        }

        if (adminCode !== process.env.ADMIN_CODE) {
          return reject(new Error("Invalid admin code"));
        }
      }

      // Student cannot login as admin
      if (user.role !== "admin" && adminCode) {
        return reject(new Error("You are not an admin"));
      }

      // Generate JWT
      const token = jwt.sign(
        {
          id: user._id,
          role: user.role,
        },
        process.env.JWT_SECRET,
        {
          expiresIn: process.env.JWT_EXPIRES_IN,
        },
      );

      const responseUser = user.toObject();
      delete responseUser.password;

      resolve({
        user: responseUser,
        token,
      });
    });
  });
};

module.exports = {
  loginUser,
};
