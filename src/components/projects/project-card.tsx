import Link from "next/link";

import { getInteriorIndustryLabel, getInteriorSpaceTypeLabel } from "@/features/interior/labels";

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
    <article className="flex flex-col gap-4 rounded-[2rem] border border-white/10 bg-[rgba(31,26,22,0.82)] p-6 shadow-[0_20px_50px_rgba(0,0,0,0.18)]">
      <div className="flex flex-col gap-2">
        <p className="text-xs uppercase tracking-[0.24em] text-stone-500">{getInteriorIndustryLabel(project.industry)}</p>
        <h2 className="text-2xl font-medium text-stone-100">{project.name}</h2>
        <div className="flex flex-wrap gap-2 text-sm text-stone-300">
          <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1">{getInteriorSpaceTypeLabel(project.spaceType)}</span>
          <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1">
            更新于 {project.updatedAt.toLocaleString("zh-CN", { hour12: false })}
          </span>
        </div>
      </div>
      <div className="flex items-center justify-between">
        <p className="max-w-xs text-sm leading-7 text-stone-400">继续补参考图、调整提示词，或者把好的结果沉淀成模板。</p>
        <Link
          href={`/projects/${project.id}`}
          className="rounded-full bg-[#f5d08f] px-4 py-2 text-sm font-medium text-stone-900 transition hover:bg-[#f8ddb0]"
        >
          打开项目
        </Link>
      </div>
    </article>
  );
}
