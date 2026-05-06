import { cleanup, render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { ProjectWorkbench } from "./project-workbench";

describe("ProjectWorkbench", () => {
  beforeEach(() => {
    vi.restoreAllMocks();
  });

  afterEach(() => {
    cleanup();
  });

  it("saves the current draft and prepends a new version", async () => {
    const fetchMock = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({
        id: "version_3",
        projectId: "proj_1",
        versionNumber: 3,
        rawPrompt: "bedroom, warm natural, oak, soft daylight",
        structuredPrompt: "{\"spaceType\":\"bedroom\",\"style\":\"warm-natural\"}",
        createdAt: "2026-04-29T00:30:00.000Z",
        generatedResults: [{ id: "result_3", imageUrl: "/generated/interior/proj_1/version-3.jpg", label: "结果预览" }]
      })
    });

    vi.stubGlobal("fetch", fetchMock);

    render(
      <ProjectWorkbench
        project={{
          id: "proj_1",
          name: "project_456",
          industry: "interior",
          spaceType: "bedroom",
          promptVersions: [
            {
              id: "version_2",
              versionNumber: 2,
              rawPrompt: "refined warm bedroom",
              structuredPrompt: "{\"spaceType\":\"bedroom\",\"style\":\"warm-natural\"}",
              createdAt: new Date("2026-04-29T00:12:10.953Z"),
              generatedResults: []
            }
          ],
          referenceImages: [],
          templates: []
        }}
      />
    );

    await userEvent.click(screen.getByRole("button", { name: "保存当前版本" }));

    await waitFor(() => {
      expect(fetchMock).toHaveBeenCalledWith(
        "/api/projects/proj_1/versions",
        expect.objectContaining({
          method: "POST"
        })
      );
    });

    expect(await screen.findByText("当前完整 Prompt 草稿")).toBeTruthy();
    expect(screen.getByRole("button", { name: "保存当前版本" })).toBeTruthy();
    expect(screen.queryByText("最终提示词")).toBeNull();
    expect(screen.queryByText("最近一次保存")).toBeNull();
  });

  it("analyzes a reference image url and fills the editor state", async () => {
    const fetchMock = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({
        industry: "interior",
        prompt: {
          spaceType: "living-room",
          style: "modern-minimal",
          materials: ["oak", "stone"],
          colorPalette: ["warm white", "stone gray"],
          lighting: "soft daylight",
          cameraAngle: "wide angle",
          decorElements: ["sofa", "floor lamp"],
          outputPurpose: "concept render",
          negativePrompt: "low quality, cluttered"
        }
      })
    });

    vi.stubGlobal("fetch", fetchMock);

    render(
      <ProjectWorkbench
        project={{
          id: "proj_1",
          name: "project_456",
          industry: "interior",
          spaceType: "bedroom",
          promptVersions: [],
          referenceImages: [],
          templates: []
        }}
      />
    );

    const referenceUrlInput = screen.getAllByDisplayValue("/samples/living-room.jpg")[0];

    await userEvent.clear(referenceUrlInput);
    await userEvent.type(referenceUrlInput, "/samples/living-room.jpg");
    await userEvent.click(screen.getAllByRole("button", { name: "分析参考图" })[0]);

    await waitFor(() => {
      expect(fetchMock).toHaveBeenCalledWith(
        "/api/analyze-image",
        expect.objectContaining({
          method: "POST"
        })
      );
    });

    expect(await screen.findByRole("option", { name: "客厅" })).toBeTruthy();
    expect(screen.getAllByText(/living room, modern minimal, oak, stone/i).length).toBeGreaterThan(0);
    expect(screen.getByText("当前中文 Prompt")).toBeTruthy();
  });

  it("only keeps the save action and current prompt block in the final section", () => {
    render(
      <ProjectWorkbench
        project={{
          id: "proj_1",
          name: "project_456",
          industry: "interior",
          spaceType: "bedroom",
          promptVersions: [
            {
              id: "version_1",
              versionNumber: 1,
              rawPrompt: "refined warm bedroom",
              structuredPrompt: "{\"spaceType\":\"bedroom\",\"style\":\"warm-natural\"}",
              createdAt: new Date("2026-04-29T00:12:10.953Z"),
              generatedResults: []
            }
          ],
          referenceImages: [],
          templates: []
        }}
      />
    );

    expect(screen.getByRole("button", { name: "保存当前版本" })).toBeTruthy();
    expect(screen.getByText("当前完整 Prompt 草稿")).toBeTruthy();
    expect(screen.queryByRole("button", { name: "保存为模板" })).toBeNull();
    expect(screen.queryByText("最终提示词")).toBeNull();
    expect(screen.queryByText("最近一次保存")).toBeNull();
  });

  it("initializes the draft from a reused template", () => {
    render(
      <ProjectWorkbench
        project={{
          id: "proj_1",
          name: "project_456",
          industry: "interior",
          spaceType: "bedroom",
          promptVersions: [],
          referenceImages: [],
          templates: []
        }}
        selectedTemplate={{
          id: "tpl_1",
          name: "现代客厅模板",
          spaceType: "living-room",
          structuredPrompt: JSON.stringify({
            spaceType: "living-room",
            style: "modern-minimal",
            materials: ["oak", "stone"],
            colorPalette: ["warm white", "stone gray"],
            lighting: "soft daylight",
            cameraAngle: "wide angle",
            decorElements: ["sofa", "floor lamp"],
            outputPurpose: "concept render",
            negativePrompt: "low quality, cluttered"
          })
        }}
      />
    );

    expect(screen.getByText(/已从模板/)).toBeTruthy();
    expect(screen.getAllByText(/living room, modern minimal, oak, stone/i).length).toBeGreaterThan(0);
  });
});
