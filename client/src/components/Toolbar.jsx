/**
 * components/Toolbar.jsx
 *
 * Combines:
 *  - Search input (filter by title)
 *  - Filter pills: All / Active / Completed
 */

const FILTERS = [
  { value: "all", label: "All" },
  { value: "active", label: "Active" },
  { value: "completed", label: "Completed" },
];

export default function Toolbar({ search, onSearch, filter, onFilter }) {
  return (
    <div className="flex flex-col sm:flex-row gap-3 mb-6">
      {/* Search */}
      <div className="relative flex-1">
        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-ink-300 text-base pointer-events-none">
          🔍
        </span>
        <input
          type="text"
          value={search}
          onChange={(e) => onSearch(e.target.value)}
          placeholder="Search tasks…"
          className="input-field pl-9"
        />
        {search && (
          <button
            onClick={() => onSearch("")}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-ink-300 hover:text-ink-600 text-lg leading-none"
            aria-label="Clear search"
          >
            ×
          </button>
        )}
      </div>

      {/* Filter pills */}
      <div className="flex items-center gap-2 bg-ink-50 border border-ink-100 rounded-xl p-1">
        {FILTERS.map(({ value, label }) => (
          <button
            key={value}
            onClick={() => onFilter(value)}
            className={`filter-pill ${
              filter === value
                ? "bg-ink-800 text-parchment border-ink-800 shadow-sm"
                : "bg-transparent text-ink-400 border-transparent hover:bg-ink-100 hover:text-ink-700"
            }`}
          >
            {label}
          </button>
        ))}
      </div>
    </div>
  );
}
