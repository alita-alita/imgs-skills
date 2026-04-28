import type { ImageAnalyzer } from "./model-adapters/base";
import { MockImageAnalyzer } from "./model-adapters/mock";

export async function analyzeImage(input: {
  imageUrl: string;
  industry: string;
  analyzer?: ImageAnalyzer;
}) {
  const analyzer = input.analyzer ?? new MockImageAnalyzer();

  return analyzer.analyze({
    imageUrl: input.imageUrl,
    industry: input.industry
  });
}
