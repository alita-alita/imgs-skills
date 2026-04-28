export interface ImageAnalysisResult {
  subject: string;
  style: string;
  materials: string[];
  lighting: string;
  decorElements: string[];
}

export interface ImageAnalyzer {
  analyze(input: { imageUrl: string; industry: string }): Promise<ImageAnalysisResult>;
}
