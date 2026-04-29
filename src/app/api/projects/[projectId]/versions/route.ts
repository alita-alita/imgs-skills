import { NextResponse } from "next/server";

import {
  listPromptVersions,
  savePromptVersion,
  setPreferredPromptVersion,
  updateGeneratedResultPreview
} from "@/lib/versions/version-service";

export async function GET(
  _request: Request,
  context: { params: Promise<{ projectId: string }> }
) {
  const { projectId } = await context.params;
  const versions = await listPromptVersions(projectId);

  return NextResponse.json({ versions });
}

export async function POST(
  request: Request,
  context: { params: Promise<{ projectId: string }> }
) {
  const { projectId } = await context.params;
  const body = (await request.json()) as {
    industry: string;
    rawPrompt: string;
    structuredPrompt: Record<string, unknown>;
  };

  const version = await savePromptVersion({
    projectId,
    industry: body.industry,
    rawPrompt: body.rawPrompt,
    structuredPrompt: body.structuredPrompt
  });

  return NextResponse.json(version, { status: 201 });
}

export async function PATCH(
  request: Request,
  context: { params: Promise<{ projectId: string }> }
) {
  const { projectId } = await context.params;
  const body = (await request.json()) as
    | {
        versionId: string;
        resultId: string;
        imageUrl: string;
      }
    | {
        versionId: string;
        action: "setPreferred";
      };

  if ("action" in body && body.action === "setPreferred") {
    const version = await setPreferredPromptVersion({
      projectId,
      versionId: body.versionId
    });

    return NextResponse.json(version);
  }

  const result = await updateGeneratedResultPreview({
    projectId,
    versionId: body.versionId,
    resultId: body.resultId,
    imageUrl: body.imageUrl
  });

  return NextResponse.json(result);
}
