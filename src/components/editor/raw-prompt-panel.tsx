"use client";

interface RawPromptPanelProps {
  value: string;
  onChange: (value: string) => void;
}

export function RawPromptPanel({ value, onChange }: RawPromptPanelProps) {
  return (
    <label className="flex flex-col gap-2 text-sm text-stone-300">
      原始 Prompt
      <span className="text-xs text-stone-500">适合最后精修用词。新手可以优先改上一个“结构化字段”页签。</span>
      <textarea
        aria-label="Raw prompt"
        className="min-h-56 rounded-3xl border border-stone-700 bg-stone-950 px-4 py-3 text-stone-100"
        value={value}
        onChange={(event) => onChange(event.target.value)}
      />
    </label>
  );
}
