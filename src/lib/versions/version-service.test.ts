import { beforeEach, describe, expect, it } from "vitest";

import { db } from "@/lib/db";
import { createProject } from "@/lib/projects/project-service";

import {
  listPromptVersions,
  savePromptVersion,
  setPreferredPromptVersion,
  updateGeneratedResultPreview
} from "./version-service";

describe("savePromptVersion", () => {
  beforeEach(async () => {
    await db.generatedResult.deleteMany();
    await db.promptVersion.deleteMany();
    await db.template.deleteMany();
    await db.referenceImage.deleteMany();
    await db.project.deleteMany();
  });

  it("stores a structured prompt revision for a project", async () => {
    const project = await createProject({
      name: "project_123",
      industry: "interior",
      spaceType: "living-room"
    });

    const version = await savePromptVersion({
      projectId: project.id,
      industry: "interior",
      rawPrompt: "modern minimal living room",
      structuredPrompt: {
        spaceType: "living-room",
        style: "modern-minimal"
      }
    });

    expect(version.projectId).toBe(project.id);
    expect(version.versionNumber).toBe(1);
    expect(version.generatedResults).toHaveLength(1);
    expect(version.generatedResults[0]?.label).toBe("结果预览");
  });

  it("returns project versions in descending order", async () => {
    const project = await createProject({
      name: "project_456",
      industry: "interior",
      spaceType: "bedroom"
    });

    await savePromptVersion({
      projectId: project.id,
      industry: "interior",
      rawPrompt: "warm bedroom",
      structuredPrompt: {
        spaceType: "bedroom",
        style: "warm-natural"
      }
    });

    await savePromptVersion({
      projectId: project.id,
      industry: "interior",
      rawPrompt: "refined warm bedroom",
      structuredPrompt: {
        spaceType: "bedroom",
        style: "warm-natural"
      }
    });

    const versions = await listPromptVersions(project.id);

    expect(versions[0].versionNumber).toBeGreaterThan(versions[1].versionNumber);
  });

  it("updates the preview image url for a generated result", async () => {
    const project = await createProject({
      name: "project_789",
      industry: "interior",
      spaceType: "living-room"
    });

    const version = await savePromptVersion({
      projectId: project.id,
      industry: "interior",
      rawPrompt: "living room, modern minimal, oak",
      structuredPrompt: {
        spaceType: "living-room",
        style: "modern-minimal"
      }
    });

    const updatedResult = await updateGeneratedResultPreview({
      resultId: version.generatedResults[0]!.id,
      imageUrl: "https://cdn.example.com/render-789.jpg"
    });

    expect(updatedResult.imageUrl).toBe("https://cdn.example.com/render-789.jpg");
  });

  it("marks one version as the preferred option for the project", async () => {
    const project = await createProject({
      name: "project_999",
      industry: "interior",
      spaceType: "living-room"
    });

    await savePromptVersion({
      projectId: project.id,
      industry: "interior",
      rawPrompt: "living room, modern minimal, oak",
      structuredPrompt: {
        spaceType: "living-room",
        style: "modern-minimal"
      }
    });

    const versionTwo = await savePromptVersion({
      projectId: project.id,
      industry: "interior",
      rawPrompt: "living room, warm natural, oak, linen",
      structuredPrompt: {
        spaceType: "living-room",
        style: "warm-natural"
      }
    });

    const preferredVersion = await setPreferredPromptVersion({
      projectId: project.id,
      versionId: versionTwo.id
    });

    const versions = await listPromptVersions(project.id);

    expect(preferredVersion.isPreferred).toBe(true);
    expect(versions.find((version) => version.id === versionTwo.id)?.isPreferred).toBe(true);
    expect(versions.filter((version) => version.isPreferred)).toHaveLength(1);
  });
});
