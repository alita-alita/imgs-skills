import Link from "next/link";
import type { ReactNode } from "react";

interface AppShellProps {
  title: string;
  eyebrow?: string;
  description?: string;
  children: ReactNode;
}

export function AppShell({ title, eyebrow, description, children }: AppShellProps) {
  return (
    <main className="min-h-screen px-4 py-6 text-stone-50 md:px-6 md:py-10">
      <div className="mx-auto flex max-w-7xl flex-col gap-8">
        <header className="overflow-hidden rounded-[2rem] border border-white/10 bg-[radial-gradient(circle_at_top_left,_rgba(253,230,138,0.14),_transparent_32%),linear-gradient(180deg,rgba(28,25,23,0.94),rgba(12,10,9,0.98))] p-6 shadow-[0_30px_80px_rgba(0,0,0,0.28)] md:p-8">
          <div className="flex flex-col gap-6">
            <div className="flex flex-col gap-5 md:flex-row md:items-start md:justify-between">
              <div className="flex flex-col gap-3">
                <div className="inline-flex w-fit items-center rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[11px] uppercase tracking-[0.3em] text-stone-300">
                  图辞 Workbench
                </div>
              {eyebrow ? (
                  <p className="text-xs uppercase tracking-[0.28em] text-stone-500">{eyebrow}</p>
              ) : null}
                <h1 className="text-3xl font-semibold tracking-tight md:text-5xl">{title}</h1>
                {description ? <p className="max-w-3xl text-base leading-7 text-stone-300">{description}</p> : null}
              </div>
              <Link
                href="/"
                className="inline-flex w-fit items-center rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-stone-100 transition hover:border-white/20 hover:bg-white/10"
              >
                返回首页
              </Link>
            </div>

            <nav className="flex flex-wrap gap-3 text-sm">
              <Link
                href="/projects"
                className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-stone-200 transition hover:border-white/20 hover:bg-white/10 hover:text-white"
              >
                项目
              </Link>
              <Link
                href="/templates"
                className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-stone-200 transition hover:border-white/20 hover:bg-white/10 hover:text-white"
              >
                模板库
              </Link>
              <Link
                href="/history"
                className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-stone-200 transition hover:border-white/20 hover:bg-white/10 hover:text-white"
              >
                历史记录
              </Link>
            </nav>
          </div>
        </header>
        {children}
      </div>
    </main>
  );
}
