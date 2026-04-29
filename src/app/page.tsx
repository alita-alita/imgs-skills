import Link from "next/link";

export default function HomePage() {
  return (
    <main className="min-h-screen px-4 py-6 text-stone-50 md:px-6 md:py-10">
      <div className="mx-auto flex max-w-7xl flex-col gap-8">
        <section className="overflow-hidden rounded-[2rem] border border-white/10 bg-[radial-gradient(circle_at_top_left,_rgba(245,208,143,0.16),_transparent_28%),linear-gradient(180deg,rgba(32,27,23,0.96),rgba(12,10,9,0.98))] p-8 shadow-[0_30px_80px_rgba(0,0,0,0.28)] md:p-12">
          <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr]">
            <div className="flex flex-col gap-6">
              <div className="inline-flex w-fit items-center rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[11px] uppercase tracking-[0.3em] text-stone-300">
                Cross-Industry Prompt Workbench
              </div>
              <div className="space-y-4">
                <h1 className="text-5xl font-semibold tracking-tight md:text-7xl">图辞</h1>
                <p className="max-w-3xl text-lg leading-8 text-stone-300 md:text-xl">
                  把参考图拆成可编辑 Prompt，把一次次试出来的结果沉淀成模板和版本资产。
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <Link
                  href="/projects"
                  className="rounded-full bg-[#f5d08f] px-6 py-3 text-sm font-medium text-stone-900 transition hover:bg-[#f8ddb0]"
                >
                  打开演示项目
                </Link>
                <Link
                  href="/templates"
                  className="rounded-full border border-white/10 bg-white/5 px-6 py-3 text-sm text-stone-100 transition hover:border-white/20 hover:bg-white/10"
                >
                  先看模板资产库
                </Link>
              </div>
            </div>

            <div className="grid gap-4 self-end md:grid-cols-3 lg:grid-cols-1">
              {[
                ["1", "导入参考图", "贴一个链接或上传图片，先让系统帮你拆出方向。"],
                ["2", "微调关键信息", "只改空间、风格、光线、材质这几个最影响出图的字段。"],
                ["3", "保存版本与模板", "把好的结果沉淀下来，下次不用再从零开始。"]
              ].map(([step, title, description]) => (
                <article key={step} className="rounded-3xl border border-white/10 bg-white/5 p-5">
                  <p className="text-xs uppercase tracking-[0.24em] text-stone-400">Step {step}</p>
                  <h2 className="mt-3 text-xl font-medium text-stone-50">{title}</h2>
                  <p className="mt-2 text-sm leading-7 text-stone-300">{description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="grid gap-4 lg:grid-cols-3">
          {[
            ["更适合第一次用户", "工作台会先告诉你下一步做什么，而不是把所有字段一股脑堆出来。"],
            ["更像真正的创作流程", "从参考图、编辑、版本到模板复用，路径更顺，不需要自己猜顺序。"],
            ["为行业扩展留了底座", "现在先服务室内设计，后面还能继续扩到电商、摄影、IP 设计。"]
          ].map(([title, description]) => (
            <article key={title} className="rounded-3xl border border-white/10 bg-[rgba(31,26,22,0.8)] p-6">
              <h3 className="text-lg font-medium text-stone-100">{title}</h3>
              <p className="mt-3 text-sm leading-7 text-stone-400">{description}</p>
            </article>
          ))}
        </section>
      </div>
    </main>
  );
}
