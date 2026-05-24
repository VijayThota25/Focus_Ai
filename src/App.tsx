import { useState, useRef } from 'react';
import { TaskCard } from './components/TaskCard';
import { StatCard } from './components/StatCard';
import { AIPanel } from './components/AIPanel';
import { useTasks } from './hooks/useTasks';
import type { Priority } from './types';

const FILTERS = ['All', 'Urgent', 'High', 'Medium', 'Low', 'Done'] as const;
type Filter = (typeof FILTERS)[number];

export default function App() {
  const { tasks, stats, aiSummary, isAnalyzing, addTask, toggleTask, deleteTask } = useTasks();
  const [filter, setFilter] = useState<Filter>('All');
  const [inputValue, setInputValue] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  const handleAdd = async () => {
    if (!inputValue.trim()) return;
    const val = inputValue;
    setInputValue('');
    await addTask(val);
  };

  const filteredTasks = [...tasks]
    .sort((a, b) => b.score - a.score)
    .filter((t) => {
      if (filter === 'Done') return t.done;
      if (filter === 'All') return !t.done;
      return t.priority === (filter.toLowerCase() as Priority) && !t.done;
    });

  return (
    <div className="min-h-screen bg-gray-50 px-4 py-8 font-sans">
      <div className="mx-auto max-w-lg">

        {/* Header */}
        <div className="mb-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-100 text-blue-600 text-lg">
              ◈
            </div>
            <div>
              <h1 className="text-base font-semibold text-gray-900">FocusAI</h1>
              <p className="text-xs text-gray-400">by Vijay Thota</p>
            </div>
          </div>
          <span className="flex items-center gap-1.5 rounded-full bg-green-50 px-3 py-1 text-xs font-medium text-green-600">
            <span className="h-1.5 w-1.5 rounded-full bg-green-500" />
            AI Active
          </span>
        </div>

        {/* Stats */}
        <div className="mb-5 grid grid-cols-4 gap-2.5">
          <StatCard label="Total" value={stats.total} />
          <StatCard label="Done" value={stats.done} />
          <StatCard label="Urgent" value={stats.urgent} />
          <StatCard label="Avg score" value={`${stats.avgScore}%`} />
        </div>

        {/* Input */}
        <div className="mb-4 flex gap-2">
          <input
            ref={inputRef}
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleAdd()}
            placeholder="Add a task... e.g. Review Q3 report before standup"
            className="h-10 flex-1 rounded-lg border border-gray-200 bg-white px-3 text-sm text-gray-800 outline-none placeholder:text-gray-400 focus:border-blue-300 focus:ring-2 focus:ring-blue-100"
          />
          <button
            onClick={handleAdd}
            disabled={isAnalyzing}
            className="flex h-10 items-center gap-1.5 rounded-lg border border-blue-200 bg-blue-50 px-4 text-sm font-medium text-blue-700 transition-opacity hover:opacity-80 disabled:opacity-50"
          >
            {isAnalyzing ? (
              <div className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-blue-200 border-t-blue-600" />
            ) : (
              <span>+</span>
            )}
            Add &amp; Prioritize
          </button>
        </div>

        {/* AI Panel */}
        <div className="mb-4">
          <AIPanel summary={aiSummary} isLoading={isAnalyzing} />
        </div>

        {/* Filters */}
        <div className="mb-3 flex flex-wrap gap-1.5">
          {FILTERS.map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`rounded-full px-3 py-1 text-xs font-medium transition-colors ${
                filter === f
                  ? 'bg-blue-100 text-blue-700'
                  : 'bg-gray-100 text-gray-500 hover:bg-gray-200'
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        {/* Task list */}
        <div className="flex flex-col gap-2">
          {filteredTasks.length === 0 ? (
            <div className="py-10 text-center text-sm text-gray-400">No tasks here ✓</div>
          ) : (
            filteredTasks.map((task) => (
              <TaskCard
                key={task.id}
                task={task}
                onToggle={toggleTask}
                onDelete={deleteTask}
              />
            ))
          )}
        </div>
      </div>
    </div>
  );
}
