import { describe, expect, it } from "vitest";

import { rewritePrompt, rewritePromptZh, summarizeInteriorPrompt, summarizeInteriorPromptZh } from "./rewrite-prompt";

describe("rewritePrompt", () => {
  it("builds a complete interior generation prompt", () => {
    const prompt = rewritePrompt({
      spaceType: "living-room",
      style: "modern-minimal",
      materials: ["oak", "stone", "linen"],
      colorPalette: ["warm white", "stone gray"],
      lighting: "soft daylight",
      cameraAngle: "wide angle",
      decorElements: ["sofa", "floor lamp", "coffee table"],
      outputPurpose: "concept render",
      negativePrompt: "low quality, cluttered"
    });

    expect(prompt).toContain("photorealistic interior render");
    expect(prompt).toContain("featuring oak, stone, and linen materials");
    expect(prompt).toContain("styled with sofa, floor lamp, and coffee table");
    expect(prompt).toContain("Negative prompt: low quality, cluttered");
  });

  it("builds a compact summary for UI chips and cards", () => {
    const summary = summarizeInteriorPrompt({
      spaceType: "bedroom",
      style: "warm-natural",
      materials: ["wood", "plaster"],
      colorPalette: ["beige"],
      lighting: "golden ambient",
      cameraAngle: "eye level",
      decorElements: ["accent chair"],
      outputPurpose: "concept render",
      negativePrompt: "low quality"
    });

    expect(summary).toBe("bedroom, warm natural, wood, plaster, golden ambient");
  });

  it("builds a chinese prompt and summary", () => {
    const prompt = {
      spaceType: "living-room" as const,
      style: "modern-minimal" as const,
      materials: ["oak", "stone", "linen"],
      colorPalette: ["warm white", "stone gray"],
      lighting: "soft daylight" as const,
      cameraAngle: "wide angle" as const,
      decorElements: ["sofa", "floor lamp", "coffee table"],
      outputPurpose: "concept render",
      negativePrompt: "low quality, cluttered"
    };

    expect(rewritePromptZh(prompt)).toContain("现代极简客厅室内设计");
    expect(rewritePromptZh(prompt)).toContain("主要材质包含橡木、石材、亚麻");
    expect(summarizeInteriorPromptZh(prompt)).toBe("客厅，现代极简，橡木，石材，亚麻，柔和日光");
  });
});
