"use client";

interface RawPromptPanelProps {
  value: string;
  onChange: (value: string) => void;
}

export function RawPromptPanel({ value, onChange }: RawPromptPanelProps) {
  return (
    <label className="flex flex-col gap-2 text-sm text-stone-300">
      完整 Prompt
      <span className="text-xs text-stone-500">这里应该是一条能直接拿去生图的完整 Prompt。结构化字段改完后，可以在这里做最后精修。</span>
      <textarea
        aria-label="Raw prompt"
        className="min-h-56 rounded-3xl border border-stone-700 bg-stone-950 px-4 py-3 text-stone-100"
        value={value}
        onChange={(event) => onChange(event.target.value)}
      />
    </label>
  );
}
