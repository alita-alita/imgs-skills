"use client";

import { useMemo, useState } from "react";

import { interiorPromptPresets } from "@/features/interior/defaults";
import { interiorPromptSchema, type InteriorPrompt } from "@/features/interior/schema";
import { rewritePrompt } from "@/lib/prompt-engine/rewrite-prompt";

import { PromptEditor } from "@/components/editor/prompt-editor";
import { VersionCompare } from "@/components/history/version-compare";
import { ReferenceImageUploader } from "@/components/assets/reference-image-uploader";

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
  const [versions, setVersions] = useState(project.promptVersions);
  const [resultDrafts, setResultDrafts] = useState<Record<string, string>>(() =>
    Object.fromEntries(
      project.promptVersions.flatMap((version) =>
        version.generatedResults.map((result) => [result.id, result.imageUrl] as const)
      )
    )
  );
  const [savingResultId, setSavingResultId] = useState<string | null>(null);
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

    setSavingResultId(resultId);

    try {
      const response = await fetch(`/api/projects/${project.id}/versions`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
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
    <section className="grid gap-6 lg:grid-cols-[1.1fr_1.2fr_1fr]">
      <div className="rounded-3xl border border-stone-800 bg-stone-900/70 p-5">
        <h2 className="text-lg font-medium text-stone-100">参考图与项目信息</h2>
        <div className="mt-4 flex flex-col gap-3 text-sm text-stone-300">
          <p>空间类型：{project.spaceType ?? "unspecified"}</p>
          <p>行业：{project.industry}</p>
          <p>参考图数量：{project.referenceImages.length}</p>
          <p>模板数量：{project.templates.length}</p>
        </div>
        {selectedTemplate ? (
          <div className="mt-5 rounded-2xl border border-sky-700/40 bg-sky-950/20 p-4 text-sm text-sky-100">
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

      <div className="rounded-3xl border border-stone-800 bg-stone-900/70 p-5">
        <h2 className="text-lg font-medium text-stone-100">Prompt 编辑器</h2>
        <p className="mt-2 text-sm text-stone-400">先用结构化方式编辑，再切换到原始 Prompt 检查文本表达。</p>
        <div className="mt-4">
          <PromptEditor
            industry="interior"
            value={structuredPrompt}
            onChange={(nextStructuredPrompt, nextRawPrompt) => {
              setStructuredPrompt(nextStructuredPrompt);
              setRawPrompt(nextRawPrompt);
            }}
          />
        </div>
      </div>

      <div className="rounded-3xl border border-stone-800 bg-stone-900/70 p-5">
        <h2 className="text-lg font-medium text-stone-100">Prompt 版本</h2>
        <p className="mt-2 text-sm text-stone-400">当前原始 Prompt 会随着结构化字段变化实时更新。</p>
        <div className="mt-4">
          <button
            type="button"
            className="rounded-full bg-stone-100 px-4 py-2 text-sm font-medium text-stone-900 transition hover:bg-white disabled:cursor-not-allowed disabled:opacity-60"
            onClick={handleSaveVersion}
            disabled={isSaving}
          >
            {isSaving ? "保存中..." : "保存当前版本"}
          </button>
          <button
            type="button"
            className="ml-3 rounded-full border border-stone-700 px-4 py-2 text-sm text-stone-100 transition hover:border-stone-500 disabled:cursor-not-allowed disabled:opacity-60"
            onClick={handleSaveTemplate}
            disabled={isSavingTemplate}
          >
            {isSavingTemplate ? "模板保存中..." : "保存为模板"}
          </button>
        </div>
        <div className="mt-4 flex flex-col gap-3">
          <article className="rounded-2xl border border-emerald-700/40 bg-emerald-950/30 p-4">
            <p className="text-sm font-medium text-emerald-200">当前草稿</p>
            <p className="mt-2 text-sm text-stone-200">{rawPrompt}</p>
          </article>
          {versions.length === 0 ? (
            <p className="text-sm text-stone-400">还没有保存版本，下一步会把编辑器和保存动作接进这里。</p>
          ) : (
            versions.map((version) => (
              <article key={version.id} className="rounded-2xl border border-stone-800 bg-stone-950/70 p-4">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2">
                    <p className="text-sm font-medium text-stone-100">版本 V{version.versionNumber}</p>
                    {version.isPreferred ? (
                      <span className="rounded-full bg-amber-100 px-2.5 py-1 text-xs font-medium text-amber-900">首选方案</span>
                    ) : null}
                  </div>
                  <button
                    type="button"
                    className="rounded-full border border-amber-700/50 px-3 py-1.5 text-xs text-amber-100 transition hover:border-amber-500"
                    onClick={() => handleSetPreferredVersion(version.id)}
                  >
                    {preferredVersionId === version.id ? "当前首选方案" : "设为首选方案"}
                  </button>
                </div>
                <p className="mt-2 text-sm text-stone-300">{version.rawPrompt}</p>
                {version.generatedResults.map((result) => (
                  <div key={result.id} className="mt-3 rounded-2xl border border-stone-800 bg-stone-900/60 p-3">
                    <label className="flex flex-col gap-2 text-sm text-stone-300">
                      版本 V{version.versionNumber} 结果图 URL
                      <input
                        className="rounded-2xl border border-stone-700 bg-stone-950 px-3 py-2 text-stone-100"
                        value={resultDrafts[result.id] ?? result.imageUrl}
                        onChange={(event) =>
                          setResultDrafts((currentDrafts) => ({
                            ...currentDrafts,
                            [result.id]: event.target.value
                          }))
                        }
                      />
                    </label>
                    <div className="mt-3 flex flex-col gap-2 text-sm text-stone-300">
                      <span>上传版本 V{version.versionNumber} 结果图</span>
                      <input
                        type="file"
                        accept="image/*"
                        aria-label={`上传版本 V${version.versionNumber} 结果图`}
                        className="rounded-2xl border border-dashed border-stone-700 bg-stone-950 px-3 py-2 text-stone-100 file:mr-3 file:rounded-full file:border-0 file:bg-stone-100 file:px-3 file:py-1.5 file:text-sm file:font-medium file:text-stone-900"
                        onChange={(event) => handleUploadResultPreview(result.id, event.target.files?.[0] ?? null)}
                      />
                    </div>
                    <button
                      type="button"
                      className="mt-3 rounded-full border border-stone-700 px-4 py-2 text-sm text-stone-100 transition hover:border-stone-500 disabled:cursor-not-allowed disabled:opacity-60"
                      onClick={() => handleUpdateResultPreview(version.id, result.id)}
                      disabled={savingResultId === result.id}
                    >
                      {savingResultId === result.id
                        ? `更新版本 V${version.versionNumber} 中...`
                        : `更新版本 V${version.versionNumber} 结果图`}
                    </button>
                  </div>
                ))}
              </article>
            ))
          )}
        </div>
      </div>

      <VersionCompare projectName={project.name} versions={versions} />
    </section>
  );
}
