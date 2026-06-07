/**
 * routes/tasks.js
 *
 * Thin routing layer — maps HTTP methods & paths to controller functions.
 * No business logic lives here; keeps routes easy to scan at a glance.
 */

import { Router } from "express";
import {
  getAllTasks,
  createTask,
  updateTask,
  deleteTask,
  toggleTask,
} from "../controllers/taskController.js";

const router = Router();

router.get("/", getAllTasks);
router.post("/", createTask);
router.put("/:id", updateTask);
router.delete("/:id", deleteTask);
router.patch("/:id/toggle", toggleTask);

export default router;
