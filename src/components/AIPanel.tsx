interface AIPanelProps {
  summary: string;
  isLoading: boolean;
}

export function AIPanel({ summary, isLoading }: AIPanelProps) {
  if (!summary) return null;

  return (
    <div className="rounded-xl border border-blue-100 bg-blue-50 p-3.5">
      <div className="mb-1.5 flex items-center gap-2">
        <span className="text-blue-400">✦</span>
        <p className="text-xs font-medium text-blue-700">AI insight</p>
        {isLoading && (
          <div className="ml-auto h-3.5 w-3.5 animate-spin rounded-full border-2 border-blue-200 border-t-blue-500" />
        )}
      </div>
      <p className="text-xs leading-relaxed text-blue-600">{summary}</p>
    </div>
  );
}
