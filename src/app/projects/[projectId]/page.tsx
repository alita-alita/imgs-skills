import { notFound } from "next/navigation";

import { AppShell } from "@/components/layout/app-shell";
import { ProjectWorkbench } from "@/components/projects/project-workbench";
import { getProject } from "@/lib/projects/project-service";

export const dynamic = "force-dynamic";

export default async function ProjectDetailPage({
  params
}: {
  params: Promise<{ projectId: string }>;
}) {
  const { projectId } = await params;
  const project = await getProject(projectId);

  if (!project) {
    notFound();
  }

  return (
    <AppShell
      eyebrow="Project"
      title={project.name}
      description="这里会逐步承接项目内的参考图、分析结果、Prompt 编辑和版本对比。"
    >
      <ProjectWorkbench project={project} />
    </AppShell>
  );
}
