import { describe, expect, it } from "vitest";

import { createProject } from "./project-service";

describe("createProject", () => {
  it("creates an interior project with default tags", async () => {
    const result = await createProject({
      name: "万科样板间提案",
      industry: "interior",
      spaceType: "living-room"
    });

    expect(result.name).toBe("万科样板间提案");
    expect(result.industry).toBe("interior");
    expect(result.spaceType).toBe("living-room");
  });
});
