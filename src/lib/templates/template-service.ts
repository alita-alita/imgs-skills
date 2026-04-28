import { db } from "@/lib/db";

export interface SaveTemplateInput {
  projectId?: string;
  name: string;
  industry: string;
  spaceType?: string;
  structuredPrompt: Record<string, unknown>;
}

export async function saveTemplate(input: SaveTemplateInput) {
  const project =
    input.projectId == null
      ? null
      : await db.project.findUnique({
          where: {
            id: input.projectId
          }
        });

  return db.template.create({
    data: {
      projectId: project?.id,
      name: input.name,
      industry: input.industry,
      spaceType: input.spaceType,
      structuredPrompt: JSON.stringify(input.structuredPrompt)
    }
  });
}

export async function listTemplates() {
  return db.template.findMany({
    orderBy: {
      createdAt: "desc"
    }
  });
}

export async function getTemplate(templateId: string) {
  return db.template.findUnique({
    where: {
      id: templateId
    }
  });
}
