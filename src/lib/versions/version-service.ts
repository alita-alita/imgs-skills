import { db } from "@/lib/db";

export interface SavePromptVersionInput {
  projectId: string;
  industry: string;
  rawPrompt: string;
  structuredPrompt: Record<string, unknown>;
}

export interface UpdateGeneratedResultPreviewInput {
  projectId: string;
  versionId: string;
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
  const version = await db.promptVersion.findFirst({
    where: {
      id: input.versionId,
      projectId: input.projectId
    },
    include: {
      generatedResults: {
        orderBy: {
          createdAt: "asc"
        },
        take: 1
      }
    }
  });

  if (version == null) {
    throw new Error("Prompt version not found for project");
  }

  const matchedResult = await db.generatedResult.findFirst({
    where: {
      id: input.resultId,
      promptVersionId: input.versionId
    }
  });

  if (matchedResult != null) {
    return db.generatedResult.update({
      where: {
        id: matchedResult.id
      },
      data: {
        imageUrl: input.imageUrl
      }
    });
  }

  const fallbackResult = version.generatedResults[0];

  if (fallbackResult != null) {
    return db.generatedResult.update({
      where: {
        id: fallbackResult.id
      },
      data: {
        imageUrl: input.imageUrl
      }
    });
  }

  return db.generatedResult.create({
    data: {
      promptVersionId: input.versionId,
      imageUrl: input.imageUrl,
      label: "结果预览"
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
