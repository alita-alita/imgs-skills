import { describe, expect, it } from "vitest";

import * as historyPage from "@/app/history/page";
import * as projectDetailPage from "@/app/projects/[projectId]/page";
import * as projectsPage from "@/app/projects/page";
import * as templatesPage from "@/app/templates/page";

describe("page rendering config", () => {
  it("forces db-backed pages to stay dynamic", () => {
    expect(historyPage.dynamic).toBe("force-dynamic");
    expect(projectsPage.dynamic).toBe("force-dynamic");
    expect(projectDetailPage.dynamic).toBe("force-dynamic");
    expect(templatesPage.dynamic).toBe("force-dynamic");
  });
});
