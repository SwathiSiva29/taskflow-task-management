const Task = require("../models/Task");
const mongoose = require("mongoose");

const VALID_PRIORITIES = ["Low", "Medium", "High"];
const VALID_STATUSES = ["Pending", "In Progress", "Completed"];

function validateTaskInput(body) {
  const errors = [];
  const { title, priority, status, dueDate } = body;

  // Title: required, non-empty, max 100 characters
  if (title === undefined || title === null || !String(title).trim()) {
    errors.push("Task title is required");
  } else if (String(title).trim().length > 100) {
    errors.push("Task title must not exceed 100 characters");
  }

  // Priority: must be one of the allowed values (if provided)
  if (priority !== undefined && priority !== null && !VALID_PRIORITIES.includes(priority)) {
    errors.push("Priority must be Low, Medium, or High");
  }

  // Status: must be one of the allowed values (if provided)
  if (status !== undefined && status !== null && !VALID_STATUSES.includes(status)) {
    errors.push("Status must be Pending, In Progress, or Completed");
  }

  // Due date: must be a valid date (if provided)
  if (dueDate !== undefined && dueDate !== null && dueDate !== "") {
    const parsed = new Date(dueDate);
    if (isNaN(parsed.getTime())) {
      errors.push("Due date must be a valid date");
    }
  }

  return errors;
}

function isValidObjectId(id) {
  return mongoose.Types.ObjectId.isValid(id);
}

// GET all tasks
const getTasks = async (req, res) => {
  try {
    const tasks = await Task.find().sort({ createdAt: -1 });
    return res.status(200).json(tasks);
  } catch (error) {
    console.error("GET TASKS ERROR:", error);
    return res.status(500).json({
      message: "Failed to fetch tasks",
      error: error.message
    });
  }
};

// CREATE task
const createTask = async (req, res) => {
  console.log("CREATE TASK REQUEST RECEIVED:", req.body);

  const errors = validateTaskInput(req.body);
  if (errors.length > 0) {
    return res.status(400).json({
      message: "Validation error",
      errors
    });
  }

  try {
    const { title, description, priority, status, dueDate } = req.body;

    const newTask = await Task.create({
      title: title.trim(),
      description: description || "",
      priority: priority || "Medium",
      status: status || "Pending",
      dueDate: dueDate || null
    });

    console.log("TASK CREATED SUCCESSFULLY:", newTask._id);

    return res.status(201).json(newTask);
  } catch (error) {
    console.error("CREATE TASK ERROR:", error);

    return res.status(500).json({
      message: "Failed to create task",
      error: error.message
    });
  }
};

// UPDATE task
const updateTask = async (req, res) => {
  const { id } = req.params;

  if (!isValidObjectId(id)) {
    return res.status(400).json({
      message: "Invalid task ID format"
    });
  }

  const errors = validateTaskInput(req.body);
  if (errors.length > 0) {
    return res.status(400).json({
      message: "Validation error",
      errors
    });
  }

  try {
    const updatedTask = await Task.findByIdAndUpdate(
      id,
      req.body,
      {
        new: true,
        runValidators: true
      }
    );

    if (!updatedTask) {
      return res.status(404).json({
        message: "Task not found"
      });
    }

    return res.status(200).json(updatedTask);
  } catch (error) {
    console.error("UPDATE TASK ERROR:", error);

    return res.status(500).json({
      message: "Failed to update task",
      error: error.message
    });
  }
};

// DELETE task
const deleteTask = async (req, res) => {
  const { id } = req.params;

  if (!isValidObjectId(id)) {
    return res.status(400).json({
      message: "Invalid task ID format"
    });
  }

  try {
    const deletedTask = await Task.findByIdAndDelete(id);

    if (!deletedTask) {
      return res.status(404).json({
        message: "Task not found"
      });
    }

    return res.status(200).json({
      message: "Task deleted successfully"
    });
  } catch (error) {
    console.error("DELETE TASK ERROR:", error);

    return res.status(500).json({
      message: "Failed to delete task",
      error: error.message
    });
  }
};

module.exports = {
  getTasks,
  createTask,
  updateTask,
  deleteTask
};
