"use client";

import type { InteriorPrompt } from "@/features/interior/schema";

import {
  interiorCameraAngles,
  interiorLightingOptions,
  interiorSpaceTypes,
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
      <label className="flex flex-col gap-2 text-sm text-stone-300">
        空间类型
        <select
          className="rounded-2xl border border-stone-700 bg-stone-950 px-3 py-2 text-stone-100"
          value={value.spaceType}
          onChange={(event) => updateField("spaceType", event.target.value as InteriorPrompt["spaceType"])}
        >
          {interiorSpaceTypes.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      </label>

      <label className="flex flex-col gap-2 text-sm text-stone-300">
        风格
        <select
          className="rounded-2xl border border-stone-700 bg-stone-950 px-3 py-2 text-stone-100"
          value={value.style}
          onChange={(event) => updateField("style", event.target.value as InteriorPrompt["style"])}
        >
          {interiorStyles.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      </label>

      <label className="flex flex-col gap-2 text-sm text-stone-300">
        光线
        <select
          className="rounded-2xl border border-stone-700 bg-stone-950 px-3 py-2 text-stone-100"
          value={value.lighting}
          onChange={(event) => updateField("lighting", event.target.value as InteriorPrompt["lighting"])}
        >
          {interiorLightingOptions.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      </label>

      <label className="flex flex-col gap-2 text-sm text-stone-300">
        镜头视角
        <select
          className="rounded-2xl border border-stone-700 bg-stone-950 px-3 py-2 text-stone-100"
          value={value.cameraAngle}
          onChange={(event) => updateField("cameraAngle", event.target.value as InteriorPrompt["cameraAngle"])}
        >
          {interiorCameraAngles.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      </label>

      <label className="flex flex-col gap-2 text-sm text-stone-300 md:col-span-2">
        材质
        <input
          className="rounded-2xl border border-stone-700 bg-stone-950 px-3 py-2 text-stone-100"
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
        <input
          className="rounded-2xl border border-stone-700 bg-stone-950 px-3 py-2 text-stone-100"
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
        <textarea
          className="min-h-24 rounded-2xl border border-stone-700 bg-stone-950 px-3 py-2 text-stone-100"
          value={value.negativePrompt}
          onChange={(event) => updateField("negativePrompt", event.target.value)}
        />
      </label>
    </div>
  );
}
