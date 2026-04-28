import { NextResponse } from "next/server";

import { mapInteriorAnalysisToPrompt } from "@/features/interior/prompt-mapper";
import { analyzeImage } from "@/lib/prompt-engine/analyze-image";

interface AnalyzeImageRequest {
  imageUrl: string;
  industry: string;
}

export async function POST(request: Request) {
  const body = (await request.json()) as AnalyzeImageRequest;
  const analysis = await analyzeImage({
    imageUrl: body.imageUrl,
    industry: body.industry
  });

  const prompt =
    body.industry === "interior"
      ? mapInteriorAnalysisToPrompt(analysis)
      : analysis;

  return NextResponse.json({
    industry: body.industry,
    prompt
  });
}
