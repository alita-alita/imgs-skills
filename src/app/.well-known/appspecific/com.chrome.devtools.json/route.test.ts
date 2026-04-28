import { describe, expect, it } from "vitest";

import { GET } from "./route";

describe("GET /.well-known/appspecific/com.chrome.devtools.json", () => {
  it("returns a benign json payload", async () => {
    const response = await GET();
    const body = await response.json();

    expect(response.status).toBe(200);
    expect(body).toEqual({});
  });
});
