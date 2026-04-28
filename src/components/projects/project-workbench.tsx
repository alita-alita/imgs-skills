interface ProjectWorkbenchProps {
  project: {
    id: string;
    name: string;
    industry: string;
    spaceType: string | null;
    promptVersions: Array<{
      id: string;
      versionNumber: number;
      rawPrompt: string;
      structuredPrompt: string;
      createdAt: Date;
    }>;
    referenceImages: Array<{
      id: string;
      url: string;
      kind: string;
    }>;
    templates: Array<{
      id: string;
      name: string;
      spaceType: string | null;
    }>;
  };
}

export function ProjectWorkbench({ project }: ProjectWorkbenchProps) {
  return (
    <section className="grid gap-6 lg:grid-cols-[1.1fr_1.2fr_1fr]">
      <div className="rounded-3xl border border-stone-800 bg-stone-900/70 p-5">
        <h2 className="text-lg font-medium text-stone-100">参考图与项目信息</h2>
        <div className="mt-4 flex flex-col gap-3 text-sm text-stone-300">
          <p>空间类型：{project.spaceType ?? "unspecified"}</p>
          <p>行业：{project.industry}</p>
          <p>参考图数量：{project.referenceImages.length}</p>
          <p>模板数量：{project.templates.length}</p>
        </div>
      </div>

      <div className="rounded-3xl border border-stone-800 bg-stone-900/70 p-5">
        <h2 className="text-lg font-medium text-stone-100">Prompt 版本</h2>
        <div className="mt-4 flex flex-col gap-3">
          {project.promptVersions.length === 0 ? (
            <p className="text-sm text-stone-400">还没有保存版本，下一步会把编辑器和保存动作接进这里。</p>
          ) : (
            project.promptVersions.map((version) => (
              <article key={version.id} className="rounded-2xl border border-stone-800 bg-stone-950/70 p-4">
                <p className="text-sm font-medium text-stone-100">版本 V{version.versionNumber}</p>
                <p className="mt-2 text-sm text-stone-300">{version.rawPrompt}</p>
              </article>
            ))
          )}
        </div>
      </div>

      <div className="rounded-3xl border border-stone-800 bg-stone-900/70 p-5">
        <h2 className="text-lg font-medium text-stone-100">下一步</h2>
        <ul className="mt-4 flex list-disc flex-col gap-3 pl-5 text-sm text-stone-300">
          <li>把图片分析结果接入这个项目</li>
          <li>增加结构化 Prompt 编辑器</li>
          <li>保存生成历史与模板</li>
        </ul>
      </div>
    </section>
  );
}
