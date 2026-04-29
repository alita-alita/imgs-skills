"use client";

import { useState } from "react";

import type { InteriorPrompt } from "@/features/interior/schema";
import { rewritePrompt, rewritePromptZh } from "@/lib/prompt-engine/rewrite-prompt";

import { RawPromptPanel } from "./raw-prompt-panel";
import { StructuredPromptForm } from "./structured-prompt-form";

interface PromptEditorProps {
  industry: "interior";
  value: InteriorPrompt;
  rawValue: string;
  onChange: (value: InteriorPrompt, rawPrompt: string) => void;
}

export function PromptEditor({ industry, value, rawValue, onChange }: PromptEditorProps) {
  const [mode, setMode] = useState<"structured" | "raw">("structured");

  if (industry !== "interior") {
    return null;
  }

  return (
    <div className="flex flex-col gap-4">
      <div className="flex gap-2">
        <button
          type="button"
          className={`rounded-full px-4 py-2 text-sm ${
            mode === "structured" ? "bg-stone-100 text-stone-900" : "border border-stone-700 text-stone-200"
          }`}
          onClick={() => setMode("structured")}
        >
          结构化字段
        </button>
        <button
          type="button"
          className={`rounded-full px-4 py-2 text-sm ${
            mode === "raw" ? "bg-stone-100 text-stone-900" : "border border-stone-700 text-stone-200"
          }`}
          onClick={() => setMode("raw")}
        >
          原始 Prompt
        </button>
      </div>

      {mode === "structured" ? (
        <StructuredPromptForm
          value={value}
          onChange={(nextValue) => {
            onChange(nextValue, rewritePrompt(nextValue));
          }}
        />
      ) : (
        <RawPromptPanel
          value={rawValue}
          translatedValue={rewritePromptZh(value)}
          onChange={(nextRawPrompt) => onChange(value, nextRawPrompt)}
        />
      )}
    </div>
  );
}
