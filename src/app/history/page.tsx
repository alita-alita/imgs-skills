import { AppShell } from "@/components/layout/app-shell";
import { VersionCompare } from "@/components/history/version-compare";
import { listRecentPromptHistory } from "@/lib/versions/history-service";

export const dynamic = "force-dynamic";

export default async function HistoryPage() {
  const history = await listRecentPromptHistory();
  const groupedHistory = Object.values(
    history.reduce<
      Record<
        string,
        {
          projectId: string;
          projectName: string;
          industry: string;
          spaceType: string | null;
          versions: typeof history;
        }
      >
    >((groups, version) => {
      const currentGroup = groups[version.projectId] ?? {
        projectId: version.projectId,
        projectName: version.project.name,
        industry: version.project.industry,
        spaceType: version.project.spaceType,
        versions: []
      };

      currentGroup.versions.push(version);
      groups[version.projectId] = currentGroup;

      return groups;
    }, {})
  );

  return (
    <AppShell
      eyebrow="History"
      title="Prompt 历史记录"
      description="集中回看各个项目的版本演进，快速比较两次调整前后的 Prompt 变化。"
    >
      {groupedHistory.length === 0 ? (
        <section className="rounded-3xl border border-dashed border-stone-700 bg-stone-900/40 p-8 text-stone-300">
          <h2 className="text-xl font-medium text-stone-100">还没有历史记录</h2>
          <p className="mt-3 max-w-2xl text-sm text-stone-400">
            先在项目页里保存几个 Prompt 版本，这里就会按项目汇总你的调整轨迹。
          </p>
        </section>
      ) : (
        <section className="flex flex-col gap-6">
          {groupedHistory.map((group) => (
            <div key={group.projectId} className="flex flex-col gap-3">
              <div className="flex flex-wrap items-center gap-2 text-sm text-stone-300">
                <span className="rounded-full bg-stone-800 px-3 py-1">{group.industry}</span>
                <span className="rounded-full bg-stone-800 px-3 py-1">{group.spaceType ?? "unspecified"}</span>
                <span className="rounded-full bg-stone-800 px-3 py-1">{group.versions.length} 个版本</span>
              </div>
              <VersionCompare
                projectName={group.projectName}
                versions={group.versions.map((version) => ({
                  id: version.id,
                  versionNumber: version.versionNumber,
                  rawPrompt: version.rawPrompt,
                  structuredPrompt: version.structuredPrompt,
                  isPreferred: version.isPreferred,
                  createdAt: version.createdAt,
                  generatedResults: version.generatedResults
                }))}
              />
            </div>
          ))}
        </section>
      )}
    </AppShell>
  );
}
