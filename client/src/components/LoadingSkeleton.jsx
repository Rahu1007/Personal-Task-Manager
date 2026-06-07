/**
 * components/LoadingSkeleton.jsx
 *
 * Pulse skeleton cards shown while the initial API call is in flight.
 * Renders `count` placeholder cards to approximate the real task list.
 */

export default function LoadingSkeleton({ count = 4 }) {
  return (
    <div className="space-y-3">
      {Array.from({ length: count }).map((_, i) => (
        <div
          key={i}
          className="task-card animate-pulse"
          style={{ animationDelay: `${i * 80}ms` }}
        >
          <div className="flex items-start gap-3">
            <div className="w-5 h-5 bg-ink-100 rounded-md mt-0.5 flex-shrink-0" />
            <div className="flex-1 space-y-2">
              <div className="h-3.5 bg-ink-100 rounded-md w-3/5" />
              <div className="h-2.5 bg-ink-50 rounded-md w-4/5" />
              <div className="h-5 bg-amber-50 rounded-full w-24" />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
