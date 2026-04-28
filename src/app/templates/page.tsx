import { AppShell } from "@/components/layout/app-shell";
import { TemplateLibrary } from "@/components/templates/template-library";
import { listTemplates } from "@/lib/templates/template-service";

export const dynamic = "force-dynamic";

export default async function TemplatesPage() {
  const templates = await listTemplates();

  return (
    <AppShell
      eyebrow="Templates"
      title="模板资产库"
      description="把项目里验证过的好 Prompt 沉淀成模板，方便后续项目直接复用。"
    >
      <TemplateLibrary templates={templates} />
    </AppShell>
  );
}
