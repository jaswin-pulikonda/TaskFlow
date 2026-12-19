// ---------------------------------------------------------------
// routes/taskRoutes.js — the TaskFlow REST API endpoints.
// Each URL does one thing: create, read, update, or delete tasks.
// ---------------------------------------------------------------

const express = require("express");
const Task = require("../models/Task");

const router = express.Router();

// ---------------------------------------------------------------
// GET /api/tasks
// Returns all tasks, optionally filtered by status and/or priority.
// Example: /api/tasks?status=pending&priority=High
// ---------------------------------------------------------------
router.get("/", async (req, res) => {
  try {
    const filters = {};

    // If the client sent ?status=pending, only return pending tasks.
    if (req.query.status) {
      filters.status = req.query.status;
    }

    // If the client sent ?priority=High, only return high-priority tasks.
    if (req.query.priority) {
      filters.priority = req.query.priority;
    }

    // newest tasks first
    const tasks = await Task.find(filters).sort({ createdAt: -1 });

    res.json(tasks);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ---------------------------------------------------------------
// GET /api/tasks/:id
// Returns a single task by its ID.
// ---------------------------------------------------------------
router.get("/:id", async (req, res) => {
  try {
    const task = await Task.findById(req.params.id);

    if (!task) {
      return res.status(404).json({ error: "Task not found" });
    }

    res.json(task);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ---------------------------------------------------------------
// POST /api/tasks
// Creates a new task.
// Body example: { "title": "Buy milk", "priority": "High" }
// ---------------------------------------------------------------
router.post("/", async (req, res) => {
  try {
    const task = new Task(req.body);
    await task.save();
    // 201 = Created
    res.status(201).json(task);
  } catch (error) {
    // 400 = Bad Request (e.g. title is missing)
    res.status(400).json({ error: error.message });
  }
});

// ---------------------------------------------------------------
// PUT /api/tasks/:id
// Updates an existing task (also used for the complete/pending toggle).
// Body can contain any fields you want to change.
// ---------------------------------------------------------------
router.put("/:id", async (req, res) => {
  try {
    const task = await Task.findByIdAndUpdate(req.params.id, req.body, {
      new: true,        // return the updated document, not the old one
      runValidators: true, // re-check schema rules on update
    });

    if (!task) {
      return res.status(404).json({ error: "Task not found" });
    }

    res.json(task);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// ---------------------------------------------------------------
// DELETE /api/tasks/:id
// Deletes a task permanently.
// ---------------------------------------------------------------
router.delete("/:id", async (req, res) => {
  try {
    const task = await Task.findByIdAndDelete(req.params.id);

    if (!task) {
      return res.status(404).json({ error: "Task not found" });
    }

    res.json({ message: "Task deleted successfully" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
