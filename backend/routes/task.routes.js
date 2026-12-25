import { Router } from "express";
import {
  createTask,
  fetchAllTasks,
  updateTask,
  deleteTask,
} from "../controllers/task.controllers.js";
import { protectRoute } from "../middlewares/protectRoute.middleware.js";

const taskRouter = Router();

// create task
taskRouter.post("/task", protectRoute, createTask);

// fetch all tasks
taskRouter.get("/tasks", protectRoute, fetchAllTasks);

// update task
taskRouter.put("/task/:id", protectRoute, updateTask);

// delete task
taskRouter.delete("/task/:id", protectRoute, deleteTask);

export default taskRouter;
