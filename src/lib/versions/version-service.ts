import { db } from "@/lib/db";

export interface SavePromptVersionInput {
  projectId: string;
  industry: string;
  rawPrompt: string;
  structuredPrompt: Record<string, unknown>;
}

export interface UpdateGeneratedResultPreviewInput {
  resultId: string;
  imageUrl: string;
}

export interface SetPreferredPromptVersionInput {
  projectId: string;
  versionId: string;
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

  const version = await db.promptVersion.create({
    data: {
      projectId: input.projectId,
      industry: input.industry,
      versionNumber,
      rawPrompt: input.rawPrompt,
      structuredPrompt: JSON.stringify(input.structuredPrompt)
    }
  });

  await db.generatedResult.create({
    data: {
      promptVersionId: version.id,
      imageUrl: `/generated/interior/${input.projectId}/version-${versionNumber}.jpg`,
      label: "结果预览"
    }
  });

  return db.promptVersion.findUniqueOrThrow({
    where: {
      id: version.id
    },
    include: {
      generatedResults: true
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
    },
    include: {
      generatedResults: true
    }
  });
}

export async function updateGeneratedResultPreview(input: UpdateGeneratedResultPreviewInput) {
  return db.generatedResult.update({
    where: {
      id: input.resultId
    },
    data: {
      imageUrl: input.imageUrl
    }
  });
}

export async function setPreferredPromptVersion(input: SetPreferredPromptVersionInput) {
  await db.$transaction([
    db.promptVersion.updateMany({
      where: {
        projectId: input.projectId
      },
      data: {
        isPreferred: false
      }
    }),
    db.promptVersion.update({
      where: {
        id: input.versionId
      },
      data: {
        isPreferred: true
      }
    })
  ]);

  return db.promptVersion.findUniqueOrThrow({
    where: {
      id: input.versionId
    },
    include: {
      generatedResults: true
    }
  });
}
