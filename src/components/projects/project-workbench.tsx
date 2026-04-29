"use client";

import { useMemo, useState } from "react";

import { interiorPromptPresets } from "@/features/interior/defaults";
import {
  getInteriorCameraAngleLabel,
  getInteriorIndustryLabel,
  getInteriorLightingLabel,
  getInteriorSpaceTypeLabel,
  getInteriorStyleLabel
} from "@/features/interior/labels";
import { interiorPromptSchema, type InteriorPrompt } from "@/features/interior/schema";
import {
  rewritePrompt,
  rewritePromptZh,
  summarizeInteriorPrompt,
  summarizeInteriorPromptZh
} from "@/lib/prompt-engine/rewrite-prompt";

import { PromptEditor } from "@/components/editor/prompt-editor";
import { VersionCompare } from "@/components/history/version-compare";
import { ReferenceImageUploader } from "@/components/assets/reference-image-uploader";
import { BilingualPromptBlock } from "@/components/prompt/bilingual-prompt-block";
import { ResultImage } from "@/components/results/result-image";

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
      isPreferred?: boolean;
      createdAt: Date;
      generatedResults: Array<{
        id: string;
        imageUrl: string;
        label: string | null;
      }>;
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
  selectedTemplate?: {
    id: string;
    name: string;
    spaceType: string | null;
    structuredPrompt: string;
  } | null;
}

export function ProjectWorkbench({ project, selectedTemplate = null }: ProjectWorkbenchProps) {
  function readStructuredPrompt(structuredPromptText: string) {
    return interiorPromptSchema.parse(JSON.parse(structuredPromptText) as unknown);
  }

  const [versions, setVersions] = useState(project.promptVersions);
  const [resultDrafts, setResultDrafts] = useState<Record<string, string>>(() =>
    Object.fromEntries(
      project.promptVersions.flatMap((version) =>
        version.generatedResults.map((result) => [result.id, result.imageUrl] as const)
      )
    )
  );
  const [savingResultId, setSavingResultId] = useState<string | null>(null);
  const [resultUpdateError, setResultUpdateError] = useState<string | null>(null);
  const initialPrompt = useMemo<InteriorPrompt>(() => {
    if (selectedTemplate) {
      return interiorPromptSchema.parse(JSON.parse(selectedTemplate.structuredPrompt) as unknown);
    }

    if (project.promptVersions.length > 0) {
      const latestVersion = project.promptVersions[0];
      return interiorPromptSchema.parse(JSON.parse(latestVersion.structuredPrompt) as unknown);
    }

    const preset =
      project.spaceType && project.spaceType === "bedroom"
        ? interiorPromptPresets["bedroom-warm"]
        : interiorPromptPresets["living-room-modern"];

    return preset;
  }, [project.promptVersions, project.spaceType, selectedTemplate]);

  const [structuredPrompt, setStructuredPrompt] = useState<InteriorPrompt>(initialPrompt);
  const [rawPrompt, setRawPrompt] = useState(
    selectedTemplate
      ? rewritePrompt(initialPrompt)
      : project.promptVersions[0]?.rawPrompt ?? `${initialPrompt.spaceType.replace("-", " ")}, ${initialPrompt.style.replace("-", " ")}`
  );
  const [isSaving, setIsSaving] = useState(false);
  const [isSavingTemplate, setIsSavingTemplate] = useState(false);
  const [referenceImageUrl, setReferenceImageUrl] = useState("/samples/living-room.jpg");
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [preferredVersionId, setPreferredVersionId] = useState(
    project.promptVersions.find((version) => version.isPreferred)?.id ?? null
  );
  const latestVersion = versions[0] ?? null;
  const preferredVersion =
    versions.find((version) => version.id === preferredVersionId) ??
    versions.find((version) => version.isPreferred) ??
    latestVersion;
  const starterTips = [
    `先放一张你喜欢的${getInteriorSpaceTypeLabel(project.spaceType)}参考图`,
    `优先改“${getInteriorStyleLabel(structuredPrompt.style)} / ${getInteriorLightingLabel(structuredPrompt.lighting)} / ${getInteriorCameraAngleLabel(structuredPrompt.cameraAngle)}”`,
    "满意后先保存版本，再决定要不要沉淀成模板"
  ];

  async function handleSaveVersion() {
    setIsSaving(true);

    try {
      const response = await fetch(`/api/projects/${project.id}/versions`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          industry: project.industry,
          rawPrompt,
          structuredPrompt
        })
      });

      if (!response.ok) {
        throw new Error("Failed to save version");
      }

      const nextVersion = (await response.json()) as (typeof project.promptVersions)[number];
      setResultDrafts((currentDrafts) => ({
        ...currentDrafts,
        ...Object.fromEntries(nextVersion.generatedResults.map((result) => [result.id, result.imageUrl] as const))
      }));
      setVersions((currentVersions) => [nextVersion, ...currentVersions]);
    } finally {
      setIsSaving(false);
    }
  }

  async function handleAnalyzeReference() {
    setIsAnalyzing(true);

    try {
      const response = await fetch("/api/analyze-image", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          imageUrl: referenceImageUrl,
          industry: project.industry
        })
      });

      if (!response.ok) {
        throw new Error("Failed to analyze image");
      }

      const body = (await response.json()) as {
        industry: string;
        prompt: InteriorPrompt;
      };

      const nextPrompt = interiorPromptSchema.parse(body.prompt);
      setStructuredPrompt(nextPrompt);
      setRawPrompt(rewritePrompt(nextPrompt));
    } finally {
      setIsAnalyzing(false);
    }
  }

  async function handleSaveTemplate() {
    setIsSavingTemplate(true);

    try {
      const response = await fetch("/api/templates", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          projectId: project.id,
          name: `${project.name}-模板-${versions.length + 1}`,
          industry: project.industry,
          spaceType: structuredPrompt.spaceType,
          structuredPrompt
        })
      });

      if (!response.ok) {
        throw new Error("Failed to save template");
      }
    } finally {
      setIsSavingTemplate(false);
    }
  }

  async function handleUpdateResultPreview(versionId: string, resultId: string) {
    const imageUrl = resultDrafts[resultId]?.trim();

    if (imageUrl == null || imageUrl.length === 0) {
      return;
    }

    setResultUpdateError(null);
    setSavingResultId(resultId);

    try {
      const response = await fetch(`/api/projects/${project.id}/versions`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          versionId,
          resultId,
          imageUrl
        })
      });

      if (!response.ok) {
        throw new Error("Failed to update generated result");
      }

      const updatedResult = (await response.json()) as {
        id: string;
        imageUrl: string;
        label: string | null;
      };

      setResultDrafts((currentDrafts) => ({
        ...currentDrafts,
        [updatedResult.id]: updatedResult.imageUrl
      }));

      setVersions((currentVersions) =>
        currentVersions.map((version) =>
          version.id !== versionId
            ? version
            : {
                ...version,
                generatedResults: version.generatedResults.map((result) =>
                  result.id === updatedResult.id ? { ...result, imageUrl: updatedResult.imageUrl } : result
                )
              }
        )
      );
    } catch {
      setResultUpdateError("这张结果图没有更新成功，请再试一次。");
    } finally {
      setSavingResultId(null);
    }
  }

  async function handleSetPreferredVersion(versionId: string) {
    const response = await fetch(`/api/projects/${project.id}/versions`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        action: "setPreferred",
        versionId
      })
    });

    if (!response.ok) {
      throw new Error("Failed to set preferred version");
    }

    setPreferredVersionId(versionId);
    setVersions((currentVersions) =>
      currentVersions.map((version) => ({
        ...version,
        isPreferred: version.id === versionId
      }))
    );
  }

  async function handleUploadResultPreview(resultId: string, file: File | null) {
    if (file == null) {
      return;
    }

    const fileReader = new FileReader();

    fileReader.onload = () => {
      if (typeof fileReader.result !== "string") {
        return;
      }

      setResultDrafts((currentDrafts) => ({
        ...currentDrafts,
        [resultId]: fileReader.result as string
      }));
    };

    fileReader.readAsDataURL(file);
  }

  return (
    <section className="flex flex-col gap-6">
      <section className="overflow-hidden rounded-[2rem] border border-white/10 bg-[radial-gradient(circle_at_top_left,_rgba(245,208,143,0.14),_transparent_32%),linear-gradient(180deg,rgba(30,25,21,0.92),rgba(17,14,12,0.98))] p-6 shadow-[0_24px_64px_rgba(0,0,0,0.22)] md:p-7">
        <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="space-y-5">
            <div className="inline-flex items-center rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[11px] uppercase tracking-[0.3em] text-stone-300">
              第一次使用建议
            </div>
            <div>
              <h2 className="text-2xl font-semibold tracking-tight text-stone-50 md:text-3xl">先按这 3 步走，你会快很多</h2>
              <p className="mt-3 max-w-3xl text-base leading-8 text-stone-300">
                这页现在优先服务第一次上手的人。你不用先理解全部字段，先让系统拆图，再改几个关键项，最后保存版本就够了。
              </p>
            </div>
            <div className="grid gap-3 md:grid-cols-3">
              {[
                ["01", "放参考图", "先上传或粘贴链接，系统会给你一个能继续改的草稿。"],
                ["02", "调风格与材质", "重点只看空间、风格、光线、材质，不必每项都改。"],
                ["03", "保存版本", "满意就存版本，再选一个最终方案或转成模板。"]
              ].map(([step, title, description]) => (
                <article key={step} className="rounded-3xl border border-white/10 bg-white/5 p-4">
                  <p className="text-xs uppercase tracking-[0.24em] text-stone-500">{step}</p>
                  <h3 className="mt-3 text-lg font-medium text-stone-100">{title}</h3>
                  <p className="mt-2 text-sm leading-7 text-stone-400">{description}</p>
                </article>
              ))}
            </div>
          </div>

          <aside className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
            <article className="rounded-3xl border border-white/10 bg-white/5 p-4">
              <p className="text-xs uppercase tracking-[0.24em] text-stone-500">项目定位</p>
              <h3 className="mt-3 text-xl font-medium text-stone-100">{getInteriorSpaceTypeLabel(project.spaceType)}</h3>
              <p className="mt-2 text-sm text-stone-400">{getInteriorIndustryLabel(project.industry)}</p>
            </article>
            <article className="rounded-3xl border border-white/10 bg-white/5 p-4">
              <p className="text-xs uppercase tracking-[0.24em] text-stone-500">当前进度</p>
              <div className="mt-3 space-y-2 text-sm text-stone-300">
                <p>参考图 {project.referenceImages.length} 张</p>
                <p>模板 {project.templates.length} 个</p>
                <p>版本 {versions.length} 条</p>
              </div>
            </article>
            <article className="rounded-3xl border border-emerald-700/30 bg-emerald-950/20 p-4 sm:col-span-2 lg:col-span-1">
              <p className="text-xs uppercase tracking-[0.24em] text-emerald-200">当前草稿摘要</p>
              <p className="mt-2 text-xs leading-6 text-stone-400">这里只看方向摘要，不是最终可直接拿去生图的完整 Prompt。</p>
              <p className="mt-3 text-sm leading-7 text-stone-200">{summarizeInteriorPromptZh(structuredPrompt)}</p>
              <p className="mt-2 text-xs leading-6 text-stone-500">{summarizeInteriorPrompt(structuredPrompt)}</p>
            </article>
          </aside>
        </div>
      </section>

      <section className="grid gap-6 xl:grid-cols-[1fr_1.2fr_1fr]">
        <div className="rounded-[2rem] border border-white/10 bg-[rgba(31,26,22,0.82)] p-5 shadow-[0_20px_50px_rgba(0,0,0,0.18)]">
          <p className="text-xs uppercase tracking-[0.24em] text-stone-500">Step 1</p>
          <h2 className="mt-3 text-2xl font-medium text-stone-100">先放参考图</h2>
          <p className="mt-2 text-sm leading-7 text-stone-400">可以贴链接，也可以直接上传本地图片。第一次先用 1 张图就够了。</p>
          <div className="mt-5 flex flex-wrap gap-2 text-sm text-stone-300">
            <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1">{getInteriorSpaceTypeLabel(project.spaceType)}</span>
            <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1">{getInteriorIndustryLabel(project.industry)}</span>
          </div>
          {selectedTemplate ? (
            <div className="mt-5 rounded-2xl border border-sky-700/40 bg-sky-950/20 p-4 text-sm leading-7 text-sky-100">
              已从模板 <span className="font-medium">{selectedTemplate.name}</span> 载入当前草稿，可以直接继续编辑并保存为新版本。
            </div>
          ) : null}
          <ReferenceImageUploader
            value={referenceImageUrl}
            isAnalyzing={isAnalyzing}
            onChange={setReferenceImageUrl}
            onAnalyze={handleAnalyzeReference}
          />
        </div>

        <div className="rounded-[2rem] border border-white/10 bg-[rgba(31,26,22,0.82)] p-5 shadow-[0_20px_50px_rgba(0,0,0,0.18)]">
          <p className="text-xs uppercase tracking-[0.24em] text-stone-500">Step 2</p>
          <h2 className="mt-3 text-2xl font-medium text-stone-100">再改几个关键字段</h2>
          <p className="mt-2 text-sm leading-7 text-stone-400">先改最影响出图感觉的字段，再决定要不要继续深入原始 Prompt。</p>
          <div className="mt-5 flex flex-wrap gap-2">
            {starterTips.map((tip) => (
              <span key={tip} className="rounded-full border border-white/10 bg-white/5 px-3 py-2 text-xs text-stone-300">
                {tip}
              </span>
            ))}
          </div>
          <div className="mt-5">
            <PromptEditor
              industry="interior"
              value={structuredPrompt}
              rawValue={rawPrompt}
              onChange={(nextStructuredPrompt, nextRawPrompt) => {
                setStructuredPrompt(nextStructuredPrompt);
                setRawPrompt(nextRawPrompt);
              }}
            />
          </div>
        </div>

        <div className="rounded-[2rem] border border-white/10 bg-[rgba(31,26,22,0.82)] p-5 shadow-[0_20px_50px_rgba(0,0,0,0.18)]">
          <p className="text-xs uppercase tracking-[0.24em] text-stone-500">Step 3</p>
          <h2 className="mt-3 text-2xl font-medium text-stone-100">最后保存版本</h2>
          <p className="mt-2 text-sm leading-7 text-stone-400">先把结果存下来，再选最终方案；确定好后再沉淀成模板。</p>
          <div className="mt-5 flex flex-wrap gap-3">
            <button
              type="button"
              className="rounded-full bg-[#f5d08f] px-5 py-3 text-sm font-medium text-stone-900 transition hover:bg-[#f8ddb0] disabled:cursor-not-allowed disabled:opacity-60"
              onClick={handleSaveVersion}
              disabled={isSaving}
            >
              {isSaving ? "保存中..." : "保存当前版本"}
            </button>
            <button
              type="button"
              className="rounded-full border border-white/10 bg-white/5 px-5 py-3 text-sm text-stone-100 transition hover:border-white/20 hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-60"
              onClick={handleSaveTemplate}
              disabled={isSavingTemplate}
            >
              {isSavingTemplate ? "模板保存中..." : "保存为模板"}
            </button>
          </div>
          <div className="mt-5 rounded-3xl border border-emerald-700/30 bg-emerald-950/20 p-4">
            <p className="text-xs uppercase tracking-[0.24em] text-emerald-200">当前完整 Prompt 草稿</p>
            <p className="mt-2 text-xs leading-6 text-stone-400">这里同时给出中文和英文两套完整 Prompt。英文版适合直接投喂模型，中文版适合校对创作意图。</p>
            <div className="mt-4">
              <BilingualPromptBlock
                zhPrompt={rewritePromptZh(structuredPrompt)}
                enPrompt={rawPrompt}
                zhLabel="当前中文 Prompt"
                enLabel="Current English Prompt"
              />
            </div>
          </div>
          <div className="mt-4 rounded-3xl border border-amber-700/30 bg-amber-950/15 p-4">
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="text-xs uppercase tracking-[0.24em] text-amber-200">最终提示词</p>
                <p className="mt-2 text-sm leading-7 text-stone-300">
                  你设成“最终方案”的那一版，会被当成当前项目的最终交付 Prompt。
                </p>
              </div>
              <span className="rounded-full border border-amber-600/40 bg-amber-500/10 px-3 py-1 text-xs text-amber-100">
                {preferredVersion ? `V${preferredVersion.versionNumber}` : "未设置"}
              </span>
            </div>
            <div className="mt-4">
              <BilingualPromptBlock
                zhPrompt={
                  preferredVersion
                    ? rewritePromptZh(readStructuredPrompt(preferredVersion.structuredPrompt))
                    : rewritePromptZh(structuredPrompt)
                }
                enPrompt={preferredVersion?.rawPrompt ?? rawPrompt}
                zhLabel="最终中文 Prompt"
                enLabel="Final English Prompt"
              />
            </div>
          </div>
          {latestVersion ? (
            <div className="mt-4 rounded-3xl border border-white/10 bg-white/5 p-4">
              <p className="text-sm font-medium text-stone-100">最近一次保存</p>
              <p className="mt-2 text-sm leading-7 text-stone-300">V{latestVersion.versionNumber} · {latestVersion.createdAt.toLocaleString("zh-CN", { hour12: false })}</p>
              <p className="mt-3 text-sm leading-7 text-stone-400">{latestVersion.rawPrompt}</p>
            </div>
          ) : null}
        </div>
      </section>

      <section className="rounded-[2rem] border border-white/10 bg-[rgba(31,26,22,0.82)] p-5 shadow-[0_20px_50px_rgba(0,0,0,0.18)]">
        <div className="flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.24em] text-stone-500">已保存版本</p>
            <h2 className="mt-2 text-2xl font-medium text-stone-100">把每次修改都沉淀下来</h2>
            <p className="mt-2 text-sm leading-7 text-stone-400">当你觉得某一版更接近想要的感觉，就把它设成最终方案。</p>
          </div>
          <div className="flex flex-wrap gap-2">
            <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-stone-300">版本数 {versions.length}</span>
            <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-stone-300">
              最终方案 {preferredVersionId ? "已设置" : "待选择"}
            </span>
          </div>
        </div>

        <div className="mt-5 grid gap-4 lg:grid-cols-2">
          {versions.length === 0 ? (
            <p className="text-sm text-stone-400">还没有保存版本，先在上面分析参考图或调整字段后保存一次。</p>
          ) : (
            versions.map((version) => (
              <article key={version.id} className="rounded-3xl border border-white/10 bg-[rgba(18,15,13,0.85)] p-5">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2">
                    <p className="text-base font-medium text-stone-100">版本 V{version.versionNumber}</p>
                    {version.isPreferred ? (
                      <span className="rounded-full bg-amber-100 px-2.5 py-1 text-xs font-medium text-amber-900">最终方案</span>
                    ) : null}
                  </div>
                  <button
                    type="button"
                    className="rounded-full border border-amber-700/50 px-3 py-2 text-xs text-amber-100 transition hover:border-amber-500"
                    onClick={() => handleSetPreferredVersion(version.id)}
                  >
                    {preferredVersionId === version.id ? "当前最终方案" : "设为最终方案"}
                  </button>
                </div>
                <div className="mt-4 rounded-2xl border border-white/10 bg-white/5 p-4">
                  <p className="text-xs uppercase tracking-[0.24em] text-stone-500">版本完整 Prompt</p>
                  <div className="mt-4">
                    <BilingualPromptBlock
                      zhPrompt={rewritePromptZh(readStructuredPrompt(version.structuredPrompt))}
                      enPrompt={version.rawPrompt}
                      zhLabel="中文版本 Prompt"
                      enLabel="English Version Prompt"
                    />
                  </div>
                </div>
                {version.generatedResults.map((result) => (
                  <div key={result.id} className="mt-4 rounded-3xl border border-white/10 bg-white/5 p-4">
                    <div className="grid gap-4 lg:grid-cols-[0.8fr_1.2fr]">
                      <div className="space-y-3">
                        <p className="text-xs uppercase tracking-[0.24em] text-stone-400">{result.label ?? "结果预览"}</p>
                        <ResultImage
                          src={resultDrafts[result.id] ?? result.imageUrl}
                          alt={`版本 V${version.versionNumber} 结果图`}
                          caption={`版本 V${version.versionNumber} 结果图`}
                        />
                      </div>

                      <div className="space-y-4">
                        <label className="flex flex-col gap-2 text-sm text-stone-300">
                          版本 V{version.versionNumber} 结果图 URL
                          <input
                            className="rounded-2xl border border-stone-700 bg-stone-950 px-3 py-3 text-stone-100"
                            value={resultDrafts[result.id] ?? result.imageUrl}
                            onChange={(event) =>
                              setResultDrafts((currentDrafts) => ({
                                ...currentDrafts,
                                [result.id]: event.target.value
                              }))
                            }
                          />
                        </label>
                        <p className="text-xs leading-6 text-stone-500">
                          可以直接填真实图片 URL，或者上传本地图片。左边的结果图会立即按你当前填写的内容显示。
                        </p>
                        <div className="mt-3 flex flex-col gap-2 text-sm text-stone-300">
                          <span>上传版本 V{version.versionNumber} 结果图</span>
                          <input
                            type="file"
                            accept="image/*"
                            aria-label={`上传版本 V${version.versionNumber} 结果图`}
                            className="rounded-2xl border border-dashed border-stone-700 bg-stone-950 px-3 py-3 text-stone-100 file:mr-3 file:rounded-full file:border-0 file:bg-stone-100 file:px-3 file:py-1.5 file:text-sm file:font-medium file:text-stone-900"
                            onChange={(event) => handleUploadResultPreview(result.id, event.target.files?.[0] ?? null)}
                          />
                        </div>
                        <button
                          type="button"
                          className="rounded-full border border-white/10 bg-white/5 px-4 py-3 text-sm text-stone-100 transition hover:border-white/20 hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-60"
                          onClick={() => handleUpdateResultPreview(version.id, result.id)}
                          disabled={savingResultId === result.id}
                        >
                          {savingResultId === result.id
                            ? `更新版本 V${version.versionNumber} 中...`
                            : `更新版本 V${version.versionNumber} 结果图`}
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </article>
            ))
          )}
        </div>
        {resultUpdateError ? (
          <p className="mt-4 rounded-2xl border border-rose-700/30 bg-rose-950/20 px-4 py-3 text-sm text-rose-100">
            {resultUpdateError}
          </p>
        ) : null}
      </section>

      <VersionCompare projectName={project.name} versions={versions} />
    </section>
  );
}
