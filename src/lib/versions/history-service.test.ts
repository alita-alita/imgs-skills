import { beforeEach, describe, expect, it } from "vitest";

import { db } from "@/lib/db";
import { createProject } from "@/lib/projects/project-service";

import { listRecentPromptHistory } from "./history-service";
import { savePromptVersion } from "./version-service";

describe("listRecentPromptHistory", () => {
  beforeEach(async () => {
    await db.generatedResult.deleteMany();
    await db.promptVersion.deleteMany();
    await db.template.deleteMany();
    await db.referenceImage.deleteMany();
    await db.project.deleteMany();
  });

  it("returns recent versions with their project context", async () => {
    const livingRoomProject = await createProject({
      name: "万科样板间提案",
      industry: "interior",
      spaceType: "living-room"
    });

    const bedroomProject = await createProject({
      name: "绿城卧室方案",
      industry: "interior",
      spaceType: "bedroom"
    });

    await savePromptVersion({
      projectId: livingRoomProject.id,
      industry: "interior",
      rawPrompt: "living room, modern minimal, oak",
      structuredPrompt: {
        spaceType: "living-room",
        style: "modern-minimal"
      }
    });

    await savePromptVersion({
      projectId: bedroomProject.id,
      industry: "interior",
      rawPrompt: "bedroom, warm natural, walnut",
      structuredPrompt: {
        spaceType: "bedroom",
        style: "warm-natural"
      }
    });

    const history = await listRecentPromptHistory();

    expect(history[0].project.name).toBe("绿城卧室方案");
    expect(history[1].project.name).toBe("万科样板间提案");
    expect(history[0].project.spaceType).toBe("bedroom");
  });
});
