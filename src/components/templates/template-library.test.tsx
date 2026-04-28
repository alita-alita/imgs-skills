import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";

import { TemplateLibrary } from "./template-library";

describe("TemplateLibrary", () => {
  it("filters templates by space type and style and exposes a reuse link", async () => {
    render(
      <TemplateLibrary
        templates={[
          {
            id: "tpl_1",
            name: "现代客厅模板",
            industry: "interior",
            spaceType: "living-room",
            structuredPrompt: JSON.stringify({
              spaceType: "living-room",
              style: "modern-minimal",
              outputPurpose: "concept render"
            }),
            createdAt: "2026-04-29T00:00:00.000Z"
          },
          {
            id: "tpl_2",
            name: "自然卧室模板",
            industry: "interior",
            spaceType: "bedroom",
            structuredPrompt: JSON.stringify({
              spaceType: "bedroom",
              style: "warm-natural",
              outputPurpose: "concept render"
            }),
            createdAt: "2026-04-29T00:10:00.000Z"
          }
        ]}
        projects={[
          {
            id: "proj_1",
            name: "万科样板间提案",
            industry: "interior",
            spaceType: "living-room"
          }
        ]}
      />
    );

    await userEvent.selectOptions(screen.getByLabelText("空间类型"), "bedroom");
    await userEvent.selectOptions(screen.getByLabelText("风格"), "warm-natural");

    expect(screen.getByText("自然卧室模板")).toBeTruthy();
    expect(screen.queryByText("现代客厅模板")).toBeNull();

    const reuseLink = screen.getByRole("link", { name: "复用到最近项目" });
    expect(reuseLink.getAttribute("href")).toBe("/projects/proj_1?templateId=tpl_2");
  });
});
