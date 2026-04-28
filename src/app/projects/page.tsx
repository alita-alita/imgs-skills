import { AppShell } from "@/components/layout/app-shell";
import { ProjectList } from "@/components/projects/project-list";
import { listProjects } from "@/lib/projects/project-service";

export const dynamic = "force-dynamic";

export default async function ProjectsPage() {
  const projects = await listProjects();

  return (
    <AppShell
      eyebrow="Projects"
      title="项目工作台"
      description="按项目沉淀参考图、结构化 Prompt 和版本记录，先从室内设计项目开始。"
    >
      <ProjectList projects={projects} />
    </AppShell>
  );
}
