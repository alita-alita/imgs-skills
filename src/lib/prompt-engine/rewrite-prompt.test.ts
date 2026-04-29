import { describe, expect, it } from "vitest";

import { rewritePrompt, summarizeInteriorPrompt } from "./rewrite-prompt";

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
});
