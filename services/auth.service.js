const User = require("../models/User");

const registerUser = async (userData) => {
  // Check if the email already exists
  const existingUser = await User.findOne({ email: userData.email });

  if (existingUser) {
    throw new Error("Email already exists");
  }

  // Create new user
  const user = await User.create({
    fullName: userData.fullName,
    email: userData.email,
    password: userData.password,
  });

  return user;
};

module.exports = {
  registerUser,
};
