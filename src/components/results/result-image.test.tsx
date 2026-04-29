import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { ResultImage } from "./result-image";

describe("ResultImage", () => {
  it("retries loading when the source changes after an error", () => {
    const { rerender } = render(<ResultImage src="/broken.jpg" alt="结果图" />);

    fireEvent.error(screen.getByRole("img", { name: "结果图" }));

    expect(screen.getByText("结果图暂时不可预览")).toBeTruthy();

    rerender(<ResultImage src="data:image/png;base64,ok" alt="结果图" />);

    expect(screen.getByRole("img", { name: "结果图" })).toBeTruthy();
  });
});
