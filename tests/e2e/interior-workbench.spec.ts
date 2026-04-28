import { expect, test } from "@playwright/test";

test("home page shows the Tuci workbench entry", async ({ page }) => {
  await page.goto("/");

  await expect(page.getByRole("heading", { name: "图辞" })).toBeVisible();
  await expect(page.getByText("参考图反推为可编辑 Prompt 资产")).toBeVisible();
});
