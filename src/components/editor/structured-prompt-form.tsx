"use client";

import type { InteriorPrompt } from "@/features/interior/schema";

import {
  interiorCameraAngleLabels,
  interiorCameraAngles,
  interiorLightingLabels,
  interiorLightingOptions,
  interiorSpaceTypeLabels,
  interiorSpaceTypes,
  interiorStyleLabels,
  interiorStyles
} from "@/features/interior/field-options";

interface StructuredPromptFormProps {
  value: InteriorPrompt;
  onChange: (value: InteriorPrompt) => void;
}

export function StructuredPromptForm({ value, onChange }: StructuredPromptFormProps) {
  const updateField = <K extends keyof InteriorPrompt>(field: K, fieldValue: InteriorPrompt[K]) => {
    onChange({
      ...value,
      [field]: fieldValue
    });
  };

  return (
    <div className="grid gap-4 md:grid-cols-2">
      <div className="md:col-span-2 rounded-3xl border border-stone-800 bg-stone-950/60 p-4 text-sm text-stone-300">
        <p className="font-medium text-stone-100">不用一次写完整 Prompt</p>
        <p className="mt-1 text-stone-400">
          先改最关键的 4 项：空间、风格、光线、材质。下面的草稿会自动同步成更完整的提示词。
        </p>
      </div>

      <label className="flex flex-col gap-2 text-sm text-stone-300">
        空间类型
        <select
          className="rounded-2xl border border-stone-700 bg-stone-950 px-3 py-3 text-stone-100"
          value={value.spaceType}
          onChange={(event) => updateField("spaceType", event.target.value as InteriorPrompt["spaceType"])}
        >
          {interiorSpaceTypes.map((option) => (
            <option key={option} value={option}>
              {interiorSpaceTypeLabels[option]}
            </option>
          ))}
        </select>
      </label>

      <label className="flex flex-col gap-2 text-sm text-stone-300">
        风格
        <select
          className="rounded-2xl border border-stone-700 bg-stone-950 px-3 py-3 text-stone-100"
          value={value.style}
          onChange={(event) => updateField("style", event.target.value as InteriorPrompt["style"])}
        >
          {interiorStyles.map((option) => (
            <option key={option} value={option}>
              {interiorStyleLabels[option]}
            </option>
          ))}
        </select>
      </label>

      <label className="flex flex-col gap-2 text-sm text-stone-300">
        光线
        <select
          className="rounded-2xl border border-stone-700 bg-stone-950 px-3 py-3 text-stone-100"
          value={value.lighting}
          onChange={(event) => updateField("lighting", event.target.value as InteriorPrompt["lighting"])}
        >
          {interiorLightingOptions.map((option) => (
            <option key={option} value={option}>
              {interiorLightingLabels[option]}
            </option>
          ))}
        </select>
      </label>

      <label className="flex flex-col gap-2 text-sm text-stone-300">
        镜头视角
        <select
          className="rounded-2xl border border-stone-700 bg-stone-950 px-3 py-3 text-stone-100"
          value={value.cameraAngle}
          onChange={(event) => updateField("cameraAngle", event.target.value as InteriorPrompt["cameraAngle"])}
        >
          {interiorCameraAngles.map((option) => (
            <option key={option} value={option}>
              {interiorCameraAngleLabels[option]}
            </option>
          ))}
        </select>
      </label>

      <label className="flex flex-col gap-2 text-sm text-stone-300 md:col-span-2">
        材质
        <span className="text-xs text-stone-500">用逗号分隔，比如：橡木, 石材, 亚麻</span>
        <input
          className="rounded-2xl border border-stone-700 bg-stone-950 px-3 py-3 text-stone-100"
          value={value.materials.join(", ")}
          onChange={(event) =>
            updateField(
              "materials",
              event.target.value
                .split(",")
                .map((item) => item.trim())
                .filter(Boolean)
            )
          }
        />
      </label>

      <label className="flex flex-col gap-2 text-sm text-stone-300 md:col-span-2">
        软装元素
        <span className="text-xs text-stone-500">比如：沙发, 边几, 落地灯, 绿植</span>
        <input
          className="rounded-2xl border border-stone-700 bg-stone-950 px-3 py-3 text-stone-100"
          value={value.decorElements.join(", ")}
          onChange={(event) =>
            updateField(
              "decorElements",
              event.target.value
                .split(",")
                .map((item) => item.trim())
                .filter(Boolean)
            )
          }
        />
      </label>

      <label className="flex flex-col gap-2 text-sm text-stone-300 md:col-span-2">
        负面词
        <span className="text-xs text-stone-500">告诉模型不要出现什么，例如：杂乱、过曝、低清晰度</span>
        <textarea
          className="min-h-28 rounded-2xl border border-stone-700 bg-stone-950 px-3 py-3 text-stone-100"
          value={value.negativePrompt}
          onChange={(event) => updateField("negativePrompt", event.target.value)}
        />
      </label>
    </div>
  );
}
