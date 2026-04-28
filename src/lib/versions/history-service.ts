import { db } from "@/lib/db";

export async function listRecentPromptHistory(limit = 24) {
  return db.promptVersion.findMany({
    orderBy: {
      createdAt: "desc"
    },
    take: limit,
    include: {
      generatedResults: {
        orderBy: {
          createdAt: "desc"
        }
      },
      project: {
        select: {
          id: true,
          name: true,
          industry: true,
          spaceType: true
        }
      }
    }
  });
}
