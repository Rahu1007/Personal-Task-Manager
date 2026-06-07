/**
 * components/Header.jsx
 *
 * Top bar showing:
 *  - App logo / title
 *  - Active and completed task counts as badges
 */

export default function Header({ activeCount, completedCount }) {
  return (
    <header className="flex items-center justify-between mb-8">
      <div>
        <h1 className="font-display text-3xl font-bold text-ink-900 leading-tight">
          Taskscribe
        </h1>
        <p className="text-ink-400 text-xs font-mono mt-0.5 tracking-widest uppercase">
          Personal Task Manager
        </p>
      </div>

      <div className="flex items-center gap-3">
        <span className="flex items-center gap-1.5 bg-amber-50 border border-amber-200 text-amber-800 text-xs font-mono font-medium px-3 py-1.5 rounded-full">
          <span className="w-1.5 h-1.5 rounded-full bg-amber-500 inline-block" />
          {activeCount} active
        </span>
        <span className="flex items-center gap-1.5 bg-ink-100 border border-ink-200 text-ink-500 text-xs font-mono font-medium px-3 py-1.5 rounded-full">
          <span className="w-1.5 h-1.5 rounded-full bg-ink-400 inline-block" />
          {completedCount} done
        </span>
      </div>
    </header>
  );
}
