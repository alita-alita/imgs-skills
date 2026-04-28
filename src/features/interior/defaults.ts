import type { InteriorPrompt } from "./schema";

export const interiorPromptPresets: Record<string, InteriorPrompt> = {
  "living-room-modern": {
    spaceType: "living-room",
    style: "modern-minimal",
    materials: ["oak", "stone", "linen"],
    colorPalette: ["warm white", "oak brown", "stone gray"],
    lighting: "soft daylight",
    cameraAngle: "wide angle",
    decorElements: ["sofa", "floor lamp", "coffee table"],
    outputPurpose: "concept render",
    negativePrompt: "low quality, cluttered, distorted furniture"
  },
  "bedroom-warm": {
    spaceType: "bedroom",
    style: "warm-natural",
    materials: ["wood", "cotton", "plaster"],
    colorPalette: ["beige", "walnut", "cream"],
    lighting: "golden ambient",
    cameraAngle: "eye level",
    decorElements: ["bedside lamp", "textured rug", "curtains"],
    outputPurpose: "concept render",
    negativePrompt: "messy bedding, noisy details, low resolution"
  },
  "storefront-commercial": {
    spaceType: "storefront-commercial",
    style: "commercial-display",
    materials: ["glass", "metal", "polished stone"],
    colorPalette: ["charcoal", "ivory", "metallic gray"],
    lighting: "studio contrast",
    cameraAngle: "corner perspective",
    decorElements: ["signage", "display rack", "feature lighting"],
    outputPurpose: "proposal render",
    negativePrompt: "warped geometry, empty storefront, dark exposure"
  }
};
