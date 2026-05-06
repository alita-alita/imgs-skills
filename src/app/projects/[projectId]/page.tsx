import { notFound } from "next/navigation";

import { AppShell } from "@/components/layout/app-shell";
import { ProjectWorkbench } from "@/components/projects/project-workbench";
import { getProject } from "@/lib/projects/project-service";
import { getTemplate } from "@/lib/templates/template-service";

export const dynamic = "force-dynamic";

export default async function ProjectDetailPage({
  params,
  searchParams
}: {
  params: Promise<{ projectId: string }>;
  searchParams: Promise<{ templateId?: string }>;
}) {
  const { projectId } = await params;
  const { templateId } = await searchParams;
  const project = await getProject(projectId);

  if (!project) {
    notFound();
  }

  const template = templateId == null ? null : await getTemplate(templateId);

  return (
    <AppShell
      eyebrow="Project"
      title={project.name}
      description="这里会逐步承接项目内的参考图、分析结果、Prompt 编辑和每次修改的沉淀。"
    >
      <ProjectWorkbench project={project} selectedTemplate={template} />
    </AppShell>
  );
}
