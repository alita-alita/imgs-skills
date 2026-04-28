import type { InteriorPrompt } from "./schema";

import { interiorPromptSchema } from "./schema";

export function mapInteriorAnalysisToPrompt(input: {
  subject: string;
  style: string;
  materials: string[];
  lighting: string;
  decorElements: string[];
}): InteriorPrompt {
  const mapped = {
    spaceType: input.subject.includes("living") ? "living-room" : "bedroom",
    style: input.style.includes("minimal") ? "modern-minimal" : "warm-natural",
    materials: input.materials,
    colorPalette: input.style.includes("minimal")
      ? ["warm white", "oak brown", "stone gray"]
      : ["cream", "walnut", "beige"],
    lighting: input.lighting === "golden ambient" ? "golden ambient" : "soft daylight",
    cameraAngle: input.subject.includes("living") ? "wide angle" : "eye level",
    decorElements: input.decorElements,
    outputPurpose: "concept render",
    negativePrompt: "low quality, cluttered"
  };

  return interiorPromptSchema.parse(mapped);
}
