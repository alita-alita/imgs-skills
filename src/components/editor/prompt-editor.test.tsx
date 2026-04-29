import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";

import { PromptEditor } from "./prompt-editor";

describe("PromptEditor", () => {
  it("switches between structured and raw prompt modes", async () => {
    render(
      <PromptEditor
        industry="interior"
        value={{
          spaceType: "living-room",
          style: "modern-minimal",
          materials: ["oak"],
          colorPalette: ["warm white"],
          lighting: "soft daylight",
          cameraAngle: "wide angle",
          decorElements: ["sofa"],
          outputPurpose: "concept render",
          negativePrompt: "low quality"
        }}
        rawValue="test raw prompt"
        onChange={() => undefined}
      />
    );

    await userEvent.click(screen.getByRole("button", { name: "原始 Prompt" }));

    expect(screen.getByLabelText("Raw prompt")).toBeTruthy();
  });
});
