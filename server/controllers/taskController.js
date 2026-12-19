
const Task = require("../models/Task");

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

  try {
    const { title, description, priority, status, dueDate } = req.body;

    if (!title || !title.trim()) {
      return res.status(400).json({
        message: "Task title is required"
      });
    }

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
  try {
    const updatedTask = await Task.findByIdAndUpdate(
      req.params.id,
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
  try {
    const deletedTask = await Task.findByIdAndDelete(req.params.id);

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
