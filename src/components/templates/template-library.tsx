"use client";

import Link from "next/link";
import { useMemo, useState } from "react";

interface TemplateLibraryProps {
  templates: Array<{
    id: string;
    name: string;
    industry: string;
    spaceType: string | null;
    structuredPrompt: string;
    createdAt: string;
  }>;
  projects: Array<{
    id: string;
    name: string;
    industry: string;
    spaceType: string | null;
  }>;
}

function parseTemplateDetails(structuredPrompt: string) {
  try {
    const parsed = JSON.parse(structuredPrompt) as {
      style?: string;
      outputPurpose?: string;
    };

    return {
      style: parsed.style ?? "unspecified",
      outputPurpose: parsed.outputPurpose ?? "unspecified"
    };
  } catch {
    return {
      style: "unspecified",
      outputPurpose: "unspecified"
    };
  }
}

export function TemplateLibrary({ templates, projects }: TemplateLibraryProps) {
  const [search, setSearch] = useState("");
  const [spaceTypeFilter, setSpaceTypeFilter] = useState("all");
  const [styleFilter, setStyleFilter] = useState("all");

  const templateCards = useMemo(
    () =>
      templates.map((template) => ({
        ...template,
        ...parseTemplateDetails(template.structuredPrompt)
      })),
    [templates]
  );

  const filteredTemplates = useMemo(
    () =>
      templateCards.filter((template) => {
        const matchesSearch =
          search.trim().length === 0 ||
          template.name.toLowerCase().includes(search.trim().toLowerCase()) ||
          template.structuredPrompt.toLowerCase().includes(search.trim().toLowerCase());
        const matchesSpaceType = spaceTypeFilter === "all" || template.spaceType === spaceTypeFilter;
        const matchesStyle = styleFilter === "all" || template.style === styleFilter;

        return matchesSearch && matchesSpaceType && matchesStyle;
      }),
    [search, spaceTypeFilter, styleFilter, templateCards]
  );

  const uniqueSpaceTypes = Array.from(new Set(templateCards.map((template) => template.spaceType ?? "unspecified")));
  const uniqueStyles = Array.from(new Set(templateCards.map((template) => template.style)));
  const latestProject = projects[0] ?? null;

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
    <section className="flex flex-col gap-5">
      <div className="grid gap-3 rounded-3xl border border-stone-800 bg-stone-900/70 p-5 lg:grid-cols-[1.2fr_0.8fr_0.8fr]">
        <label className="flex flex-col gap-2 text-sm text-stone-300">
          搜索模板
          <input
            className="rounded-2xl border border-stone-700 bg-stone-950 px-3 py-2 text-stone-100"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="搜索名称、风格或结构化内容"
          />
        </label>

        <label className="flex flex-col gap-2 text-sm text-stone-300">
          空间类型
          <select
            className="rounded-2xl border border-stone-700 bg-stone-950 px-3 py-2 text-stone-100"
            value={spaceTypeFilter}
            onChange={(event) => setSpaceTypeFilter(event.target.value)}
          >
            <option value="all">全部空间</option>
            {uniqueSpaceTypes.map((spaceType) => (
              <option key={spaceType} value={spaceType}>
                {spaceType}
              </option>
            ))}
          </select>
        </label>

        <label className="flex flex-col gap-2 text-sm text-stone-300">
          风格
          <select
            className="rounded-2xl border border-stone-700 bg-stone-950 px-3 py-2 text-stone-100"
            value={styleFilter}
            onChange={(event) => setStyleFilter(event.target.value)}
          >
            <option value="all">全部风格</option>
            {uniqueStyles.map((style) => (
              <option key={style} value={style}>
                {style}
              </option>
            ))}
          </select>
        </label>
      </div>

      {filteredTemplates.length === 0 ? (
        <section className="rounded-3xl border border-dashed border-stone-700 bg-stone-900/40 p-8 text-stone-300">
          <h2 className="text-xl font-medium text-stone-100">没有匹配的模板</h2>
          <p className="mt-3 text-sm text-stone-400">换个关键词或筛选条件试试，或者先回项目页多保存几套模板。</p>
        </section>
      ) : (
        <section className="grid gap-4 lg:grid-cols-2">
          {filteredTemplates.map((template) => (
            <article key={template.id} className="rounded-3xl border border-stone-800 bg-stone-900/70 p-5">
              <p className="text-xs uppercase tracking-[0.24em] text-stone-500">{template.industry}</p>
              <h2 className="mt-2 text-xl font-medium text-stone-100">{template.name}</h2>
              <div className="mt-3 flex flex-wrap gap-2 text-sm text-stone-300">
                <span className="rounded-full bg-stone-800 px-3 py-1">{template.spaceType ?? "unspecified"}</span>
                <span className="rounded-full bg-stone-800 px-3 py-1">{template.style}</span>
                <span className="rounded-full bg-stone-800 px-3 py-1">{template.outputPurpose}</span>
              </div>
              <p className="mt-3 text-xs text-stone-500">
                创建于 {new Date(template.createdAt).toLocaleString("zh-CN", { hour12: false })}
              </p>
              <pre className="mt-4 overflow-x-auto rounded-2xl bg-stone-950/70 p-4 text-xs text-stone-300">
                {template.structuredPrompt}
              </pre>

              <div className="mt-4 flex flex-wrap items-center gap-3">
                {latestProject ? (
                  <Link
                    href={`/projects/${latestProject.id}?templateId=${template.id}`}
                    className="rounded-full bg-stone-100 px-4 py-2 text-sm font-medium text-stone-900 transition hover:bg-white"
                  >
                    复用到最近项目
                  </Link>
                ) : (
                  <span className="text-sm text-stone-500">还没有可复用的目标项目</span>
                )}

                {latestProject ? (
                  <p className="text-xs text-stone-500">
                    最近项目：{latestProject.name} / {latestProject.spaceType ?? "unspecified"}
                  </p>
                ) : null}
              </div>
            </article>
          ))}
        </section>
      )}
    </section>
  );
}
