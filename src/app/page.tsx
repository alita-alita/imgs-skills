import Link from "next/link";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-stone-950 px-6 py-16 text-stone-50">
      <div className="mx-auto flex max-w-5xl flex-col gap-6">
        <p className="text-sm uppercase tracking-[0.3em] text-stone-400">
          Cross-Industry Prompt Workbench
        </p>
        <h1 className="text-5xl font-semibold tracking-tight">图辞</h1>
        <p className="max-w-2xl text-lg text-stone-300">
          参考图反推为可编辑 Prompt 资产
        </p>
        <div className="flex flex-wrap gap-3 pt-4">
          <Link
            href="/projects"
            className="rounded-full bg-stone-100 px-5 py-3 text-sm font-medium text-stone-900 transition hover:bg-white"
          >
            进入项目工作台
          </Link>
          <Link
            href="/api/projects"
            className="rounded-full border border-stone-700 px-5 py-3 text-sm text-stone-200 transition hover:border-stone-500 hover:text-white"
          >
            查看项目 API
          </Link>
        </div>
      </div>
    </main>
  );
}
