import { afterEach, describe, expect, it, vi } from "vitest";

import { GET } from "./route";

describe("asset preview proxy route", () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("rejects missing urls", async () => {
    const response = await GET(new Request("http://localhost/api/asset-preview"));

    expect(response.status).toBe(400);
  });

  it("proxies an upstream image", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue({
        ok: true,
        headers: new Headers({
          "content-type": "image/jpeg"
        }),
        arrayBuffer: async () => new TextEncoder().encode("mock-image").buffer
      })
    );

    const response = await GET(
      new Request("http://localhost/api/asset-preview?url=https%3A%2F%2Fstatic.example.com%2Fdemo.jpg")
    );

    expect(response.status).toBe(200);
    expect(response.headers.get("content-type")).toContain("image/jpeg");
  });
});
