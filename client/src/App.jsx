/**
 * App.jsx — root component
 *
 * Responsibilities:
 *  1. Owns the `useTasks` hook (all state lives here)
 *  2. Manages UI state: add-form visibility, confirm modal, toast
 *  3. Composes Header, Toolbar, TaskCard list, EmptyState, modals
 *  4. Passes callbacks down to child components
 *
 * Layout: single-column card centered on a parchment background.
 */

import { useState } from "react";
import { useTasks } from "./hooks/useTasks.js";

import Header from "./components/Header.jsx";
import Toolbar from "./components/Toolbar.jsx";
import TaskForm from "./components/TaskForm.jsx";
import TaskCard from "./components/TaskCard.jsx";
import EmptyState from "./components/EmptyState.jsx";
import LoadingSkeleton from "./components/LoadingSkeleton.jsx";
import ConfirmModal from "./components/ConfirmModal.jsx";
import ErrorBanner from "./components/ErrorBanner.jsx";
import Toast from "./components/Toast.jsx";

export default function App() {
  const {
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
  } = useTasks();

  // ── Local UI state ─────────────────────────────────────────────────────────
  const [showAddForm, setShowAddForm] = useState(false);
  const [addSubmitting, setAddSubmitting] = useState(false);

  // Confirm modal: { id, title } | null
  const [confirmTarget, setConfirmTarget] = useState(null);

  // Toast: { message, type } | null
  const [toast, setToast] = useState(null);

  function showToast(message, type = "success") {
    setToast({ message, type });
  }

  // ── Handlers ───────────────────────────────────────────────────────────────
  async function handleAddTask(payload) {
    setAddSubmitting(true);
    try {
      await addTask(payload);
      setShowAddForm(false);
      showToast("Task added!");
    } catch (err) {
      showToast(err.message, "error");
    } finally {
      setAddSubmitting(false);
    }
  }

  async function handleEditTask(id, payload) {
    try {
      await editTask(id, payload);
      showToast("Task updated!");
    } catch (err) {
      showToast(err.message, "error");
    }
  }

  function handleDeleteRequest(id, title) {
    setConfirmTarget({ id, title });
  }

  async function handleDeleteConfirm() {
    try {
      await removeTask(confirmTarget.id);
      setConfirmTarget(null);
      showToast("Task deleted");
    } catch (err) {
      showToast(err.message, "error");
    }
  }

  async function handleToggle(id) {
    try {
      await toggleTask(id);
    } catch (err) {
      showToast(err.message, "error");
    }
  }

  // ── Render ─────────────────────────────────────────────────────────────────
  return (
    <div className="min-h-screen py-10 px-4">
      <div className="max-w-2xl mx-auto">
        {/* ── Header ── */}
        <Header activeCount={activeCount} completedCount={completedCount} />

        {/* ── Error banner ── */}
        {error && <ErrorBanner message={error} />}

        {/* ── Add Task button / form toggle ── */}
        {!showAddForm ? (
          <button
            onClick={() => setShowAddForm(true)}
            className="btn-primary w-full sm:w-auto mb-6 flex items-center gap-2"
          >
            <span className="text-lg leading-none">+</span> New Task
          </button>
        ) : (
          <div className="bg-white border border-ink-100 rounded-xl p-5 shadow-sm mb-6">
            <TaskForm
              onSubmit={handleAddTask}
              onCancel={() => setShowAddForm(false)}
              submitting={addSubmitting}
            />
          </div>
        )}

        {/* ── Toolbar: Search + Filter ── */}
        <Toolbar
          search={search}
          onSearch={setSearch}
          filter={filter}
          onFilter={setFilter}
        />

        {/* ── Task List ── */}
        {loading ? (
          <LoadingSkeleton count={4} />
        ) : filteredTasks.length === 0 ? (
          <EmptyState filter={filter} search={search} />
        ) : (
          <ul className="space-y-3">
            {filteredTasks.map((task) => (
              <li key={task.id}>
                <TaskCard
                  task={task}
                  onToggle={handleToggle}
                  onEdit={handleEditTask}
                  onDelete={handleDeleteRequest}
                />
              </li>
            ))}
          </ul>
        )}

        {/* ── Footer ── */}
        {!loading && filteredTasks.length > 0 && (
          <p className="text-center text-xs text-ink-300 font-mono mt-8">
            {filteredTasks.length} task{filteredTasks.length !== 1 ? "s" : ""} shown
          </p>
        )}
      </div>

      {/* ── Confirm Modal ── */}
      {confirmTarget && (
        <ConfirmModal
          title="Delete Task"
          message={`Are you sure you want to delete "${confirmTarget.title}"? This cannot be undone.`}
          onConfirm={handleDeleteConfirm}
          onCancel={() => setConfirmTarget(null)}
        />
      )}

      {/* ── Toast ── */}
      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onDone={() => setToast(null)}
        />
      )}
    </div>
  );
}
