/**
 * components/ErrorBanner.jsx
 *
 * Full-width error banner. Shown when the API call fails or returns an error.
 * Includes a retry button which calls the provided callback.
 */

export default function ErrorBanner({ message, onRetry }) {
  return (
    <div className="flex items-start gap-3 bg-red-50 border border-red-200 text-red-700 rounded-xl px-4 py-3 mb-6 animate-scale-in">
      <span className="text-xl flex-shrink-0">⚠️</span>
      <div className="flex-1">
        <p className="text-sm font-medium">Something went wrong</p>
        <p className="text-xs text-red-500 mt-0.5">{message}</p>
      </div>
      {onRetry && (
        <button
          onClick={onRetry}
          className="text-xs font-medium text-red-600 hover:text-red-800 underline flex-shrink-0"
        >
          Retry
        </button>
      )}
    </div>
  );
}
