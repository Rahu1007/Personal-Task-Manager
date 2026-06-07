/**
 * components/EmptyState.jsx
 *
 * Contextual empty state UI. Message varies based on:
 *  - search query active
 *  - active filter
 *  - no tasks at all
 */

export default function EmptyState({ filter, search }) {
  let emoji, heading, sub;

  if (search) {
    emoji = "🔍";
    heading = "No tasks match your search";
    sub = `Nothing found for "${search}". Try a different keyword.`;
  } else if (filter === "active") {
    emoji = "🎉";
    heading = "No active tasks!";
    sub = "All caught up. Add something new or check your completed tasks.";
  } else if (filter === "completed") {
    emoji = "📋";
    heading = "No completed tasks yet";
    sub = "Finish a task and it'll show up here.";
  } else {
    emoji = "📝";
    heading = "Your task list is empty";
    sub = "Click \"New Task\" to get started. One step at a time.";
  }

  return (
    <div className="flex flex-col items-center justify-center py-20 animate-fade-in">
      <div className="text-5xl mb-4">{emoji}</div>
      <h3 className="font-display text-xl font-semibold text-ink-600 mb-1">{heading}</h3>
      <p className="text-sm text-ink-400 text-center max-w-xs">{sub}</p>
    </div>
  );
}
