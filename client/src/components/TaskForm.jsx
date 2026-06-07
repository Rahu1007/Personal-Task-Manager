/**
 * components/TaskForm.jsx
 *
 * Reusable form for creating and editing tasks.
 * Props:
 *  - initialValues  : { title, description, dueDate } — prefilled for edit mode
 *  - onSubmit(data) : callback with form data
 *  - onCancel       : callback to close/discard
 *  - isEditing      : boolean — controls button label and header text
 *  - submitting     : boolean — disables submit while API call is in flight
 */

import { useState } from "react";

export default function TaskForm({
  initialValues = {},
  onSubmit,
  onCancel,
  isEditing = false,
  submitting = false,
}) {
  const [title, setTitle] = useState(initialValues.title || "");
  const [description, setDescription] = useState(initialValues.description || "");
  const [dueDate, setDueDate] = useState(initialValues.dueDate ? initialValues.dueDate.split("T")[0] : "");
  const [titleError, setTitleError] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    if (!title.trim()) {
      setTitleError("Title is required");
      return;
    }
    setTitleError("");
    onSubmit({ title: title.trim(), description: description.trim(), dueDate: dueDate || null });
  }

  // Today's date string for min attribute on date picker
  const todayStr = new Date().toISOString().split("T")[0];

  return (
    <form onSubmit={handleSubmit} className="space-y-4 animate-scale-in">
      <p className="font-display text-lg font-semibold text-ink-800">
        {isEditing ? "Edit Task" : "New Task"}
      </p>

      {/* Title */}
      <div>
        <label className="block text-xs font-medium text-ink-500 uppercase tracking-wider mb-1.5">
          Title <span className="text-red-500">*</span>
        </label>
        <input
          type="text"
          value={title}
          onChange={(e) => { setTitle(e.target.value); setTitleError(""); }}
          placeholder="What needs to be done?"
          className={`input-field ${titleError ? "border-red-400 ring-1 ring-red-400" : ""}`}
          autoFocus
        />
        {titleError && (
          <p className="text-red-500 text-xs mt-1">{titleError}</p>
        )}
      </div>

      {/* Description */}
      <div>
        <label className="block text-xs font-medium text-ink-500 uppercase tracking-wider mb-1.5">
          Description
        </label>
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Add details (optional)…"
          rows={3}
          className="input-field resize-none"
        />
      </div>

      {/* Due Date */}
      <div>
        <label className="block text-xs font-medium text-ink-500 uppercase tracking-wider mb-1.5">
          Due Date
        </label>
        <input
          type="date"
          value={dueDate}
          min={isEditing ? undefined : todayStr}
          onChange={(e) => setDueDate(e.target.value)}
          className="input-field"
        />
      </div>

      {/* Actions */}
      <div className="flex justify-end gap-2 pt-1">
        <button type="button" onClick={onCancel} className="btn-ghost">
          Cancel
        </button>
        <button type="submit" disabled={submitting} className="btn-primary">
          {submitting ? "Saving…" : isEditing ? "Save Changes" : "Add Task"}
        </button>
      </div>
    </form>
  );
}
