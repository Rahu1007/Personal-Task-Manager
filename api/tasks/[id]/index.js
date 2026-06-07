/**
 * api/tasks/[id]/index.js — Vercel Serverless Function
 *
 * Handles:
 *   PUT    /api/tasks/:id  → Update a task
 *   DELETE /api/tasks/:id  → Delete a task
 */

import { getTasksCollection } from "../../../lib/mongodb.js";

export default async function handler(req, res) {
  // CORS headers
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "PUT, DELETE, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");

  if (req.method === "OPTIONS") return res.status(200).end();

  const { id } = req.query;

  try {
    const collection = await getTasksCollection();

    // ── PUT /api/tasks/:id ──────────────────────────────────────────────────
    if (req.method === "PUT") {
      const { title, description, dueDate, completed } = req.body;

      const update = {};
      if (title !== undefined) {
        if (typeof title !== "string" || title.trim() === "") {
          return res.status(400).json({ error: "Title cannot be empty" });
        }
        update.title = title.trim();
      }
      if (description !== undefined) update.description = description.trim();
      if (dueDate !== undefined) update.dueDate = dueDate || null;
      if (completed !== undefined) update.completed = Boolean(completed);

      const result = await collection.findOneAndUpdate(
        { id },
        { $set: update },
        { returnDocument: "after" }
      );

      if (!result) {
        return res.status(404).json({ error: "Task not found" });
      }

      const { _id, ...task } = result;
      return res.status(200).json(task);
    }

    // ── DELETE /api/tasks/:id ───────────────────────────────────────────────
    if (req.method === "DELETE") {
      const result = await collection.deleteOne({ id });

      if (result.deletedCount === 0) {
        return res.status(404).json({ error: "Task not found" });
      }

      return res.status(200).json({ message: "Task deleted", id });
    }

    return res.status(405).json({ error: `Method ${req.method} not allowed` });
  } catch (err) {
    console.error(`[API /api/tasks/${id}]`, err);
    return res.status(500).json({ error: "Internal Server Error" });
  }
}
