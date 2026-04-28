import type { ImageAnalysisResult, ImageAnalyzer } from "./base";

export class MockImageAnalyzer implements ImageAnalyzer {
  async analyze(input: {
    imageUrl: string;
    industry: string;
  }): Promise<ImageAnalysisResult> {
    if (input.industry !== "interior") {
      return {
        subject: "reference image",
        style: "generic",
        materials: [],
        lighting: "soft daylight",
        decorElements: []
      };
    }

    if (input.imageUrl.includes("living-room")) {
      return {
        subject: "living room",
        style: "modern minimal",
        materials: ["oak", "stone", "linen"],
        lighting: "soft daylight",
        decorElements: ["sofa", "floor lamp", "coffee table"]
      };
    }

    return {
      subject: "interior room",
      style: "warm natural",
      materials: ["wood", "plaster"],
      lighting: "golden ambient",
      decorElements: ["accent chair", "rug"]
    };
  }
}
