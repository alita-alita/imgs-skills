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
