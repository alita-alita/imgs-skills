import { describe, expect, it } from "vitest";

import { interiorPromptSchema } from "./schema";

describe("interiorPromptSchema", () => {
  it("accepts a valid structured interior prompt", () => {
    const parsed = interiorPromptSchema.parse({
      spaceType: "living-room",
      style: "modern-minimal",
      materials: ["wood", "stone"],
      lighting: "soft daylight",
      cameraAngle: "wide angle",
      decorElements: ["sofa", "floor lamp"],
      negativePrompt: "low quality, cluttered"
    });

    expect(parsed.spaceType).toBe("living-room");
  });
});
