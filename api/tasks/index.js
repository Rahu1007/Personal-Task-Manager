/**
 * api/tasks/index.js — Vercel Serverless Function
 *
 * Handles:
 *   GET  /api/tasks   → Fetch all tasks (sorted newest first)
 *   POST /api/tasks   → Create a new task
 */

import { v4 as uuidv4 } from "uuid";
import { getTasksCollection } from "../../lib/mongodb.js";

export default async function handler(req, res) {
  // CORS headers
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");

  if (req.method === "OPTIONS") return res.status(200).end();

  try {
    const collection = await getTasksCollection();

    // ── GET /api/tasks ────────────────────────────────────────────────────────
    if (req.method === "GET") {
      const tasks = await collection
        .find({})
        .sort({ createdAt: -1 })
        .toArray();
      return res.status(200).json(tasks);
    }

    // ── POST /api/tasks ───────────────────────────────────────────────────────
    if (req.method === "POST") {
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

      await collection.insertOne(newTask);

      // Remove MongoDB's internal _id before responding
      const { _id, ...taskWithoutMongoId } = newTask;
      return res.status(201).json(taskWithoutMongoId);
    }

    return res.status(405).json({ error: `Method ${req.method} not allowed` });
  } catch (err) {
    console.error("[API /api/tasks]", err);
    return res.status(500).json({ error: "Internal Server Error" });
  }
}
