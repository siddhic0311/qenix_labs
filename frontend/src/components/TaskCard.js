'use client';

const STATUS_CONFIG = {
  todo: { label: 'To Do', classes: 'bg-ink-800 text-ink-300 border-ink-700' },
  in_progress: { label: 'In Progress', classes: 'bg-amber-500/10 text-amber-400 border-amber-500/20' },
  done: { label: 'Done', classes: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' },
};

const PRIORITY_CONFIG = {
  low: { label: 'Low', dot: 'bg-ink-500' },
  medium: { label: 'Med', dot: 'bg-amber-500' },
  high: { label: 'High', dot: 'bg-rose-500' },
};

function formatDate(dateStr) {
  if (!dateStr) return null;
  return new Date(dateStr).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}

function isOverdue(dateStr) {
  if (!dateStr) return false;
  return new Date(dateStr) < new Date(new Date().toDateString());
}

export default function TaskCard({ task, onEdit, onDelete }) {
  const status = STATUS_CONFIG[task.status] || STATUS_CONFIG.todo;
  const priority = PRIORITY_CONFIG[task.priority] || PRIORITY_CONFIG.medium;
  const overdue = isOverdue(task.dueDate) && task.status !== 'done';

  return (
    <div className="card group animate-fade-in flex flex-col gap-3">
      {/* Top row */}
      <div className="flex items-start justify-between gap-2">
        <h3 className={`font-medium text-sm leading-snug flex-1 ${task.status === 'done' ? 'line-through text-ink-500' : 'text-ink-100'}`}>
          {task.title}
        </h3>
        <span className={`inline-flex items-center gap-1.5 text-xs px-2 py-0.5 rounded-full border font-mono shrink-0 ${status.classes}`}>
          {status.label}
        </span>
      </div>

      {/* Description */}
      {task.description && (
        <p className="text-ink-400 text-xs leading-relaxed line-clamp-2">{task.description}</p>
      )}

      {/* Meta row */}
      <div className="flex items-center gap-3 mt-auto">
        <span className="inline-flex items-center gap-1.5 text-xs text-ink-400 font-mono">
          <span className={`w-1.5 h-1.5 rounded-full ${priority.dot}`}></span>
          {priority.label}
        </span>
        {task.dueDate && (
          <span className={`text-xs font-mono ${overdue ? 'text-rose-400' : 'text-ink-500'}`}>
            {overdue ? '!' : '◷'} {formatDate(task.dueDate)}
          </span>
        )}
      </div>

      {/* Actions - shown on hover */}
      <div className="flex gap-2 pt-3 border-t border-ink-800 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
        <button className="btn-edit text-xs" onClick={() => onEdit(task)}>Edit</button>
        <button className="btn-danger text-xs" onClick={() => onDelete(task._id)}>Delete</button>
        {task.status !== 'done' && (
          <button
            className="ml-auto text-xs text-ink-500 hover:text-emerald-400 transition-colors font-mono"
            onClick={() => onEdit({ ...task, _markDone: true })}
          >
            Mark done ✓
          </button>
        )}
      </div>
    </div>
  );
}
