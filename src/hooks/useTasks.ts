import { useState, useCallback } from 'react';
import type { Task, Priority } from '../types';
import { analyzeTask } from '../lib/anthropic';

const SEED_TASKS: Task[] = [
  { id: 1, title: 'Finalize product roadmap for Q4 planning session', priority: 'urgent', score: 95, done: false, insight: 'Deadline-driven + stakeholder impact detected', createdAt: new Date() },
  { id: 2, title: 'Review pull request for authentication module', priority: 'high', score: 78, done: false, insight: 'Blocking 2 teammates — high dependency signal', createdAt: new Date() },
  { id: 3, title: 'Write unit tests for dashboard API', priority: 'medium', score: 55, done: false, insight: 'Technical debt risk if delayed past sprint', createdAt: new Date() },
  { id: 4, title: 'Update Notion docs for onboarding flow', priority: 'low', score: 28, done: false, insight: 'Low urgency, good async task', createdAt: new Date() },
  { id: 5, title: 'Send weekly progress update to manager', priority: 'high', score: 72, done: false, insight: 'Recurring visibility task — timely matters', createdAt: new Date() },
];

let _nextId = 6;

export function useTasks() {
  const [tasks, setTasks] = useState<Task[]>(SEED_TASKS);
  const [aiSummary, setAiSummary] = useState<string>('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const addTask = useCallback(async (title: string) => {
    if (!title.trim()) return;

    const id = _nextId++;
    const placeholder: Task = {
      id,
      title,
      priority: 'medium' as Priority,
      score: 50,
      done: false,
      insight: '',
      createdAt: new Date(),
    };

    setTasks((prev) => [...prev, placeholder]);
    setIsAnalyzing(true);
    setAiSummary('AI is analyzing your task...');

    analyzeTask(title, tasks.filter((t) => t.id !== id))
      .then((result) => {
        setTasks((curr) =>
          curr.map((t) =>
            t.id === id
              ? { ...t, priority: result.priority, score: result.score, insight: result.insight }
              : t
          )
        );
        setAiSummary(result.summary);
      })
      .catch(() => {
        setAiSummary('Task added. AI prioritization unavailable right now.');
      })
      .finally(() => {
        setIsAnalyzing(false);
      });
  }, [tasks]);

  const toggleTask = useCallback((id: number) => {
    setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t)));
  }, []);

  const deleteTask = useCallback((id: number) => {
    setTasks((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const stats = {
    total: tasks.length,
    done: tasks.filter((t) => t.done).length,
    urgent: tasks.filter((t) => t.priority === 'urgent' && !t.done).length,
    avgScore: Math.round(
      tasks.filter((t) => !t.done).reduce((a, t) => a + t.score, 0) /
      Math.max(1, tasks.filter((t) => !t.done).length)
    ),
  };

  return { tasks, stats, aiSummary, isAnalyzing, addTask, toggleTask, deleteTask };
}
