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
        createdAt: "2026-04-29T00:30:00.000Z"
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
              createdAt: new Date("2026-04-29T00:12:10.953Z")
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
});
