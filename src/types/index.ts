export type Priority = 'urgent' | 'high' | 'medium' | 'low';

export interface Task {
  id: number;
  title: string;
  priority: Priority;
  score: number;
  done: boolean;
  insight: string;
  createdAt: Date;
}

export interface AIAnalysis {
  priority: Priority;
  score: number;
  insight: string;
  summary: string;
}
