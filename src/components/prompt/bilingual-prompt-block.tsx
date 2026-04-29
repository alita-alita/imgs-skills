"use client";

interface BilingualPromptBlockProps {
  zhPrompt: string;
  enPrompt: string;
  zhLabel?: string;
  enLabel?: string;
}

export function BilingualPromptBlock({
  zhPrompt,
  enPrompt,
  zhLabel = "中文 Prompt",
  enLabel = "English Prompt"
}: BilingualPromptBlockProps) {
  return (
    <div className="grid gap-4 xl:grid-cols-2">
      <section className="rounded-2xl border border-white/10 bg-white/5 p-4">
        <p className="text-xs uppercase tracking-[0.24em] text-stone-500">{zhLabel}</p>
        <p className="mt-3 text-sm leading-7 text-stone-100">{zhPrompt}</p>
      </section>
      <section className="rounded-2xl border border-white/10 bg-white/5 p-4">
        <p className="text-xs uppercase tracking-[0.24em] text-stone-500">{enLabel}</p>
        <p className="mt-3 text-sm leading-7 text-stone-100">{enPrompt}</p>
      </section>
    </div>
  );
}
