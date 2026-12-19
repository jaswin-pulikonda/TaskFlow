// ---------------------------------------------------------------
// models/Task.js — defines what a "task" looks like in MongoDB.
// ---------------------------------------------------------------

const mongoose = require("mongoose");

// The schema tells MongoDB which fields a task has, their types,
// and any constraints (like "title is required").
const taskSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Title is required"], // every task must have a title
      trim: true, // removes accidental whitespace from both ends
    },
    description: {
      type: String,
      default: "", // optional; empty string if not provided
    },
    priority: {
      type: String,
      enum: ["High", "Medium", "Low"], // only these three values are allowed
      default: "Medium",               // if not specified, use Medium
    },
    status: {
      type: String,
      enum: ["pending", "completed"], // a task is either pending or done
      default: "pending",             // new tasks start as pending
    },
    dueDate: {
      type: Date, // the date the task should be finished by (optional)
    },
  },
  {
    timestamps: true, // automatically adds createdAt and updatedAt fields
  }
);

// Turn the schema into a model we can use to read/write tasks.
module.exports = mongoose.model("Task", taskSchema);
