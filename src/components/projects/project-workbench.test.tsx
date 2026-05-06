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

    expect(await screen.findByText("最近一次保存")).toBeTruthy();
    expect(screen.getAllByText("V3").length).toBeGreaterThan(0);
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

    const resultUrlInput = screen.getByLabelText("最近一次保存结果图 URL");

    await userEvent.clear(resultUrlInput);
    await userEvent.type(resultUrlInput, "https://cdn.example.com/render-bedroom-v2.jpg");
    await userEvent.click(screen.getByRole("button", { name: "更新最近一次保存结果图" }));

    await waitFor(() => {
      expect(fetchMock).toHaveBeenCalledWith(
        "/api/projects/proj_1/versions",
        expect.objectContaining({
          method: "PATCH"
        })
      );
    });

    expect((screen.getByLabelText("最近一次保存结果图 URL") as HTMLInputElement).value).toBe(
      "https://cdn.example.com/render-bedroom-v2.jpg"
    );
    expect(screen.getByRole("img", { name: "版本 V2 结果图" })).toBeTruthy();
  });

  it("uploads a local image and uses it as the preview image url", async () => {
    class MockFileReader {
      result: string | ArrayBuffer | null = null;
      onload: null | (() => void) = null;

      readAsDataURL(file: Blob) {
        this.result = `data:${file.type};base64,uploaded-preview`;
        this.onload?.();
      }
    }

    vi.stubGlobal("FileReader", MockFileReader as unknown as typeof FileReader);

    const fetchMock = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({
        id: "result_2",
        imageUrl: "data:image/png;base64,uploaded-preview",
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

    const uploadInput = screen.getByLabelText("上传最近一次保存结果图");
    const file = new File(["preview"], "preview.png", { type: "image/png" });

    await userEvent.upload(uploadInput, file);
    await userEvent.click(screen.getByRole("button", { name: "更新最近一次保存结果图" }));

    await waitFor(() => {
      expect(fetchMock).toHaveBeenCalledWith(
        "/api/projects/proj_1/versions",
        expect.objectContaining({
          method: "PATCH"
        })
      );
    });

    expect((screen.getByLabelText("最近一次保存结果图 URL") as HTMLInputElement).value).toBe(
      "data:image/png;base64,uploaded-preview"
    );
    expect(screen.getByRole("img", { name: "版本 V2 结果图" })).toBeTruthy();
  });

  it("marks a version as the preferred solution", async () => {
    const fetchMock = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({
        id: "version_1",
        versionNumber: 1,
        isPreferred: true,
        generatedResults: []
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
              id: "version_1",
              versionNumber: 1,
              rawPrompt: "refined warm bedroom",
              structuredPrompt: "{\"spaceType\":\"bedroom\",\"style\":\"warm-natural\"}",
              isPreferred: false,
              createdAt: new Date("2026-04-29T00:12:10.953Z"),
              generatedResults: []
            }
          ],
          referenceImages: [],
          templates: []
        }}
      />
    );

    await userEvent.click(screen.getByRole("button", { name: "设为最终方案" }));

    await waitFor(() => {
      expect(fetchMock).toHaveBeenCalledWith(
        "/api/projects/proj_1/versions",
        expect.objectContaining({
          method: "PATCH"
        })
      );
    });

    expect(screen.getByText("最终提示词")).toBeTruthy();
    expect(screen.getByText("最终中文 Prompt")).toBeTruthy();
    expect(screen.getByText("当前最终方案")).toBeTruthy();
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
