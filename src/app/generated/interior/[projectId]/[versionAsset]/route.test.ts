import { describe, expect, it } from "vitest";

import { GET } from "./route";

describe("generated interior placeholder route", () => {
  it("returns an svg placeholder for generated result paths", async () => {
    const response = await GET(new Request("http://localhost/generated/interior/proj_1/version-1.jpg"), {
      params: Promise.resolve({
        projectId: "proj_1",
        versionAsset: "version-1.jpg"
      })
    });

    expect(response.headers.get("content-type")).toContain("image/svg+xml");

    const body = await response.text();

    expect(body).toContain("结果图占位预览");
    expect(body).toContain("proj_1");
    expect(body).toContain("version-1");
  });
});
