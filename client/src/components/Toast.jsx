/**
 * components/Toast.jsx
 *
 * Small slide-in notification for success/error feedback.
 * Auto-dismisses after `duration` ms.
 *
 * Props:
 *  - message  : string
 *  - type     : "success" | "error"
 *  - onDone   : called when toast should be removed
 *  - duration : ms before auto-dismiss (default 2500)
 */

import { useEffect } from "react";

export default function Toast({ message, type = "success", onDone, duration = 2500 }) {
  useEffect(() => {
    const t = setTimeout(onDone, duration);
    return () => clearTimeout(t);
  }, []);

  const styles =
    type === "success"
      ? "bg-ink-800 text-parchment"
      : "bg-red-600 text-white";

  return (
    <div
      className={`fixed bottom-6 right-6 z-50 flex items-center gap-2 px-4 py-3 rounded-xl shadow-xl text-sm font-medium animate-slide-up ${styles}`}
    >
      <span>{type === "success" ? "✓" : "✕"}</span>
      {message}
    </div>
  );
}
