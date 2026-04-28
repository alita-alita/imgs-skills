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
    <main className="min-h-screen bg-stone-950 px-6 py-10 text-stone-50">
      <div className="mx-auto flex max-w-6xl flex-col gap-8">
        <header className="flex flex-col gap-4 border-b border-stone-800 pb-6">
          <div className="flex items-center justify-between gap-4">
            <div className="flex flex-col gap-2">
              {eyebrow ? (
                <p className="text-xs uppercase tracking-[0.28em] text-stone-400">{eyebrow}</p>
              ) : null}
              <h1 className="text-3xl font-semibold tracking-tight">{title}</h1>
              {description ? <p className="max-w-3xl text-sm text-stone-300">{description}</p> : null}
            </div>
            <Link
              href="/"
              className="rounded-full border border-stone-700 px-4 py-2 text-sm text-stone-200 transition hover:border-stone-500 hover:text-white"
            >
              返回首页
            </Link>
          </div>
          <nav className="flex gap-3 text-sm text-stone-400">
            <Link href="/projects" className="hover:text-stone-100">
              项目
            </Link>
            <Link href="/templates" className="hover:text-stone-100">
              模板库
            </Link>
            <Link href="/history" className="hover:text-stone-100">
              历史记录
            </Link>
          </nav>
        </header>
        {children}
      </div>
    </main>
  );
}
