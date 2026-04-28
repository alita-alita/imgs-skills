import { NextResponse } from "next/server";

import { listTemplates, saveTemplate } from "@/lib/templates/template-service";

export async function GET() {
  const templates = await listTemplates();

  return NextResponse.json({ templates });
}

export async function POST(request: Request) {
  const body = (await request.json()) as {
    projectId?: string;
    name: string;
    industry: string;
    spaceType?: string;
    structuredPrompt: Record<string, unknown>;
  };

  const template = await saveTemplate(body);

  return NextResponse.json(template, { status: 201 });
}
