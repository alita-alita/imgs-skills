import { ProjectCard } from "./project-card";

interface ProjectListProps {
  projects: Array<{
    id: string;
    name: string;
    industry: string;
    spaceType: string | null;
    createdAt: Date;
    updatedAt: Date;
  }>;
}

export function ProjectList({ projects }: ProjectListProps) {
  if (projects.length === 0) {
    return (
      <section className="rounded-3xl border border-dashed border-stone-700 bg-stone-900/40 p-8 text-stone-300">
        <h2 className="text-xl font-medium text-stone-100">还没有项目</h2>
        <p className="mt-3 max-w-2xl text-sm text-stone-400">
          先创建一个室内设计项目，把参考图和 Prompt 版本沉淀下来。
        </p>
      </section>
    );
  }

  return (
    <section className="grid gap-4 lg:grid-cols-2">
      {projects.map((project) => (
        <ProjectCard key={project.id} project={project} />
      ))}
    </section>
  );
}
