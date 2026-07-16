const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");
const courseRoutes = require("./routes/course.routes");

const connectDB = require("./config/database");
const authRoutes = require("./routes/auth.routes");
const errorHandler = require("./middlewares/error.middleware");

// Connect Database
connectDB();

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

// Routes
app.get("/test", (req, res) => {
  res.json({ message: "API Works" });
});
app.use("/api/auth", authRoutes);
app.use("/api/courses", courseRoutes);

// Error Middleware
app.use(errorHandler);

module.exports = app;
