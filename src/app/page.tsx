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
      </div>
    </main>
  );
}
