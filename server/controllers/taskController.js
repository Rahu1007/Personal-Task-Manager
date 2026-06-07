/**
 * controllers/taskController.js
 *
 * Pure business-logic functions for every task operation.
 * Each function receives (req, res, next) and delegates storage to db.js.
 *
 * Endpoints handled:
 *   GET    /tasks           → getAllTasks
 *   POST   /tasks           → createTask
 *   PUT    /tasks/:id       → updateTask
 *   DELETE /tasks/:id       → deleteTask
 *   PATCH  /tasks/:id/toggle → toggleTask
 */

import { v4 as uuidv4 } from "uuid";
import { readTasks, writeTasks } from "../utils/db.js";

// ── GET /tasks ────────────────────────────────────────────────────────────────
export function getAllTasks(_req, res) {
  const tasks = readTasks();
  res.json(tasks);
}

// ── POST /tasks ───────────────────────────────────────────────────────────────
export function createTask(req, res) {
  const { title, description = "", dueDate = null } = req.body;

  if (!title || typeof title !== "string" || title.trim() === "") {
    return res.status(400).json({ error: "Title is required" });
  }

  const newTask = {
    id: uuidv4(),
    title: title.trim(),
    description: description.trim(),
    dueDate: dueDate || null,
    completed: false,
    createdAt: new Date().toISOString(),
  };

  const tasks = readTasks();
  tasks.unshift(newTask); // newest first
  writeTasks(tasks);

  res.status(201).json(newTask);
}

// ── PUT /tasks/:id ────────────────────────────────────────────────────────────
export function updateTask(req, res) {
  const { id } = req.params;
  const { title, description, dueDate, completed } = req.body;

  const tasks = readTasks();
  const index = tasks.findIndex((t) => t.id === id);

  if (index === -1) return res.status(404).json({ error: "Task not found" });

  // Only update fields that were actually sent
  if (title !== undefined) {
    if (typeof title !== "string" || title.trim() === "")
      return res.status(400).json({ error: "Title cannot be empty" });
    tasks[index].title = title.trim();
  }
  if (description !== undefined) tasks[index].description = description.trim();
  if (dueDate !== undefined) tasks[index].dueDate = dueDate || null;
  if (completed !== undefined) tasks[index].completed = Boolean(completed);

  writeTasks(tasks);
  res.json(tasks[index]);
}

// ── DELETE /tasks/:id ─────────────────────────────────────────────────────────
export function deleteTask(req, res) {
  const { id } = req.params;
  const tasks = readTasks();
  const filtered = tasks.filter((t) => t.id !== id);

  if (filtered.length === tasks.length)
    return res.status(404).json({ error: "Task not found" });

  writeTasks(filtered);
  res.json({ message: "Task deleted", id });
}

// ── PATCH /tasks/:id/toggle ───────────────────────────────────────────────────
export function toggleTask(req, res) {
  const { id } = req.params;
  const tasks = readTasks();
  const task = tasks.find((t) => t.id === id);

  if (!task) return res.status(404).json({ error: "Task not found" });

  task.completed = !task.completed;
  writeTasks(tasks);
  res.json(task);
}
