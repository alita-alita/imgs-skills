interface TemplateLibraryProps {
  templates: Array<{
    id: string;
    name: string;
    industry: string;
    spaceType: string | null;
    structuredPrompt: string;
    createdAt: Date;
  }>;
}

export function TemplateLibrary({ templates }: TemplateLibraryProps) {
  if (templates.length === 0) {
    return (
      <section className="rounded-3xl border border-dashed border-stone-700 bg-stone-900/40 p-8 text-stone-300">
        <h2 className="text-xl font-medium text-stone-100">还没有模板</h2>
        <p className="mt-3 max-w-2xl text-sm text-stone-400">
          先在项目页里把一个好用的 Prompt 保存成模板，这里就会成为你的可复用资产库。
        </p>
      </section>
    );
  }

  return (
    <section className="grid gap-4 lg:grid-cols-2">
      {templates.map((template) => (
        <article key={template.id} className="rounded-3xl border border-stone-800 bg-stone-900/70 p-5">
          <p className="text-xs uppercase tracking-[0.24em] text-stone-500">{template.industry}</p>
          <h2 className="mt-2 text-xl font-medium text-stone-100">{template.name}</h2>
          <div className="mt-3 flex flex-wrap gap-2 text-sm text-stone-300">
            <span className="rounded-full bg-stone-800 px-3 py-1">{template.spaceType ?? "unspecified"}</span>
            <span className="rounded-full bg-stone-800 px-3 py-1">
              创建于 {template.createdAt.toLocaleString("zh-CN", { hour12: false })}
            </span>
          </div>
          <pre className="mt-4 overflow-x-auto rounded-2xl bg-stone-950/70 p-4 text-xs text-stone-300">
            {template.structuredPrompt}
          </pre>
        </article>
      ))}
    </section>
  );
}
