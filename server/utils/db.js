/**
 * utils/db.js — JSON file persistence layer
 *
 * Abstracts away all file I/O so controllers never touch `fs` directly.
 * Uses a synchronous read-on-demand + write pattern suitable for a local dev
 * or small-scale deployment. For production scale, swap with a real DB.
 */

import { readFileSync, writeFileSync, existsSync } from "fs";
import { fileURLToPath } from "url";
import { dirname, join } from "path";

const __dirname = dirname(fileURLToPath(import.meta.url));
const DB_PATH = join(__dirname, "..", "data", "tasks.json");
const DATA_DIR = join(__dirname, "..", "data");

// Ensure the data directory and file exist on first boot
import { mkdirSync } from "fs";
if (!existsSync(DATA_DIR)) mkdirSync(DATA_DIR, { recursive: true });
if (!existsSync(DB_PATH)) writeFileSync(DB_PATH, JSON.stringify([]), "utf-8");

/** Read all tasks from the JSON file. Returns an array. */
export function readTasks() {
  try {
    const raw = readFileSync(DB_PATH, "utf-8");
    return JSON.parse(raw);
  } catch {
    return [];
  }
}

/** Overwrite the JSON file with the provided tasks array. */
export function writeTasks(tasks) {
  writeFileSync(DB_PATH, JSON.stringify(tasks, null, 2), "utf-8");
}
