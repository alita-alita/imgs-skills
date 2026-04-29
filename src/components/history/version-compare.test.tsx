import { cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it } from "vitest";

import { VersionCompare } from "./version-compare";

afterEach(() => {
  cleanup();
});

describe("VersionCompare", () => {
  it("defaults to comparing the two latest versions", () => {
    render(
      <VersionCompare
        projectName="万科样板间提案"
        versions={[
          {
            id: "version_3",
            versionNumber: 3,
            rawPrompt: "living room, modern minimal, oak, stone, soft daylight",
            structuredPrompt:
              "{\"spaceType\":\"living-room\",\"style\":\"modern-minimal\",\"materials\":[\"oak\",\"stone\"],\"colorPalette\":[\"warm white\"],\"lighting\":\"soft daylight\",\"cameraAngle\":\"wide angle\",\"decorElements\":[\"sofa\"],\"outputPurpose\":\"concept render\",\"negativePrompt\":\"low quality\"}",
            createdAt: new Date("2026-04-29T12:00:00.000Z"),
            generatedResults: [{ id: "result_3", imageUrl: "/samples/generated-v3.jpg", label: "结果预览" }]
          },
          {
            id: "version_2",
            versionNumber: 2,
            rawPrompt: "living room, warm natural, oak, linen, morning light",
            structuredPrompt:
              "{\"spaceType\":\"living-room\",\"style\":\"warm-natural\",\"materials\":[\"oak\",\"linen\"],\"colorPalette\":[\"warm white\"],\"lighting\":\"soft daylight\",\"cameraAngle\":\"wide angle\",\"decorElements\":[\"sofa\"],\"outputPurpose\":\"concept render\",\"negativePrompt\":\"low quality\"}",
            createdAt: new Date("2026-04-29T11:00:00.000Z"),
            generatedResults: [{ id: "result_2", imageUrl: "/samples/generated-v2.jpg", label: "结果预览" }]
          },
          {
            id: "version_1",
            versionNumber: 1,
            rawPrompt: "living room, neutral base, oak, white wall",
            createdAt: new Date("2026-04-29T10:00:00.000Z"),
            generatedResults: []
          }
        ]}
      />
    );

    expect(screen.getByText("基准版本 V3")).toBeTruthy();
    expect(screen.getByText("对比版本 V2")).toBeTruthy();
    expect(screen.getByText("基准中文 Prompt")).toBeTruthy();
    expect(screen.getByText("Base English Prompt")).toBeTruthy();
    expect(screen.getByText(/modern minimal, oak, stone/i)).toBeTruthy();
    expect(screen.getByText(/warm natural, oak, linen/i)).toBeTruthy();
  });

  it("lets the user switch compared versions", async () => {
    render(
      <VersionCompare
        projectName="万科样板间提案"
        versions={[
          {
            id: "version_3",
            versionNumber: 3,
            rawPrompt: "living room, modern minimal, oak, stone, soft daylight",
            createdAt: new Date("2026-04-29T12:00:00.000Z"),
            generatedResults: [{ id: "result_3", imageUrl: "/samples/generated-v3.jpg", label: "结果预览" }]
          },
          {
            id: "version_2",
            versionNumber: 2,
            rawPrompt: "living room, warm natural, oak, linen, morning light",
            createdAt: new Date("2026-04-29T11:00:00.000Z"),
            generatedResults: [{ id: "result_2", imageUrl: "/samples/generated-v2.jpg", label: "结果预览" }]
          },
          {
            id: "version_1",
            versionNumber: 1,
            rawPrompt: "living room, neutral base, oak, white wall",
            createdAt: new Date("2026-04-29T10:00:00.000Z"),
            generatedResults: []
          }
        ]}
      />
    );

    await userEvent.selectOptions(screen.getAllByLabelText("基准版本")[0], "version_2");
    await userEvent.selectOptions(screen.getAllByLabelText("对比版本")[0], "version_1");

    expect(screen.getByText("基准版本 V2")).toBeTruthy();
    expect(screen.getByText("对比版本 V1")).toBeTruthy();
    expect(screen.getAllByText(/neutral base, oak, white wall/i).length).toBeGreaterThan(0);
  });

  it("shows added and removed prompt terms between two versions", () => {
    render(
      <VersionCompare
        projectName="万科样板间提案"
        versions={[
          {
            id: "version_3",
            versionNumber: 3,
            rawPrompt: "living room, modern minimal, oak, stone, soft daylight",
            createdAt: new Date("2026-04-29T12:00:00.000Z"),
            generatedResults: [{ id: "result_3", imageUrl: "/samples/generated-v3.jpg", label: "结果预览" }]
          },
          {
            id: "version_2",
            versionNumber: 2,
            rawPrompt: "living room, warm natural, oak, linen, morning light",
            createdAt: new Date("2026-04-29T11:00:00.000Z"),
            generatedResults: [{ id: "result_2", imageUrl: "/samples/generated-v2.jpg", label: "结果预览" }]
          }
        ]}
      />
    );

    expect(screen.getByText("新增词项")).toBeTruthy();
    expect(screen.getByText("移除词项")).toBeTruthy();
    expect(screen.getByText("保留重点")).toBeTruthy();
    expect(screen.getByText("modern minimal")).toBeTruthy();
    expect(screen.getByText("stone")).toBeTruthy();
    expect(screen.getByText("warm natural")).toBeTruthy();
    expect(screen.getByText("linen")).toBeTruthy();
    expect(screen.getByText("living room")).toBeTruthy();
    expect(screen.getByText("oak")).toBeTruthy();
  });

  it("shows preview results for the compared versions", () => {
    render(
      <VersionCompare
        projectName="万科样板间提案"
        versions={[
          {
            id: "version_3",
            versionNumber: 3,
            rawPrompt: "living room, modern minimal, oak, stone, soft daylight",
            createdAt: new Date("2026-04-29T12:00:00.000Z"),
            generatedResults: [{ id: "result_3", imageUrl: "/samples/generated-v3.jpg", label: "结果预览" }]
          },
          {
            id: "version_2",
            versionNumber: 2,
            rawPrompt: "living room, warm natural, oak, linen, morning light",
            createdAt: new Date("2026-04-29T11:00:00.000Z"),
            generatedResults: [{ id: "result_2", imageUrl: "/samples/generated-v2.jpg", label: "结果预览" }]
          }
        ]}
      />
    );

    expect(screen.getByRole("img", { name: "基准版本 V3 结果图" })).toBeTruthy();
    expect(screen.getByRole("img", { name: "对比版本 V2 结果图" })).toBeTruthy();
    expect(screen.getByText("/samples/generated-v3.jpg")).toBeTruthy();
    expect(screen.getByText("/samples/generated-v2.jpg")).toBeTruthy();
    expect(screen.getByText("基准结果图")).toBeTruthy();
    expect(screen.getByText("对比结果图")).toBeTruthy();
  });

  it("opens an enlarged side-by-side result preview", async () => {
    render(
      <VersionCompare
        projectName="万科样板间提案"
        versions={[
          {
            id: "version_3",
            versionNumber: 3,
            rawPrompt: "living room, modern minimal, oak, stone, soft daylight",
            createdAt: new Date("2026-04-29T12:00:00.000Z"),
            generatedResults: [{ id: "result_3", imageUrl: "/samples/generated-v3.jpg", label: "结果预览" }]
          },
          {
            id: "version_2",
            versionNumber: 2,
            rawPrompt: "living room, warm natural, oak, linen, morning light",
            createdAt: new Date("2026-04-29T11:00:00.000Z"),
            generatedResults: [{ id: "result_2", imageUrl: "/samples/generated-v2.jpg", label: "结果预览" }]
          }
        ]}
      />
    );

    await userEvent.click(screen.getByRole("button", { name: "放大查看基准结果图" }));

    expect(screen.getByRole("dialog", { name: "结果图并排预览" })).toBeTruthy();
    expect(screen.getByText("左侧：基准版本")).toBeTruthy();
    expect(screen.getByText("右侧：对比版本")).toBeTruthy();
    expect(screen.getByRole("img", { name: "基准版本 V3 放大结果图" })).toBeTruthy();
    expect(screen.getByRole("img", { name: "对比版本 V2 放大结果图" })).toBeTruthy();

    await userEvent.click(screen.getByRole("button", { name: "关闭结果图预览" }));

    expect(screen.queryByRole("dialog", { name: "结果图并排预览" })).toBeNull();
  });

  it("shows a preferred badge on the selected version", () => {
    render(
      <VersionCompare
        projectName="万科样板间提案"
        versions={[
          {
            id: "version_3",
            versionNumber: 3,
            rawPrompt: "living room, modern minimal, oak, stone, soft daylight",
            isPreferred: true,
            createdAt: new Date("2026-04-29T12:00:00.000Z"),
            generatedResults: [{ id: "result_3", imageUrl: "/samples/generated-v3.jpg", label: "结果预览" }]
          },
          {
            id: "version_2",
            versionNumber: 2,
            rawPrompt: "living room, warm natural, oak, linen, morning light",
            isPreferred: false,
            createdAt: new Date("2026-04-29T11:00:00.000Z"),
            generatedResults: [{ id: "result_2", imageUrl: "/samples/generated-v2.jpg", label: "结果预览" }]
          }
        ]}
      />
    );

    expect(screen.getByText("最终方案")).toBeTruthy();
  });
});
