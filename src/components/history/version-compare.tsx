"use client";

import { useMemo, useState } from "react";

interface VersionCompareProps {
  projectName: string;
  versions: Array<{
    id: string;
    versionNumber: number;
    rawPrompt: string;
    isPreferred?: boolean;
    createdAt: Date;
    generatedResults: Array<{
      id: string;
      imageUrl: string;
      label: string | null;
    }>;
  }>;
}

function extractPromptTerms(rawPrompt: string) {
  return rawPrompt
    .split(",")
    .map((term) => term.trim())
    .filter(Boolean);
}

function getVersionResults(
  version:
    | {
        generatedResults?: Array<{
          id: string;
          imageUrl: string;
          label: string | null;
        }>;
      }
    | null
) {
  return version?.generatedResults ?? [];
}

function previewAccent(seed: string) {
  const palette = [
    "from-emerald-500/40 via-teal-500/20 to-stone-900",
    "from-sky-500/40 via-cyan-500/20 to-stone-900",
    "from-amber-500/40 via-orange-500/20 to-stone-900",
    "from-fuchsia-500/30 via-rose-500/20 to-stone-900"
  ];

  const code = seed.split("").reduce((sum, char) => sum + char.charCodeAt(0), 0);
  return palette[code % palette.length];
}

function compactPreviewLabel(label: string | null) {
  return label ?? "结果预览";
}

export function VersionCompare({ projectName, versions }: VersionCompareProps) {
  const [baseVersionId, setBaseVersionId] = useState(versions[0]?.id ?? "");
  const [compareVersionId, setCompareVersionId] = useState(versions[1]?.id ?? versions[0]?.id ?? "");
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);

  const baseVersion = useMemo(
    () => versions.find((version) => version.id === baseVersionId) ?? versions[0] ?? null,
    [baseVersionId, versions]
  );

  const compareVersion = useMemo(
    () =>
      versions.find((version) => version.id === compareVersionId) ??
      versions[1] ??
      versions[0] ??
      null,
    [compareVersionId, versions]
  );

  const diffSummary = useMemo(() => {
    if (baseVersion == null || compareVersion == null) {
      return {
        added: [] as string[],
        removed: [] as string[],
        shared: [] as string[]
      };
    }

    const baseTerms = extractPromptTerms(baseVersion.rawPrompt);
    const compareTerms = extractPromptTerms(compareVersion.rawPrompt);
    const compareTermSet = new Set(compareTerms);
    const baseTermSet = new Set(baseTerms);

    return {
      added: baseTerms.filter((term) => !compareTermSet.has(term)),
      removed: compareTerms.filter((term) => !baseTermSet.has(term)),
      shared: baseTerms.filter((term) => compareTermSet.has(term))
    };
  }, [baseVersion, compareVersion]);

  if (versions.length === 0) {
    return (
      <section className="rounded-3xl border border-dashed border-stone-700 bg-stone-900/40 p-6 text-stone-300">
        <h2 className="text-lg font-medium text-stone-100">还没有版本历史</h2>
        <p className="mt-2 text-sm text-stone-400">先在项目里保存几个 Prompt 版本，这里才会出现可比较的历史记录。</p>
      </section>
    );
  }

  if (versions.length === 1 || baseVersion == null || compareVersion == null) {
    return (
      <section className="rounded-3xl border border-stone-800 bg-stone-900/70 p-6">
        <p className="text-xs uppercase tracking-[0.24em] text-stone-500">{projectName}</p>
        <h2 className="mt-2 text-lg font-medium text-stone-100">还差一个版本才能开始对比</h2>
        <p className="mt-2 text-sm text-stone-400">
          当前只有 V{versions[0]?.versionNumber ?? 1}，再保存一个版本，就能直接对照两次调整的 Prompt 变化。
        </p>
      </section>
    );
  }

  return (
    <section className="rounded-[2rem] border border-white/10 bg-[rgba(31,26,22,0.82)] p-5 shadow-[0_20px_50px_rgba(0,0,0,0.18)] md:p-6">
      <div className="flex flex-col gap-2">
        <p className="text-xs uppercase tracking-[0.24em] text-stone-500">{projectName}</p>
        <h2 className="text-2xl font-medium text-stone-100">版本对比</h2>
        <p className="text-sm leading-7 text-stone-400">选择两版 Prompt，快速回看一次调整到底改变了什么。手机上会自动改成上下查看，不会再挤成一团。</p>
      </div>

      <div className="mt-5 grid gap-4 lg:grid-cols-2">
        <label className="flex flex-col gap-2 text-sm text-stone-300">
          基准版本
          <select
            className="rounded-2xl border border-stone-700 bg-stone-950 px-3 py-3 text-stone-100"
            value={baseVersion.id}
            onChange={(event) => setBaseVersionId(event.target.value)}
          >
            {versions.map((version) => (
              <option key={version.id} value={version.id}>
                V{version.versionNumber}
              </option>
            ))}
          </select>
        </label>

        <label className="flex flex-col gap-2 text-sm text-stone-300">
          对比版本
          <select
            className="rounded-2xl border border-stone-700 bg-stone-950 px-3 py-3 text-stone-100"
            value={compareVersion.id}
            onChange={(event) => setCompareVersionId(event.target.value)}
          >
            {versions.map((version) => (
              <option key={version.id} value={version.id}>
                V{version.versionNumber}
              </option>
            ))}
          </select>
        </label>
      </div>

      <div className="mt-5 grid gap-4 xl:grid-cols-2">
        <article className="rounded-[1.75rem] border border-emerald-700/30 bg-emerald-950/15 p-5">
          <div className="flex items-center gap-2">
            <p className="text-lg font-medium text-emerald-200">基准版本 V{baseVersion.versionNumber}</p>
            {baseVersion.isPreferred ? (
              <span className="rounded-full bg-emerald-100 px-2.5 py-1 text-xs font-medium text-emerald-900">首选方案</span>
            ) : null}
          </div>
          <p className="mt-2 text-xs text-emerald-100/80">
            {baseVersion.createdAt.toLocaleString("zh-CN", { hour12: false })}
          </p>
          <p className="mt-4 text-base leading-8 text-stone-100">{baseVersion.rawPrompt}</p>
          <div className="mt-4 flex flex-col gap-2">
            {getVersionResults(baseVersion).length === 0 ? (
              <p className="text-xs text-stone-400">还没有结果预览。</p>
            ) : (
              getVersionResults(baseVersion).map((result) => (
                <div key={result.id} className="rounded-[1.5rem] border border-emerald-700/25 bg-stone-950/40 p-4">
                  <p className="text-xs uppercase tracking-[0.24em] text-emerald-200">基准结果图</p>
                  <div className="mt-3 grid gap-4 md:grid-cols-[0.9fr_1.1fr]">
                    <div
                      className={`aspect-[4/3] rounded-[1.5rem] border border-emerald-700/25 bg-gradient-to-br ${previewAccent(
                        result.imageUrl
                      )} p-4`}
                    >
                      <div className="flex h-full items-end rounded-[1.2rem] border border-white/10 bg-black/25 p-4">
                        <div>
                          <p className="text-xs uppercase tracking-[0.24em] text-emerald-100">{compactPreviewLabel(result.label)}</p>
                          <p className="mt-2 text-lg font-medium text-stone-100">结果预览</p>
                        </div>
                      </div>
                    </div>
                    <div className="flex flex-col justify-between gap-3">
                      <div>
                        <p className="text-sm font-medium text-stone-100">预览说明</p>
                        <p className="mt-2 text-sm leading-7 text-stone-400">这里用来确认这版 Prompt 对应的是哪张结果图，方便你快速回看。</p>
                      </div>
                      <div className="rounded-2xl border border-white/10 bg-white/5 p-3 text-xs leading-6 text-stone-300">
                        {result.imageUrl}
                      </div>
                    </div>
                  </div>
                  <button
                    type="button"
                    className="mt-4 w-full rounded-full border border-emerald-700/60 px-4 py-3 text-sm text-emerald-100 transition hover:border-emerald-500 md:w-auto"
                    onClick={() => setIsPreviewOpen(true)}
                  >
                    放大查看基准结果图
                  </button>
                </div>
              ))
            )}
          </div>
        </article>

        <article className="rounded-[1.75rem] border border-sky-700/30 bg-sky-950/15 p-5">
          <div className="flex items-center gap-2">
            <p className="text-lg font-medium text-sky-200">对比版本 V{compareVersion.versionNumber}</p>
            {compareVersion.isPreferred ? (
              <span className="rounded-full bg-sky-100 px-2.5 py-1 text-xs font-medium text-sky-900">首选方案</span>
            ) : null}
          </div>
          <p className="mt-2 text-xs text-sky-100/80">
            {compareVersion.createdAt.toLocaleString("zh-CN", { hour12: false })}
          </p>
          <p className="mt-4 text-base leading-8 text-stone-100">{compareVersion.rawPrompt}</p>
          <div className="mt-4 flex flex-col gap-2">
            {getVersionResults(compareVersion).length === 0 ? (
              <p className="text-xs text-stone-400">还没有结果预览。</p>
            ) : (
              getVersionResults(compareVersion).map((result) => (
                <div key={result.id} className="rounded-[1.5rem] border border-sky-700/25 bg-stone-950/40 p-4">
                  <p className="text-xs uppercase tracking-[0.24em] text-sky-200">对比结果图</p>
                  <div className="mt-3 grid gap-4 md:grid-cols-[0.9fr_1.1fr]">
                    <div
                      className={`aspect-[4/3] rounded-[1.5rem] border border-sky-700/25 bg-gradient-to-br ${previewAccent(
                        result.imageUrl
                      )} p-4`}
                    >
                      <div className="flex h-full items-end rounded-[1.2rem] border border-white/10 bg-black/25 p-4">
                        <div>
                          <p className="text-xs uppercase tracking-[0.24em] text-sky-100">{compactPreviewLabel(result.label)}</p>
                          <p className="mt-2 text-lg font-medium text-stone-100">结果预览</p>
                        </div>
                      </div>
                    </div>
                    <div className="flex flex-col justify-between gap-3">
                      <div>
                        <p className="text-sm font-medium text-stone-100">预览说明</p>
                        <p className="mt-2 text-sm leading-7 text-stone-400">和左边基准版本放在一起看，更容易发现风格、材质和光线的差异。</p>
                      </div>
                      <div className="rounded-2xl border border-white/10 bg-white/5 p-3 text-xs leading-6 text-stone-300">
                        {result.imageUrl}
                      </div>
                    </div>
                  </div>
                  <button
                    type="button"
                    className="mt-4 w-full rounded-full border border-sky-700/60 px-4 py-3 text-sm text-sky-100 transition hover:border-sky-500 md:w-auto"
                    onClick={() => setIsPreviewOpen(true)}
                  >
                    放大查看对比结果图
                  </button>
                </div>
              ))
            )}
          </div>
        </article>
      </div>

      <div className="mt-6 grid gap-4 md:grid-cols-3">
        <article className="rounded-[1.5rem] border border-emerald-700/20 bg-emerald-950/10 p-4">
          <p className="text-sm font-medium text-emerald-200">新增词项</p>
          <div className="mt-3 flex flex-wrap gap-2">
            {diffSummary.added.length === 0 ? (
              <p className="text-sm text-stone-400">这次没有新增词项。</p>
            ) : (
              diffSummary.added.map((term) => (
                <span key={`added-${term}`} className="rounded-full bg-emerald-950/70 px-3 py-1 text-sm text-emerald-100">
                  {term}
                </span>
              ))
            )}
          </div>
        </article>

        <article className="rounded-[1.5rem] border border-rose-700/20 bg-rose-950/10 p-4">
          <p className="text-sm font-medium text-rose-200">移除词项</p>
          <div className="mt-3 flex flex-wrap gap-2">
            {diffSummary.removed.length === 0 ? (
              <p className="text-sm text-stone-400">这次没有移除词项。</p>
            ) : (
              diffSummary.removed.map((term) => (
                <span key={`removed-${term}`} className="rounded-full bg-rose-950/70 px-3 py-1 text-sm text-rose-100">
                  {term}
                </span>
              ))
            )}
          </div>
        </article>

        <article className="rounded-[1.5rem] border border-stone-700/60 bg-stone-950/40 p-4">
          <p className="text-sm font-medium text-stone-100">保留重点</p>
          <div className="mt-3 flex flex-wrap gap-2">
            {diffSummary.shared.length === 0 ? (
              <p className="text-sm text-stone-400">两版之间暂时没有共同词项。</p>
            ) : (
              diffSummary.shared.map((term) => (
                <span key={`shared-${term}`} className="rounded-full bg-stone-800 px-3 py-1 text-sm text-stone-200">
                  {term}
                </span>
              ))
            )}
          </div>
        </article>
      </div>

      {isPreviewOpen ? (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-stone-950/80 px-4 py-8 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label="结果图并排预览"
        >
          <div className="max-h-full w-full max-w-6xl overflow-auto rounded-[2rem] border border-white/10 bg-[linear-gradient(180deg,rgba(28,25,23,0.98),rgba(12,10,9,0.98))] p-5 shadow-2xl md:p-6">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs uppercase tracking-[0.24em] text-stone-500">{projectName}</p>
                <h3 className="mt-2 text-xl font-medium text-stone-100">结果图并排预览</h3>
              </div>
              <button
                type="button"
                className="rounded-full border border-stone-700 px-4 py-2 text-sm text-stone-100 transition hover:border-stone-500"
                onClick={() => setIsPreviewOpen(false)}
              >
                关闭结果图预览
              </button>
            </div>

            <div className="mt-6 grid gap-4 lg:grid-cols-2">
              <article className="rounded-3xl border border-emerald-700/30 bg-emerald-950/15 p-5">
                <p className="text-sm font-medium text-emerald-200">左侧：基准版本</p>
                <p className="mt-2 text-xs text-emerald-100/80">V{baseVersion.versionNumber}</p>
                {getVersionResults(baseVersion).map((result) => (
                  <div key={`preview-base-${result.id}`} className="mt-4">
                    <div
                      className={`aspect-[4/3] rounded-3xl border border-emerald-700/30 bg-gradient-to-br ${previewAccent(
                        result.imageUrl
                      )} p-5`}
                    >
                      <div className="flex h-full flex-col justify-between rounded-2xl border border-white/10 bg-stone-950/50 p-5 backdrop-blur-sm">
                        <p className="text-xs uppercase tracking-[0.24em] text-emerald-100">{compactPreviewLabel(result.label)}</p>
                        <div className="space-y-2">
                          <p className="text-base font-medium text-stone-100">基准图预览</p>
                          <p className="text-sm text-stone-300">{result.imageUrl}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </article>

              <article className="rounded-3xl border border-sky-700/30 bg-sky-950/15 p-5">
                <p className="text-sm font-medium text-sky-200">右侧：对比版本</p>
                <p className="mt-2 text-xs text-sky-100/80">V{compareVersion.versionNumber}</p>
                {getVersionResults(compareVersion).map((result) => (
                  <div key={`preview-compare-${result.id}`} className="mt-4">
                    <div
                      className={`aspect-[4/3] rounded-3xl border border-sky-700/30 bg-gradient-to-br ${previewAccent(
                        result.imageUrl
                      )} p-5`}
                    >
                      <div className="flex h-full flex-col justify-between rounded-2xl border border-white/10 bg-stone-950/50 p-5 backdrop-blur-sm">
                        <p className="text-xs uppercase tracking-[0.24em] text-sky-100">{compactPreviewLabel(result.label)}</p>
                        <div className="space-y-2">
                          <p className="text-base font-medium text-stone-100">对比图预览</p>
                          <p className="text-sm text-stone-300">{result.imageUrl}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </article>
            </div>
          </div>
        </div>
      ) : null}
    </section>
  );
}
