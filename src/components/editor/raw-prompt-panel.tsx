"use client";

interface RawPromptPanelProps {
  value: string;
  onChange: (value: string) => void;
}

export function RawPromptPanel({ value, onChange }: RawPromptPanelProps) {
  return (
    <label className="flex flex-col gap-2 text-sm text-stone-300">
      原始 Prompt
      <textarea
        aria-label="Raw prompt"
        className="min-h-48 rounded-2xl border border-stone-700 bg-stone-950 px-3 py-2 text-stone-100"
        value={value}
        onChange={(event) => onChange(event.target.value)}
      />
    </label>
  );
}
