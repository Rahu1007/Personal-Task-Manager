/**
 * api/tasks/[id]/toggle.js — Vercel Serverless Function
 *
 * Handles:
 *   PATCH /api/tasks/:id/toggle → Toggle the completed status of a task
 */

import { getTasksCollection } from "../../../lib/mongodb.js";

export default async function handler(req, res) {
  // CORS headers
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "PATCH, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");

  if (req.method === "OPTIONS") return res.status(200).end();

  if (req.method !== "PATCH") {
    return res.status(405).json({ error: `Method ${req.method} not allowed` });
  }

  const { id } = req.query;

  try {
    const collection = await getTasksCollection();

    // First, read the current task to get its completed status
    const task = await collection.findOne({ id });

    if (!task) {
      return res.status(404).json({ error: "Task not found" });
    }

    // Toggle the completed flag
    const result = await collection.findOneAndUpdate(
      { id },
      { $set: { completed: !task.completed } },
      { returnDocument: "after" }
    );

    const { _id, ...updatedTask } = result;
    return res.status(200).json(updatedTask);
  } catch (err) {
    console.error(`[API /api/tasks/${id}/toggle]`, err);
    return res.status(500).json({ error: "Internal Server Error" });
  }
}
