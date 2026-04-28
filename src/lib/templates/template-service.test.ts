import { beforeEach, describe, expect, it } from "vitest";

import { db } from "@/lib/db";
import { createProject } from "@/lib/projects/project-service";

import { listTemplates, saveTemplate } from "./template-service";

describe("saveTemplate", () => {
  beforeEach(async () => {
    await db.generatedResult.deleteMany();
    await db.promptVersion.deleteMany();
    await db.template.deleteMany();
    await db.referenceImage.deleteMany();
    await db.project.deleteMany();
  });

  it("creates a reusable interior template from a prompt version", async () => {
    const project = await createProject({
      name: "现代客厅方案",
      industry: "interior",
      spaceType: "living-room"
    });

    const template = await saveTemplate({
      projectId: project.id,
      name: "现代极简客厅模板",
      industry: "interior",
      spaceType: "living-room",
      structuredPrompt: { spaceType: "living-room", style: "modern-minimal" }
    });

    expect(template.name).toBe("现代极简客厅模板");
    expect(template.industry).toBe("interior");
    expect(template.spaceType).toBe("living-room");
  });

  it("lists templates in newest-first order", async () => {
    const project = await createProject({
      name: "商业门头",
      industry: "interior",
      spaceType: "storefront-commercial"
    });

    await saveTemplate({
      projectId: project.id,
      name: "模板一",
      industry: "interior",
      spaceType: "storefront-commercial",
      structuredPrompt: { spaceType: "storefront-commercial", style: "commercial-display" }
    });

    await saveTemplate({
      projectId: project.id,
      name: "模板二",
      industry: "interior",
      spaceType: "storefront-commercial",
      structuredPrompt: { spaceType: "storefront-commercial", style: "commercial-display" }
    });

    const templates = await listTemplates();

    expect(templates[0].name).toBe("模板二");
  });

  it("falls back to a standalone template when the project id no longer exists", async () => {
    const template = await saveTemplate({
      projectId: "missing-project",
      name: "失效项目模板",
      industry: "interior",
      spaceType: "living-room",
      structuredPrompt: { spaceType: "living-room", style: "modern-minimal" }
    });

    expect(template.name).toBe("失效项目模板");
    expect(template.projectId).toBeNull();
  });
});
