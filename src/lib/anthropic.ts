import type { AIAnalysis, Task } from '../types';

const SYSTEM_PROMPT = `You are an AI task prioritization engine for a SaaS productivity app.
Analyze the task and return ONLY valid JSON (no markdown, no backticks):
{
  "priority": "urgent"|"high"|"medium"|"low",
  "score": 0-100,
  "insight": "one short sentence why (max 10 words)",
  "summary": "2-sentence coaching tip for this task"
}
Priority rules: urgent=deadline/blocker, high=stakeholder/dependency, medium=normal work, low=async/non-critical.`;

export async function analyzeTask(
  title: string,
  existingTasks: Task[]
): Promise<AIAnalysis> {
  const context = existingTasks.map((t) => ({
    title: t.title,
    priority: t.priority,
  }));

  const response = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      model: 'claude-sonnet-4-20250514',
      max_tokens: 1000,
      system: SYSTEM_PROMPT,
      messages: [
        {
          role: 'user',
          content: `Task: "${title}"\nOther tasks: ${JSON.stringify(context)}`,
        },
      ],
    }),
  });

  if (!response.ok) throw new Error('API request failed');

  const data = await response.json();
  const text: string = data.content
    .map((i: { type: string; text?: string }) => i.text ?? '')
    .join('');

  const clean = text.replace(/```json|```/g, '').trim();
  const parsed: AIAnalysis = JSON.parse(clean);

  return {
    priority: parsed.priority ?? 'medium',
    score: Math.min(100, Math.max(0, Number(parsed.score) || 50)),
    insight: parsed.insight ?? '',
    summary: parsed.summary ?? 'Task added successfully.',
  };
}
