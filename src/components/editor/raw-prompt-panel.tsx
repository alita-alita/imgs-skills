"use client";

interface RawPromptPanelProps {
  value: string;
  translatedValue?: string;
  onChange: (value: string) => void;
}

export function RawPromptPanel({ value, translatedValue, onChange }: RawPromptPanelProps) {
  return (
    <div className="grid gap-4 xl:grid-cols-2">
      <label className="flex flex-col gap-2 text-sm text-stone-300">
        英文完整 Prompt
        <span className="text-xs text-stone-500">这里是一条可直接拿去生图的英文 Prompt。你可以在这里做最后精修。</span>
        <textarea
          aria-label="Raw prompt"
          className="min-h-56 rounded-3xl border border-stone-700 bg-stone-950 px-4 py-3 text-stone-100"
          value={value}
          onChange={(event) => onChange(event.target.value)}
        />
      </label>
      <section className="flex flex-col gap-2 text-sm text-stone-300">
        中文对应 Prompt
        <span className="text-xs text-stone-500">中文稿会跟随结构化字段自动生成，方便你理解和校对出图意图。</span>
        <div className="min-h-56 rounded-3xl border border-stone-700 bg-stone-950 px-4 py-3 text-stone-100">
          <p className="leading-7">{translatedValue ?? "请先完善结构化字段。"}</p>
        </div>
      </section>
    </div>
  );
}
