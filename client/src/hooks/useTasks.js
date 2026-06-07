/**
 * hooks/useTasks.js
 *
 * Central state management hook for the task manager.
 * Encapsulates:
 *  - tasks array
 *  - loading / error states
 *  - filter & search state
 *  - all CRUD operations (calling api.js)
 *
 * Returns everything the UI needs; components stay dumb.
 */

import { useState, useEffect, useMemo } from "react";
import { api } from "../api/tasks.js";

export function useTasks() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filter, setFilter] = useState("all"); // "all" | "active" | "completed"
  const [search, setSearch] = useState("");

  // ── Fetch all tasks on mount ───────────────────────────────────────────────
  useEffect(() => {
    (async () => {
      try {
        setLoading(true);
        const data = await api.getAll();
        setTasks(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  // ── Derived / filtered list ────────────────────────────────────────────────
  const filteredTasks = useMemo(() => {
    return tasks.filter((t) => {
      const matchFilter =
        filter === "all" ||
        (filter === "active" && !t.completed) ||
        (filter === "completed" && t.completed);

      const matchSearch = t.title.toLowerCase().includes(search.toLowerCase());

      return matchFilter && matchSearch;
    });
  }, [tasks, filter, search]);

  // ── Counts ─────────────────────────────────────────────────────────────────
  const activeCount = tasks.filter((t) => !t.completed).length;
  const completedCount = tasks.filter((t) => t.completed).length;

  // ── CRUD helpers ──────────────────────────────────────────────────────────
  async function addTask(payload) {
    const newTask = await api.create(payload);
    setTasks((prev) => [newTask, ...prev]);
    return newTask;
  }

  async function editTask(id, payload) {
    const updated = await api.update(id, payload);
    setTasks((prev) => prev.map((t) => (t.id === id ? updated : t)));
    return updated;
  }

  async function removeTask(id) {
    await api.remove(id);
    setTasks((prev) => prev.filter((t) => t.id !== id));
  }

  async function toggleTask(id) {
    const updated = await api.toggle(id);
    setTasks((prev) => prev.map((t) => (t.id === id ? updated : t)));
    return updated;
  }

  return {
    tasks,
    filteredTasks,
    loading,
    error,
    filter,
    setFilter,
    search,
    setSearch,
    activeCount,
    completedCount,
    addTask,
    editTask,
    removeTask,
    toggleTask,
  };
}
