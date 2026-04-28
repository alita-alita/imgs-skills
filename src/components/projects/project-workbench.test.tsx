import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";

import { ProjectWorkbench } from "./project-workbench";

describe("ProjectWorkbench", () => {
  beforeEach(() => {
    vi.restoreAllMocks();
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

    expect(await screen.findByText("版本 V3")).toBeTruthy();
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

    expect(await screen.findByDisplayValue("living-room")).toBeTruthy();
    expect(screen.getByText(/living room, modern minimal, oak, stone/i)).toBeTruthy();
  });

  it("updates a version preview image url from the workbench", async () => {
    const fetchMock = vi
      .fn()
      .mockResolvedValueOnce({
        ok: true,
        json: async () => ({
          id: "result_2",
          imageUrl: "https://cdn.example.com/render-bedroom-v2.jpg",
          label: "结果预览"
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
              generatedResults: [
                {
                  id: "result_2",
                  imageUrl: "/generated/interior/proj_1/version-2.jpg",
                  label: "结果预览"
                }
              ]
            }
          ],
          referenceImages: [],
          templates: []
        }}
      />
    );

    const resultUrlInput = screen.getByLabelText("版本 V2 结果图 URL");

    await userEvent.clear(resultUrlInput);
    await userEvent.type(resultUrlInput, "https://cdn.example.com/render-bedroom-v2.jpg");
    await userEvent.click(screen.getByRole("button", { name: "更新版本 V2 结果图" }));

    await waitFor(() => {
      expect(fetchMock).toHaveBeenCalledWith(
        "/api/projects/proj_1/versions",
        expect.objectContaining({
          method: "PATCH"
        })
      );
    });

    expect(screen.getByDisplayValue("https://cdn.example.com/render-bedroom-v2.jpg")).toBeTruthy();
  });
});
