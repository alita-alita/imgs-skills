import Link from "next/link";

interface ProjectCardProps {
  project: {
    id: string;
    name: string;
    industry: string;
    spaceType: string | null;
    updatedAt: Date;
  };
}

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <article className="flex flex-col gap-4 rounded-3xl border border-stone-800 bg-stone-900/70 p-5">
      <div className="flex flex-col gap-2">
        <p className="text-xs uppercase tracking-[0.24em] text-stone-500">{project.industry}</p>
        <h2 className="text-xl font-medium text-stone-100">{project.name}</h2>
        <div className="flex flex-wrap gap-2 text-sm text-stone-300">
          <span className="rounded-full bg-stone-800 px-3 py-1">{project.spaceType ?? "unspecified"}</span>
          <span className="rounded-full bg-stone-800 px-3 py-1">
            更新于 {project.updatedAt.toLocaleString("zh-CN", { hour12: false })}
          </span>
        </div>
      </div>
      <div className="flex items-center justify-between">
        <p className="text-sm text-stone-400">进入项目继续管理 Prompt、版本和参考图。</p>
        <Link
          href={`/projects/${project.id}`}
          className="rounded-full bg-stone-100 px-4 py-2 text-sm font-medium text-stone-900 transition hover:bg-white"
        >
          打开项目
        </Link>
      </div>
    </article>
  );
}
