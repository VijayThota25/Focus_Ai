import type { Task } from '../types';

interface TaskCardProps {
  task: Task;
  onToggle: (id: number) => void;
  onDelete: (id: number) => void;
}

const PRIORITY_STYLES: Record<string, string> = {
  urgent: 'bg-red-50 text-red-700 border border-red-200',
  high: 'bg-amber-50 text-amber-700 border border-amber-200',
  medium: 'bg-blue-50 text-blue-700 border border-blue-200',
  low: 'bg-gray-100 text-gray-500 border border-gray-200',
};

export function TaskCard({ task, onToggle, onDelete }: TaskCardProps) {
  return (
    <div
      className={`flex items-start gap-3 rounded-xl border border-gray-100 bg-white p-3.5 transition-opacity ${
        task.done ? 'opacity-50' : ''
      }`}
    >
      <button
        onClick={() => onToggle(task.id)}
        aria-label={task.done ? 'Mark incomplete' : 'Mark complete'}
        className={`mt-0.5 flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full border transition-colors ${
          task.done
            ? 'border-green-400 bg-green-400 text-white'
            : 'border-gray-300 bg-white'
        }`}
      >
        {task.done && (
          <svg className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
          </svg>
        )}
      </button>

      <div className="min-w-0 flex-1">
        <p className={`text-sm leading-snug text-gray-800 ${task.done ? 'line-through' : ''}`}>
          {task.title}
        </p>

        <div className="mt-1.5 flex flex-wrap items-center gap-2">
          <span className={`rounded-full px-2 py-0.5 text-[11px] font-medium ${PRIORITY_STYLES[task.priority]}`}>
            {task.priority}
          </span>
          <div className="flex items-center gap-1.5">
            <div className="h-1.5 w-14 overflow-hidden rounded-full bg-gray-100">
              <div
                className="h-full rounded-full bg-blue-400 transition-all duration-500"
                style={{ width: `${task.score}%` }}
              />
            </div>
            <span className="text-[11px] text-gray-400">{task.score}%</span>
          </div>
        </div>

        {task.insight && (
          <p className="mt-1.5 flex items-start gap-1 text-[11px] text-gray-400">
            <span>✦</span>
            {task.insight}
          </p>
        )}
      </div>

      <button
        onClick={() => onDelete(task.id)}
        aria-label="Delete task"
        className="flex-shrink-0 text-gray-300 transition-colors hover:text-red-400"
      >
        <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
        </svg>
      </button>
    </div>
  );
}
