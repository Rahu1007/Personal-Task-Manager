/**
 * components/TaskCard.jsx
 *
 * Renders a single task. Features:
 *  - Checkbox to toggle complete/incomplete
 *  - Title with strikethrough when completed
 *  - Description snippet
 *  - Due date badge (with overdue highlight)
 *  - Edit and Delete action buttons
 *  - Overdue left-border accent via CSS class
 */

import { useState } from "react";
import { isOverdue, formatDate, relativeDue } from "../utils/date.js";
import TaskForm from "./TaskForm.jsx";

export default function TaskCard({ task, onToggle, onEdit, onDelete }) {
  const [editing, setEditing] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [toggling, setToggling] = useState(false);

  const overdue = !task.completed && isOverdue(task.dueDate);
  const dueLbl = relativeDue(task.dueDate);

  async function handleToggle() {
    setToggling(true);
    try { await onToggle(task.id); } finally { setToggling(false); }
  }

  async function handleEdit(payload) {
    setSubmitting(true);
    try {
      await onEdit(task.id, payload);
      setEditing(false);
    } finally {
      setSubmitting(false);
    }
  }

  if (editing) {
    return (
      <div className="task-card animate-scale-in">
        <TaskForm
          initialValues={task}
          onSubmit={handleEdit}
          onCancel={() => setEditing(false)}
          isEditing
          submitting={submitting}
        />
      </div>
    );
  }

  return (
    <div className={`task-card animate-slide-up ${overdue ? "overdue-card" : ""}`}>
      <div className="flex items-start gap-3">
        {/* Checkbox */}
        <div className="mt-0.5">
          <input
            type="checkbox"
            checked={task.completed}
            onChange={handleToggle}
            disabled={toggling}
            aria-label={`Mark "${task.title}" as ${task.completed ? "incomplete" : "complete"}`}
          />
        </div>

        {/* Content */}
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2">
            <h3
              className={`font-body font-medium text-sm leading-snug break-words ${
                task.completed
                  ? "line-through text-ink-300"
                  : "text-ink-800"
              }`}
            >
              {task.title}
            </h3>

            {/* Actions */}
            <div className="flex items-center gap-1 flex-shrink-0 opacity-0 group-hover:opacity-100 transition-opacity" style={{ opacity: 1 }}>
              <button
                onClick={() => setEditing(true)}
                className="p-1.5 rounded-lg text-ink-300 hover:text-ink-600 hover:bg-ink-50 transition-all"
                title="Edit task"
                aria-label="Edit task"
              >
                ✏️
              </button>
              <button
                onClick={() => onDelete(task.id, task.title)}
                className="p-1.5 rounded-lg text-ink-300 hover:text-red-500 hover:bg-red-50 transition-all"
                title="Delete task"
                aria-label="Delete task"
              >
                🗑️
              </button>
            </div>
          </div>

          {task.description && (
            <p className={`text-xs mt-1 leading-relaxed line-clamp-2 ${task.completed ? "text-ink-300" : "text-ink-400"}`}>
              {task.description}
            </p>
          )}

          {/* Footer: date badge + created */}
          <div className="flex items-center gap-2 mt-2 flex-wrap">
            {task.dueDate && (
              <span
                className={`inline-flex items-center gap-1 text-xs font-mono px-2 py-0.5 rounded-full border font-medium
                  ${overdue
                    ? "bg-red-50 border-red-200 text-red-600"
                    : task.completed
                    ? "bg-ink-50 border-ink-200 text-ink-300 line-through"
                    : "bg-amber-50 border-amber-200 text-amber-700"
                  }`}
              >
                {overdue ? "⚠️" : "📅"} {dueLbl}
              </span>
            )}
            <span className="text-ink-300 text-xs font-mono">
              {new Date(task.createdAt).toLocaleDateString("en-IN", { day: "numeric", month: "short" })}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
