import { describe, expect, it } from "vitest";

import { POST } from "./route";

describe("POST /api/analyze-image", () => {
  it("returns structured interior prompt data", async () => {
    const request = new Request("http://localhost/api/analyze-image", {
      method: "POST",
      body: JSON.stringify({
        imageUrl: "/samples/living-room.jpg",
        industry: "interior"
      })
    });

    const response = await POST(request);
    const body = await response.json();

    expect(body.prompt.spaceType).toBeDefined();
    expect(body.prompt.style).toBeDefined();
  });
});
