import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { ProjectList } from "./project-list";

describe("ProjectList", () => {
  it("renders an empty state when there are no projects", () => {
    render(<ProjectList projects={[]} />);

    expect(screen.getByText("还没有项目")).toBeTruthy();
    expect(screen.getByText("先创建一个室内设计项目，把参考图和 Prompt 版本沉淀下来。")).toBeTruthy();
  });

  it("renders project cards when projects are available", () => {
    render(
      <ProjectList
        projects={[
          {
            id: "proj_1",
            name: "万科样板间提案",
            industry: "interior",
            spaceType: "living-room",
            createdAt: new Date("2026-04-29T00:00:00.000Z"),
            updatedAt: new Date("2026-04-29T08:30:00.000Z")
          }
        ]}
      />
    );

    expect(screen.getByText("万科样板间提案")).toBeTruthy();
    expect(screen.getByText("living-room")).toBeTruthy();
    expect(screen.getByRole("link", { name: "打开项目" })).toBeTruthy();
  });
});
