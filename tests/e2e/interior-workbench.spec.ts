import { expect, test } from "@playwright/test";

test("home page shows the Tuci workbench entry", async ({ page }) => {
  await page.goto("/");

  await expect(page.getByRole("heading", { name: "图辞" })).toBeVisible();
  await expect(page.getByText("把参考图拆成可编辑 Prompt，把一次次试出来的结果沉淀成模板和版本资产。")).toBeVisible();
  await expect(page.getByRole("link", { name: "打开演示项目" })).toBeVisible();
});

test("demo project is visible in the projects list", async ({ page }) => {
  await page.goto("/projects");

  await expect(page.getByText("万科样板间提案")).toBeVisible();
  await expect(
    page.getByRole("article").filter({ hasText: "万科样板间提案" }).getByRole("link", { name: "打开项目" })
  ).toBeVisible();
});

test("template library can reuse a template into the seeded project", async ({ page }) => {
  await page.goto("/templates");

  await expect(page.getByText("现代极简客厅模板")).toBeVisible();
  await page.getByRole("link", { name: "复用到最近项目" }).first().click();

  await expect(page.getByText(/已从模板/)).toBeVisible();
  await expect(page.getByText("保存当前版本")).toBeVisible();
});

test("history page shows compare controls and enlarged preview entry", async ({ page }) => {
  await page.goto("/history");

  await expect(page.getByText("版本对比")).toBeVisible();
  await expect(page.getByRole("button", { name: "放大查看基准结果图" })).toBeVisible();
});
