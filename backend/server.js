const { protect, adminOnly } = require("./middleware/authMiddleware");
const rateLimit = require("express-rate-limit");

const helmet = require("helmet");

const { errorHandler } = require("./middleware/errorMiddleware");


const taskRoutes = require("./routes/taskRoutes");

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const authRoutes = require("./routes/authRoutes");

const app = express();

app.use(cors());
app.use(express.json());

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB connected"))
  .catch((err) => console.log(err));

app.use(helmet());

const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // limit each IP to 100 requests per window
  message: {
    message: "Too many requests. Please try again later.",
  },
});

app.use("/api", apiLimiter);

app.use("/api/auth", authRoutes);

app.use(errorHandler);



app.get("/", (req, res) => {
  res.send("Task Management API running");
});

const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

app.get("/api/user/profile", protect, (req, res) => {
  res.json({
    message: "User profile accessed",
    user: req.user,
  });
});

app.get("/api/admin/dashboard", protect, adminOnly, (req, res) => {
  res.json({ message: "Admin dashboard accessed" });
});

app.use("/api/tasks", taskRoutes);
