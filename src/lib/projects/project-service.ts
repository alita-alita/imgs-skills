import { db } from "@/lib/db";

export interface CreateProjectInput {
  name: string;
  industry: string;
  spaceType?: string;
}

export async function createProject(input: CreateProjectInput) {
  return db.project.create({
    data: {
      name: input.name,
      industry: input.industry,
      spaceType: input.spaceType
    }
  });
}

export async function listProjects() {
  return db.project.findMany({
    orderBy: {
      updatedAt: "desc"
    }
  });
}

export async function getProject(projectId: string) {
  return db.project.findUnique({
    where: {
      id: projectId
    },
    include: {
      promptVersions: {
        orderBy: {
          versionNumber: "desc"
        },
        include: {
          generatedResults: {
            orderBy: {
              createdAt: "desc"
            }
          }
        }
      },
      referenceImages: {
        orderBy: {
          createdAt: "desc"
        }
      },
      templates: {
        orderBy: {
          updatedAt: "desc"
        }
      }
    }
  });
}
