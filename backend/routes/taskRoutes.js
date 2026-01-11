const mongoose = require("mongoose");

const express = require("express");
const Task = require("../models/Task");
const { protect } = require("../middleware/authMiddleware");

const router = express.Router();

// CREATE TASK
router.post("/", protect, async (req, res,next) => {
  try {
    const { title, description } = req.body;

    if (!title || title.trim().length < 3) {
      return res.status(400).json({
        message: "Title is required and must be at least 3 characters",
      });
    }

    if (description && description.length < 3) {
      return res.status(400).json({
        message: "Description must be at least 3 characters",
      });
    }

    const task = await Task.create({
      title: title.trim(),
      description: description?.trim() || "",
      user: req.user.id,
    });

    res.status(201).json({
      message: "Task created successfully",
      task,
    });
  } catch (error) {
  next(error);
}

});


// GET TASKS (User: own tasks | Admin: all tasks)
router.get("/", protect, async (req, res) => {
  try {
    let tasks;

    if (req.user.role === "admin") {
      tasks = await Task.find().populate("user", "name email");
    } else {
      tasks = await Task.find({ user: req.user.id });
    }

    res.json(tasks);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch tasks" });
  }
});


//UPDATE TASK
router.put("/:id", protect, async (req, res,next) => {
  try {
    const { title, description } = req.body;

    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
       res.status(400);
       return next(new Error("Invalid task ID"));
    }

    const task = await Task.findById(req.params.id);

    if (!task) {
      return res.status(404).json({ message: "Task not found" });
    }

    // Ownership enforcement
    if (req.user.role !== "admin" && task.user.toString() !== req.user.id) {
      return res.status(403).json({
        message: "You are not allowed to update this task",
      });
    }

    if (title && title.length < 3) {
      return res.status(400).json({
        message: "Title must be at least 3 characters",
      });
    }

    task.title = title ?? task.title;
    task.description = description ?? task.description;

    await task.save();

    res.json({ message: "Task updated successfully", task });
  } catch (error) {
     next(error);
}

});


// UPDATE TASK STATUS (Dedicated API)
router.patch("/:id/status", protect, async (req, res) => {
  try {
    const { status } = req.body;

    if (!["pending", "in-progress", "completed"].includes(status)) {
      return res.status(400).json({
        message: "Invalid status value",
      });
    }

    const task = await Task.findById(req.params.id);

    if (!task) {
      return res.status(404).json({ message: "Task not found" });
    }

    // Ownership check
    if (req.user.role !== "admin" && task.user.toString() !== req.user.id) {
      return res.status(403).json({ message: "Unauthorized access" });
    }

    task.status = status;
    await task.save();

    res.json({ message: "Status updated successfully", task });
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
});

// DELETE TASK
router.delete("/:id", protect, async (req, res) => {
  try {
    const task = await Task.findById(req.params.id);

    if (!task) {
      return res.status(404).json({ message: "Task not found" });
    }

    // User can delete only own task (admin can delete all)
    if (req.user.role !== "admin" && task.user.toString() !== req.user.id) {
      return res.status(403).json({ message: "Not authorized" });
    }

    await task.deleteOne();
    res.json({ message: "Task deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;
