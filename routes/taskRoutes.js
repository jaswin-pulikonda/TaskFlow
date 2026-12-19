
const express = require("express");
const mongoose = require("mongoose");
const Task = require("../models/Task");

const router = express.Router();

const allowedPriorities = ["High", "Medium", "Low"];
const allowedStatuses = ["pending", "completed"];

const validateTaskData = (data, isUpdate = false) => {
  const errors = [];

  if (!isUpdate || Object.prototype.hasOwnProperty.call(data, "title")) {
    if (typeof data.title !== "string" || !data.title.trim()) {
      errors.push("Title is required and cannot be empty.");
    }
  }

  if (
    data.priority !== undefined &&
    !allowedPriorities.includes(data.priority)
  ) {
    errors.push("Priority must be High, Medium, or Low.");
  }

  if (
    data.status !== undefined &&
    !allowedStatuses.includes(data.status)
  ) {
    errors.push("Status must be pending or completed.");
  }

  if (
    data.description !== undefined &&
    typeof data.description !== "string"
  ) {
    errors.push("Description must be a string.");
  }

  if (
    data.dueDate !== undefined &&
    data.dueDate !== null &&
    (typeof data.dueDate !== "string" ||
      Number.isNaN(Date.parse(data.dueDate)))
  ) {
    errors.push("Please provide a valid due date.");
  }

  return errors;
};

const getAllowedFields = (data) => {
  const allowedFields = ["title", "description", "priority", "status", "dueDate"];
  const filteredData = {};

  allowedFields.forEach((field) => {
    if (Object.prototype.hasOwnProperty.call(data, field)) {
      filteredData[field] = data[field];
    }
  });

  return filteredData;
};

// GET all tasks with optional filters
router.get("/", async (req, res) => {
  try {
    const { status, priority } = req.query;
    const filters = {};

    if (status !== undefined) {
      if (!allowedStatuses.includes(status)) {
        return res.status(400).json({
          message: "Invalid status filter.",
        });
      }
      filters.status = status;
    }

    if (priority !== undefined) {
      if (!allowedPriorities.includes(priority)) {
        return res.status(400).json({
          message: "Invalid priority filter.",
        });
      }
      filters.priority = priority;
    }

    const tasks = await Task.find(filters).sort({ createdAt: -1 });

    res.status(200).json(tasks);
  } catch (error) {
    res.status(500).json({
      message: "Unable to fetch tasks.",
    });
  }
});

// GET a single task
router.get("/:id", async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({
        message: "Invalid task ID.",
      });
    }

    const task = await Task.findById(id);

    if (!task) {
      return res.status(404).json({
        message: "Task not found.",
      });
    }

    res.status(200).json(task);
  } catch (error) {
    res.status(500).json({
      message: "Unable to fetch task.",
    });
  }
});

// CREATE a new task
router.post("/", async (req, res) => {
  try {
    const errors = validateTaskData(req.body);

    if (errors.length > 0) {
      return res.status(400).json({
        message: errors[0],
        errors,
      });
    }

    const taskData = getAllowedFields(req.body);
    const task = new Task(taskData);

    await task.save();

    res.status(201).json(task);
  } catch (error) {
    if (error.name === "ValidationError") {
      return res.status(400).json({
        message: "Task validation failed.",
      });
    }

    res.status(500).json({
      message: "Unable to create task.",
    });
  }
});

// UPDATE a task
router.put("/:id", async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({
        message: "Invalid task ID.",
      });
    }

    const errors = validateTaskData(req.body, true);

    if (errors.length > 0) {
      return res.status(400).json({
        message: errors[0],
        errors,
      });
    }

    const taskData = getAllowedFields(req.body);

    if (Object.keys(taskData).length === 0) {
      return res.status(400).json({
        message: "No valid fields provided for update.",
      });
    }

    const updatedTask = await Task.findByIdAndUpdate(
      id,
      taskData,
      {
        new: true,
        runValidators: true,
      }
    );

    if (!updatedTask) {
      return res.status(404).json({
        message: "Task not found.",
      });
    }

    res.status(200).json(updatedTask);
  } catch (error) {
    if (error.name === "ValidationError" || error.name === "CastError") {
      return res.status(400).json({
        message: "Invalid task data.",
      });
    }

    res.status(500).json({
      message: "Unable to update task.",
    });
  }
});

// DELETE a task
router.delete("/:id", async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({
        message: "Invalid task ID.",
      });
    }

    const deletedTask = await Task.findByIdAndDelete(id);

    if (!deletedTask) {
      return res.status(404).json({
        message: "Task not found.",
      });
    }

    res.status(200).json({
      message: "Task deleted successfully.",
    });
  } catch (error) {
    res.status(500).json({
      message: "Unable to delete task.",
    });
  }
});

module.exports = router;
