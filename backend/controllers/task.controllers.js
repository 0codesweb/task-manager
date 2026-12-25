import Task from "../models/task.model.js";

export const createTask = async (req, res) => {
  try {
    const { name, desc, completed, priority, dueDate, category } = req.body;

    const newTask = await Task.create({
      user: req.user.id,
      name,
      desc,
      completed,
      priority,
      dueDate: dueDate || undefined,
      category,
    });

    res
      .status(201)
      .json({ success: true, message: "Task added successfully!" });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

export const fetchAllTasks = async (req, res) => {
  try {
    const tasks = await Task.find({user: req.user.id}).sort({ createdAt: -1 });
    if (tasks.length === 0)
      return res
        .status(200)
        .json({ success: true, message: "No Tasks Available!", tasks: [] });

    res.status(200).json({ success: true, tasks });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const updateTask = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, desc, completed, priority, dueDate, category } = req.body;

    const updatedData = {
      name,
      desc,
      completed,
      priority,
      dueDate: dueDate || undefined,
      category,
    };

    const task = await Task.findByIdAndUpdate(id, updatedData, {
      new: true,
      runValidators: true,
    });

    if (!task) {
      return res
        .status(404)
        .json({ success: false, message: "Task not found!" });
    }

    res.status(200).json({ success: true, task });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const deleteTask = async (req, res) => {
  try {
    const { id } = req.params;

    const task = await Task.findByIdAndDelete(id);
    if (!task)
      return res
        .status(404)
        .json({ success: false, message: "Task not found!" });

    res
      .status(200)
      .json({ success: true, message: "Task deleted successfully!" });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
