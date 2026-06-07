/**
 * components/ConfirmModal.jsx
 *
 * Accessible confirmation dialog for destructive actions.
 * Rendered at the App level so it overlays everything.
 *
 * Props:
 *  - title     : heading text
 *  - message   : body text
 *  - onConfirm : async callback
 *  - onCancel  : callback to close
 */

import { useState } from "react";

export default function ConfirmModal({ title, message, onConfirm, onCancel }) {
  const [loading, setLoading] = useState(false);

  async function handleConfirm() {
    setLoading(true);
    try { await onConfirm(); } finally { setLoading(false); }
  }

  return (
    // Backdrop
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-ink-950/40 backdrop-blur-sm animate-fade-in"
      onClick={onCancel}
    >
      {/* Modal box — stop click propagation so backdrop click doesn't fire twice */}
      <div
        className="bg-white rounded-2xl shadow-2xl border border-ink-100 w-full max-w-sm mx-4 p-6 animate-scale-in"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="text-3xl mb-3">🗑️</div>
        <h2 className="font-display text-lg font-semibold text-ink-900 mb-1">{title}</h2>
        <p className="text-sm text-ink-400 mb-6">{message}</p>

        <div className="flex justify-end gap-2">
          <button onClick={onCancel} className="btn-ghost">Cancel</button>
          <button onClick={handleConfirm} disabled={loading} className="btn-danger">
            {loading ? "Deleting…" : "Delete"}
          </button>
        </div>
      </div>
    </div>
  );
}
