import { db } from "@/lib/db";

export interface SavePromptVersionInput {
  projectId: string;
  industry: string;
  rawPrompt: string;
  structuredPrompt: Record<string, unknown>;
}

export async function savePromptVersion(input: SavePromptVersionInput) {
  const latestVersion = await db.promptVersion.findFirst({
    where: {
      projectId: input.projectId
    },
    orderBy: {
      versionNumber: "desc"
    }
  });

  const versionNumber = (latestVersion?.versionNumber ?? 0) + 1;

  return db.promptVersion.create({
    data: {
      projectId: input.projectId,
      industry: input.industry,
      versionNumber,
      rawPrompt: input.rawPrompt,
      structuredPrompt: JSON.stringify(input.structuredPrompt)
    }
  });
}

export async function listPromptVersions(projectId: string) {
  return db.promptVersion.findMany({
    where: {
      projectId
    },
    orderBy: {
      versionNumber: "desc"
    }
  });
}
