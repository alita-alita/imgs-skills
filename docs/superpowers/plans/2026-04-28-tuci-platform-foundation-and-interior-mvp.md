# Tuci Platform Foundation And Interior MVP Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build the first shippable version of `图辞`, a cross-industry prompt workbench with a reusable platform foundation and an interior-design-first MVP.

**Architecture:** Use a monolithic web app so the first release can move quickly while still preserving clean domain boundaries. Keep platform capabilities generic in shared modules, and place interior-specific schema, presets, and UI configuration in a dedicated industry package so later verticals can plug in without rewriting the foundation.

**Tech Stack:** Next.js (App Router) + TypeScript + Tailwind CSS + shadcn/ui + Prisma + PostgreSQL + Zod + Vitest + React Testing Library + Playwright

---

## Scope

This plan covers only the first production slice:

- platform foundation for prompt assets, projects, templates, and versions
- interior design industry package
- core workbench workflow:
  `reference image -> structured prompt -> edit -> save version -> template reuse`

This plan intentionally excludes:

- community features
- prompt marketplace
- billing
- advanced team permissions
- multi-industry launch beyond interior design
- direct image-generation provider integrations beyond mocked interfaces

## Assumptions

- The repo currently has specs and content files, but no application code.
- We will scaffold a new app in this repository instead of creating a separate repo.
- First release can ship with local or mocked image analysis and generation adapters so the domain, UI, and workflow can be validated before model-provider lock-in.

## Proposed File Structure

### Root App And Tooling

- Create: `package.json`
- Create: `next.config.ts`
- Create: `tsconfig.json`
- Create: `postcss.config.js`
- Create: `tailwind.config.ts`
- Create: `components.json`
- Create: `.eslintrc.json`
- Create: `.prettierrc`
- Create: `vitest.config.ts`
- Create: `playwright.config.ts`
- Create: `.env.example`
- Create: `README.md`

### App Routes

- Create: `src/app/layout.tsx`
- Create: `src/app/page.tsx`
- Create: `src/app/projects/page.tsx`
- Create: `src/app/projects/[projectId]/page.tsx`
- Create: `src/app/templates/page.tsx`
- Create: `src/app/history/page.tsx`
- Create: `src/app/api/projects/route.ts`
- Create: `src/app/api/projects/[projectId]/route.ts`
- Create: `src/app/api/projects/[projectId]/versions/route.ts`
- Create: `src/app/api/templates/route.ts`
- Create: `src/app/api/analyze-image/route.ts`

### Shared Domain

- Create: `src/lib/db.ts`
- Create: `src/lib/utils.ts`
- Create: `src/lib/constants.ts`
- Create: `src/lib/prompt-engine/analyze-image.ts`
- Create: `src/lib/prompt-engine/rewrite-prompt.ts`
- Create: `src/lib/prompt-engine/model-adapters/base.ts`
- Create: `src/lib/prompt-engine/model-adapters/mock.ts`
- Create: `src/lib/projects/project-service.ts`
- Create: `src/lib/templates/template-service.ts`
- Create: `src/lib/versions/version-service.ts`

### Interior Industry Package

- Create: `src/features/interior/schema.ts`
- Create: `src/features/interior/defaults.ts`
- Create: `src/features/interior/field-options.ts`
- Create: `src/features/interior/prompt-mapper.ts`

### UI Components

- Create: `src/components/layout/app-shell.tsx`
- Create: `src/components/home/quick-start-card.tsx`
- Create: `src/components/projects/project-card.tsx`
- Create: `src/components/projects/project-list.tsx`
- Create: `src/components/projects/project-workbench.tsx`
- Create: `src/components/editor/prompt-editor.tsx`
- Create: `src/components/editor/structured-prompt-form.tsx`
- Create: `src/components/editor/raw-prompt-panel.tsx`
- Create: `src/components/templates/template-library.tsx`
- Create: `src/components/history/version-compare.tsx`
- Create: `src/components/assets/reference-image-uploader.tsx`

### Data Models

- Create: `prisma/schema.prisma`
- Create: `prisma/seed.ts`

### Tests

- Create: `src/features/interior/schema.test.ts`
- Create: `src/lib/projects/project-service.test.ts`
- Create: `src/lib/templates/template-service.test.ts`
- Create: `src/lib/versions/version-service.test.ts`
- Create: `src/app/api/analyze-image/route.test.ts`
- Create: `src/components/editor/prompt-editor.test.tsx`
- Create: `tests/e2e/interior-workbench.spec.ts`

## Task 1: Scaffold The App Foundation

**Files:**
- Create: `package.json`
- Create: `next.config.ts`
- Create: `tsconfig.json`
- Create: `tailwind.config.ts`
- Create: `vitest.config.ts`
- Create: `playwright.config.ts`
- Create: `.env.example`
- Create: `src/app/layout.tsx`
- Create: `src/app/page.tsx`
- Test: `tests/e2e/interior-workbench.spec.ts`

- [ ] **Step 1: Write the failing smoke test for the home page**

```ts
import { test, expect } from "@playwright/test";

test("home page shows the Tuci workbench entry", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { name: "图辞" })).toBeVisible();
  await expect(page.getByText("参考图反推为可编辑 Prompt 资产")).toBeVisible();
});
```

- [ ] **Step 2: Run the smoke test to verify it fails**

Run: `pnpm playwright test tests/e2e/interior-workbench.spec.ts --project=chromium`
Expected: FAIL because the app and route do not exist yet.

- [ ] **Step 3: Scaffold Next.js, styling, test config, and a minimal home page**

```tsx
export default function HomePage() {
  return (
    <main>
      <h1>图辞</h1>
      <p>参考图反推为可编辑 Prompt 资产</p>
    </main>
  );
}
```

- [ ] **Step 4: Run lint and the smoke test**

Run: `pnpm lint`
Expected: PASS

Run: `pnpm playwright test tests/e2e/interior-workbench.spec.ts --project=chromium`
Expected: PASS

- [ ] **Step 5: Commit**

```bash
git add package.json next.config.ts tsconfig.json tailwind.config.ts vitest.config.ts playwright.config.ts .env.example src/app/layout.tsx src/app/page.tsx tests/e2e/interior-workbench.spec.ts
git commit -m "feat: scaffold tuci web app foundation"
```

## Task 2: Add Core Database Models

**Files:**
- Create: `prisma/schema.prisma`
- Create: `src/lib/db.ts`
- Create: `src/lib/constants.ts`
- Test: `src/lib/projects/project-service.test.ts`

- [ ] **Step 1: Write the failing project service test**

```ts
import { describe, expect, it } from "vitest";
import { createProject } from "./project-service";

describe("createProject", () => {
  it("creates an interior project with default tags", async () => {
    const result = await createProject({
      name: "万科样板间提案",
      industry: "interior",
      spaceType: "living-room",
    });

    expect(result.name).toBe("万科样板间提案");
    expect(result.industry).toBe("interior");
    expect(result.spaceType).toBe("living-room");
  });
});
```

- [ ] **Step 2: Run the unit test to verify it fails**

Run: `pnpm vitest src/lib/projects/project-service.test.ts`
Expected: FAIL because the service and schema do not exist.

- [ ] **Step 3: Create Prisma models and a minimal db client**

Core models to add:

- `Project`
- `ReferenceImage`
- `PromptVersion`
- `Template`
- `GeneratedResult`

Minimal Prisma example:

```prisma
model Project {
  id        String   @id @default(cuid())
  name      String
  industry  String
  spaceType String?
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt
}
```

- [ ] **Step 4: Implement `createProject` with Prisma**

```ts
export async function createProject(input: CreateProjectInput) {
  return db.project.create({ data: input });
}
```

- [ ] **Step 5: Run Prisma generate, migrate, and tests**

Run: `pnpm prisma generate`
Expected: PASS

Run: `pnpm prisma migrate dev --name init-core-models`
Expected: PASS

Run: `pnpm vitest src/lib/projects/project-service.test.ts`
Expected: PASS

- [ ] **Step 6: Commit**

```bash
git add prisma/schema.prisma src/lib/db.ts src/lib/constants.ts src/lib/projects/project-service.ts src/lib/projects/project-service.test.ts
git commit -m "feat: add core prompt workbench data models"
```

## Task 3: Define The Interior Industry Schema

**Files:**
- Create: `src/features/interior/schema.ts`
- Create: `src/features/interior/defaults.ts`
- Create: `src/features/interior/field-options.ts`
- Test: `src/features/interior/schema.test.ts`

- [ ] **Step 1: Write the failing schema validation test**

```ts
import { describe, expect, it } from "vitest";
import { interiorPromptSchema } from "./schema";

describe("interiorPromptSchema", () => {
  it("accepts a valid structured interior prompt", () => {
    const parsed = interiorPromptSchema.parse({
      spaceType: "living-room",
      style: "modern-minimal",
      materials: ["wood", "stone"],
      lighting: "soft daylight",
      cameraAngle: "wide angle",
      decorElements: ["sofa", "floor lamp"],
      negativePrompt: "low quality, cluttered",
    });

    expect(parsed.spaceType).toBe("living-room");
  });
});
```

- [ ] **Step 2: Run the schema test to verify it fails**

Run: `pnpm vitest src/features/interior/schema.test.ts`
Expected: FAIL because the schema file does not exist.

- [ ] **Step 3: Create the Zod schema and field option catalogs**

```ts
export const interiorPromptSchema = z.object({
  spaceType: z.string().min(1),
  style: z.string().min(1),
  materials: z.array(z.string()).default([]),
  colorPalette: z.array(z.string()).default([]),
  lighting: z.string().default("soft daylight"),
  cameraAngle: z.string().default("eye level"),
  decorElements: z.array(z.string()).default([]),
  outputPurpose: z.string().default("concept render"),
  negativePrompt: z.string().default(""),
});
```

- [ ] **Step 4: Add default field presets for the first interior templates**

Create presets for:

- `living-room-modern`
- `bedroom-warm`
- `storefront-commercial`

- [ ] **Step 5: Run the tests**

Run: `pnpm vitest src/features/interior/schema.test.ts`
Expected: PASS

- [ ] **Step 6: Commit**

```bash
git add src/features/interior/schema.ts src/features/interior/defaults.ts src/features/interior/field-options.ts src/features/interior/schema.test.ts
git commit -m "feat: add interior prompt schema and presets"
```

## Task 4: Build The Prompt Analysis And Mapping Layer

**Files:**
- Create: `src/lib/prompt-engine/analyze-image.ts`
- Create: `src/lib/prompt-engine/rewrite-prompt.ts`
- Create: `src/lib/prompt-engine/model-adapters/base.ts`
- Create: `src/lib/prompt-engine/model-adapters/mock.ts`
- Create: `src/features/interior/prompt-mapper.ts`
- Create: `src/app/api/analyze-image/route.ts`
- Test: `src/app/api/analyze-image/route.test.ts`

- [ ] **Step 1: Write the failing API route test**

```ts
import { describe, expect, it } from "vitest";
import { POST } from "./route";

describe("POST /api/analyze-image", () => {
  it("returns structured interior prompt data", async () => {
    const request = new Request("http://localhost/api/analyze-image", {
      method: "POST",
      body: JSON.stringify({ imageUrl: "/samples/living-room.jpg", industry: "interior" }),
    });

    const response = await POST(request);
    const body = await response.json();

    expect(body.prompt.spaceType).toBeDefined();
    expect(body.prompt.style).toBeDefined();
  });
});
```

- [ ] **Step 2: Run the route test to verify it fails**

Run: `pnpm vitest src/app/api/analyze-image/route.test.ts`
Expected: FAIL because the route and prompt engine do not exist.

- [ ] **Step 3: Implement a provider-agnostic image analysis interface**

```ts
export interface ImageAnalyzer {
  analyze(input: { imageUrl: string; industry: string }): Promise<unknown>;
}
```

- [ ] **Step 4: Implement a mock analyzer plus interior mapper**

The mock analyzer can return normalized fields such as:

```ts
{
  subject: "living room",
  style: "modern minimal",
  materials: ["oak", "stone"],
  lighting: "soft natural light"
}
```

Map that into the interior schema with `prompt-mapper.ts`.

- [ ] **Step 5: Implement `POST /api/analyze-image`**

Expected response shape:

```json
{
  "industry": "interior",
  "prompt": {
    "spaceType": "living-room",
    "style": "modern-minimal",
    "materials": ["oak", "stone"]
  }
}
```

- [ ] **Step 6: Run the tests**

Run: `pnpm vitest src/app/api/analyze-image/route.test.ts`
Expected: PASS

- [ ] **Step 7: Commit**

```bash
git add src/lib/prompt-engine/analyze-image.ts src/lib/prompt-engine/rewrite-prompt.ts src/lib/prompt-engine/model-adapters/base.ts src/lib/prompt-engine/model-adapters/mock.ts src/features/interior/prompt-mapper.ts src/app/api/analyze-image/route.ts src/app/api/analyze-image/route.test.ts
git commit -m "feat: add image analysis and interior prompt mapping"
```

## Task 5: Implement Project And Version Services

**Files:**
- Create: `src/lib/projects/project-service.ts`
- Create: `src/lib/versions/version-service.ts`
- Create: `src/app/api/projects/route.ts`
- Create: `src/app/api/projects/[projectId]/route.ts`
- Create: `src/app/api/projects/[projectId]/versions/route.ts`
- Test: `src/lib/versions/version-service.test.ts`

- [ ] **Step 1: Write the failing version test**

```ts
import { describe, expect, it } from "vitest";
import { savePromptVersion } from "./version-service";

describe("savePromptVersion", () => {
  it("stores a structured prompt revision for a project", async () => {
    const version = await savePromptVersion({
      projectId: "project_123",
      industry: "interior",
      rawPrompt: "modern minimal living room",
      structuredPrompt: { spaceType: "living-room", style: "modern-minimal" },
    });

    expect(version.projectId).toBe("project_123");
    expect(version.versionNumber).toBe(1);
  });
});
```

- [ ] **Step 2: Run the version test to verify it fails**

Run: `pnpm vitest src/lib/versions/version-service.test.ts`
Expected: FAIL because the service does not exist.

- [ ] **Step 3: Implement project CRUD and prompt version persistence**

Services should support:

- create project
- list projects
- fetch project detail
- save prompt version
- list prompt versions

- [ ] **Step 4: Add API routes for project creation, listing, and version saving**

Minimal response example:

```json
{
  "id": "proj_1",
  "name": "万科样板间提案",
  "industry": "interior"
}
```

- [ ] **Step 5: Run the tests**

Run: `pnpm vitest src/lib/projects/project-service.test.ts src/lib/versions/version-service.test.ts`
Expected: PASS

- [ ] **Step 6: Commit**

```bash
git add src/lib/projects/project-service.ts src/lib/versions/version-service.ts src/app/api/projects/route.ts src/app/api/projects/[projectId]/route.ts src/app/api/projects/[projectId]/versions/route.ts src/lib/versions/version-service.test.ts
git commit -m "feat: add project and prompt version workflows"
```

## Task 6: Build The Prompt Editor Experience

**Files:**
- Create: `src/components/editor/prompt-editor.tsx`
- Create: `src/components/editor/structured-prompt-form.tsx`
- Create: `src/components/editor/raw-prompt-panel.tsx`
- Test: `src/components/editor/prompt-editor.test.tsx`

- [ ] **Step 1: Write the failing editor interaction test**

```tsx
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { PromptEditor } from "./prompt-editor";

test("switches between structured and raw prompt modes", async () => {
  render(<PromptEditor industry="interior" value={{ spaceType: "living-room", style: "modern-minimal" }} />);

  await userEvent.click(screen.getByRole("tab", { name: "原始 Prompt" }));
  expect(screen.getByLabelText("Raw prompt")).toBeVisible();
});
```

- [ ] **Step 2: Run the component test to verify it fails**

Run: `pnpm vitest src/components/editor/prompt-editor.test.tsx`
Expected: FAIL because the editor component does not exist.

- [ ] **Step 3: Build the dual-mode editor**

Structured mode fields:

- space type
- style
- materials
- color palette
- lighting
- camera angle
- decor elements
- negative prompt

Raw mode:

- single textarea backed by mapped prompt text

- [ ] **Step 4: Add conversion helpers between structured data and raw prompt text**

Use the interior prompt mapper so structured edits can regenerate raw text consistently.

- [ ] **Step 5: Run the tests**

Run: `pnpm vitest src/components/editor/prompt-editor.test.tsx`
Expected: PASS

- [ ] **Step 6: Commit**

```bash
git add src/components/editor/prompt-editor.tsx src/components/editor/structured-prompt-form.tsx src/components/editor/raw-prompt-panel.tsx src/components/editor/prompt-editor.test.tsx
git commit -m "feat: add dual-mode prompt editor"
```

## Task 7: Build The Interior Project Workbench

**Files:**
- Create: `src/components/assets/reference-image-uploader.tsx`
- Create: `src/components/projects/project-workbench.tsx`
- Create: `src/app/projects/page.tsx`
- Create: `src/app/projects/[projectId]/page.tsx`
- Test: `tests/e2e/interior-workbench.spec.ts`

- [ ] **Step 1: Extend the end-to-end test with the core workflow**

```ts
test("interior workbench supports analyze and save flow", async ({ page }) => {
  await page.goto("/projects/demo-project");
  await page.getByRole("button", { name: "上传参考图" }).click();
  await page.getByRole("button", { name: "开始分析" }).click();
  await expect(page.getByText("空间类型")).toBeVisible();
  await page.getByRole("button", { name: "保存版本" }).click();
  await expect(page.getByText("版本 V1")).toBeVisible();
});
```

- [ ] **Step 2: Run the end-to-end test to verify it fails**

Run: `pnpm playwright test tests/e2e/interior-workbench.spec.ts --project=chromium`
Expected: FAIL because project pages and actions do not exist.

- [ ] **Step 3: Build the workbench UI**

Main layout:

- left rail for reference images and history
- center editor
- right panel for generated outputs and versions

- [ ] **Step 4: Wire the uploader, analyze action, and save-version action**

For this milestone, mock generated images are acceptable as long as:

- analysis returns structured prompt data
- save version persists a prompt revision

- [ ] **Step 5: Run the end-to-end test**

Run: `pnpm playwright test tests/e2e/interior-workbench.spec.ts --project=chromium`
Expected: PASS

- [ ] **Step 6: Commit**

```bash
git add src/components/assets/reference-image-uploader.tsx src/components/projects/project-workbench.tsx src/app/projects/page.tsx src/app/projects/[projectId]/page.tsx tests/e2e/interior-workbench.spec.ts
git commit -m "feat: add interior project workbench"
```

## Task 8: Add Template Library And Reuse

**Files:**
- Create: `src/lib/templates/template-service.ts`
- Create: `src/app/api/templates/route.ts`
- Create: `src/components/templates/template-library.tsx`
- Create: `src/app/templates/page.tsx`
- Test: `src/lib/templates/template-service.test.ts`

- [ ] **Step 1: Write the failing template test**

```ts
import { describe, expect, it } from "vitest";
import { saveTemplate } from "./template-service";

describe("saveTemplate", () => {
  it("creates a reusable interior template from a prompt version", async () => {
    const template = await saveTemplate({
      name: "现代极简客厅模板",
      industry: "interior",
      structuredPrompt: { spaceType: "living-room", style: "modern-minimal" },
    });

    expect(template.name).toBe("现代极简客厅模板");
    expect(template.industry).toBe("interior");
  });
});
```

- [ ] **Step 2: Run the template test to verify it fails**

Run: `pnpm vitest src/lib/templates/template-service.test.ts`
Expected: FAIL because the template service does not exist.

- [ ] **Step 3: Implement template persistence and list filters**

Filters for first version:

- space type
- style
- output purpose

- [ ] **Step 4: Build the template library page and reuse action**

Required actions:

- list templates
- filter templates
- view template detail
- reuse template in a project

- [ ] **Step 5: Run the tests**

Run: `pnpm vitest src/lib/templates/template-service.test.ts`
Expected: PASS

- [ ] **Step 6: Commit**

```bash
git add src/lib/templates/template-service.ts src/app/api/templates/route.ts src/components/templates/template-library.tsx src/app/templates/page.tsx src/lib/templates/template-service.test.ts
git commit -m "feat: add template library and reuse flow"
```

## Task 9: Add History And Version Comparison

**Files:**
- Create: `src/components/history/version-compare.tsx`
- Create: `src/app/history/page.tsx`
- Modify: `src/app/projects/[projectId]/page.tsx`
- Test: `src/lib/versions/version-service.test.ts`

- [ ] **Step 1: Add a failing test for version ordering**

```ts
it("returns project versions in descending order", async () => {
  const versions = await listPromptVersions("project_123");
  expect(versions[0].versionNumber).toBeGreaterThan(versions[1].versionNumber);
});
```

- [ ] **Step 2: Run the version test to verify it fails**

Run: `pnpm vitest src/lib/versions/version-service.test.ts`
Expected: FAIL because ordering and compare logic are not implemented.

- [ ] **Step 3: Add comparison UI and version-diff summary**

Show:

- version number
- saved time
- raw prompt snapshot
- changed structured fields
- preferred version marker

- [ ] **Step 4: Expose project history page and preferred-version action**

Add a simple preferred marker persisted on the version record.

- [ ] **Step 5: Run tests**

Run: `pnpm vitest src/lib/versions/version-service.test.ts`
Expected: PASS

Run: `pnpm playwright test tests/e2e/interior-workbench.spec.ts --project=chromium`
Expected: PASS

- [ ] **Step 6: Commit**

```bash
git add src/components/history/version-compare.tsx src/app/history/page.tsx src/app/projects/[projectId]/page.tsx src/lib/versions/version-service.ts src/lib/versions/version-service.test.ts
git commit -m "feat: add prompt history and version comparison"
```

## Task 10: Seed Interior Demo Data And Prepare Handoff

**Files:**
- Create: `prisma/seed.ts`
- Modify: `README.md`
- Modify: `.env.example`
- Test: `tests/e2e/interior-workbench.spec.ts`

- [ ] **Step 1: Write a failing seed smoke check in the e2e test**

```ts
test("demo project is visible in the projects list", async ({ page }) => {
  await page.goto("/projects");
  await expect(page.getByText("万科样板间提案")).toBeVisible();
});
```

- [ ] **Step 2: Run the end-to-end test to verify it fails**

Run: `pnpm playwright test tests/e2e/interior-workbench.spec.ts --project=chromium`
Expected: FAIL because seed data and list page population are incomplete.

- [ ] **Step 3: Add demo data seed**

Seed:

- 1 interior project
- 2 reference images
- 2 prompt versions
- 2 templates

- [ ] **Step 4: Update setup docs**

Document:

- install command
- env setup
- Prisma setup
- seed command
- test commands

- [ ] **Step 5: Run full verification**

Run: `pnpm lint`
Expected: PASS

Run: `pnpm vitest`
Expected: PASS

Run: `pnpm playwright test --project=chromium`
Expected: PASS

- [ ] **Step 6: Commit**

```bash
git add prisma/seed.ts README.md .env.example tests/e2e/interior-workbench.spec.ts
git commit -m "feat: add interior demo data and developer setup docs"
```

## Delivery Notes

After Task 10, the product should support:

- a cross-industry-ready architecture
- an interior-industry schema package
- reference-image analysis through a provider-agnostic adapter
- structured prompt editing
- projects
- prompt versions
- template reuse
- history comparison

## Recommended Implementation Order

1. Tasks 1-4 to stabilize the platform foundation
2. Tasks 5-7 to make the interior workbench usable
3. Tasks 8-10 to improve reuse, retention, and handoff quality

## Risks To Watch

- Mixing interior-specific logic into shared platform modules
- Letting the raw prompt view become the source of truth instead of structured data
- Over-integrating model providers before the product workflow is validated
- Growing the first release into a multi-industry launch

## Execution Preference

When implementation begins, prefer small vertical slices and frequent commits instead of building all data models and all screens at once.
