import React, { useState, useEffect } from "react";
import api from "../api/axios";

const TaskManager = ({ onLogout }) => {
  const [tasks, setTasks] = useState([]);

  const fetchTasks = async () => {
    try {
      const res = await api.get("/tasks");
      setTasks(res.data.tasks || res.data || []);
    } catch (err) {
      console.error("Failed to fetch tasks:", err);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const newTask = {
      name: formData.get("name"),
      desc: formData.get("desc"),
      priority: formData.get("priority"),
      category: formData.get("category"),
      dueDate: formData.get("dueDate") || undefined,
    };

    try {
      const res = await api.post("/task", newTask);
      const created = res.data.task || res.data.data || res.data;

      if (created && created._id && created.name) {
        setTasks((prev) => [created, ...prev]);
      } else {
        await fetchTasks();
      }
      e.target.reset();
    } catch (err) {
      console.error("Failed to create task:", err);
    }
  };

  const handleDelete = async (id) => {
    try {
      await api.delete(`/task/${id}`);
      setTasks((prev) => prev.filter((task) => task._id !== id));
    } catch (err) {
      console.error("Failed to delete task:", err);
    }
  };

  return (
    <div className="w-full max-w-5xl mx-auto px-4 py-6">
      <div className="flex items-center justify-between mb-5">
        <h1 className="text-2xl font-bold text-purple-600">Task Manager</h1>
        <button
          type="button"
          onClick={onLogout}
          className="text-sm bg-gray-200 hover:bg-gray-300 text-gray-800 px-3 py-1.5 rounded-md"
        >
          Logout
        </button>
      </div>

      <form
        onSubmit={handleSubmit}
        className="bg-gray-100 p-5 rounded-lg shadow-sm grid grid-cols-1 md:grid-cols-12 gap-4 items-end mb-6"
      >
        <div className="md:col-span-5 flex flex-col gap-1">
          <label htmlFor="name" className="text-sm font-medium text-gray-700">
            Task Name
          </label>
          <input
            id="name"
            name="name"
            type="text"
            required
            minLength={3}
            maxLength={50}
            placeholder="Enter task name"
            className="bg-white border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-purple-500"
          />
        </div>

        <div className="md:col-span-3 flex flex-col gap-1">
          <label
            htmlFor="priority"
            className="text-sm font-medium text-gray-700"
          >
            Priority
          </label>
          <select
            id="priority"
            name="priority"
            defaultValue="low"
            className="bg-white border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-purple-500"
          >
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </select>
        </div>

        <div className="md:col-span-2 flex flex-col gap-1">
          <label
            htmlFor="category"
            className="text-sm font-medium text-gray-700"
          >
            Category
          </label>
          <select
            id="category"
            name="category"
            defaultValue="personal"
            className="bg-white border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-purple-500"
          >
            <option value="personal">Personal</option>
            <option value="work">Work</option>
          </select>
        </div>

        <div className="md:col-span-2 flex flex-col gap-1">
          <label
            htmlFor="dueDate"
            className="text-sm font-medium text-gray-700"
          >
            Due Date
          </label>
          <input
            id="dueDate"
            name="dueDate"
            type="date"
            className="bg-white border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-purple-500"
          />
        </div>

        <div className="md:col-span-9 flex flex-col gap-1">
          <label htmlFor="desc" className="text-sm font-medium text-gray-700">
            Description
          </label>
          <input
            id="desc"
            name="desc"
            type="text"
            minLength={3}
            maxLength={200}
            placeholder="Short description (optional)"
            className="bg-white border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-purple-500"
          />
        </div>

        <button
          type="submit"
          className="md:col-span-3 bg-purple-500 hover:bg-purple-600 text-white font-medium rounded-md px-4 py-2"
        >
          Create Task
        </button>
      </form>

      {/* DISPLAY TASKS */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {tasks.map((task) => (
          <div
            key={task._id}
            className="bg-gray-100 border border-gray-200 rounded-lg p-4 flex flex-col justify-between gap-3"
          >
            <div>
              <div className="flex items-start justify-between gap-2">
                <h2 className="font-semibold text-gray-900">{task.name}</h2>
                <span className="text-xs uppercase px-2 py-0.5 rounded bg-purple-100 text-purple-700">
                  {task.priority}
                </span>
              </div>
              {task.desc && (
                <p className="text-sm text-gray-600 mt-1">{task.desc}</p>
              )}
            </div>

            <div className="flex items-center justify-between text-xs text-gray-500 pt-2 border-t border-gray-200">
              <span>{task.category}</span>
              <div className="flex items-center gap-3">
                <span>
                  {task.dueDate
                    ? new Date(task.dueDate).toLocaleDateString()
                    : "No due date"}
                </span>
                <button
                  type="button"
                  onClick={() => handleDelete(task._id)}
                  className="text-red-600 hover:text-red-700 font-medium"
                >
                  Delete
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TaskManager;