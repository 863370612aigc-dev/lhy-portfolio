import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";

import { contentReport, projects } from "@/content/projects";

/**
 * 内容体检页（仅开发用）。
 * 一眼看清 17 个作品各自还缺什么：英文文案、真实素材、录屏。
 * 上线前删除本目录。
 */
export const metadata: Metadata = {
  title: "内容体检",
  robots: { index: false, follow: false },
};

function Cell({ ok, label }: { ok: boolean; label: string }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2 py-0.5 text-[11px] ${
        ok ? "bg-amber/10 text-amber" : "bg-elevated text-mute"
      }`}
    >
      <span
        className={`size-1.5 rounded-full ${ok ? "bg-amber" : "bg-mute"}`}
      />
      {label}
    </span>
  );
}

export default async function ContentReportPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  const needsEnglish = contentReport.filter((r) => !r.englishComplete);
  // 阻塞项：连一张真实主视觉都没有，卡片上只能显示占位图
  const blocking = contentReport.filter((r) => r.needsPoster);
  // 提升项：已有真实静图，补一段循环视频会更好，但不影响上线
  const enhance = contentReport.filter((r) => r.hasRealPoster && r.needsVideo);

  return (
    <main className="min-h-screen px-6 py-16 md:px-12">
      <div className="mx-auto max-w-5xl">
        <p className="font-mono text-eyebrow uppercase text-amber">
          Phase 3 · 内容体检
        </p>
        <h1 className="mt-4 font-display text-title font-medium text-bone">
          {projects.length} 个作品
        </h1>

        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
          {[
            { n: needsEnglish.length, label: "待补英文文案" },
            { n: blocking.length, label: "无主视觉 · 阻塞上线" },
            { n: enhance.length, label: "有静图 · 可补录屏提升" },
          ].map((s) => (
            <div
              key={s.label}
              className="rounded-xl border border-line bg-surface p-5"
            >
              <div className="font-display text-4xl font-medium text-bone">
                {s.n}
              </div>
              <div className="mt-1 text-xs text-ash">{s.label}</div>
            </div>
          ))}
        </div>

        <div className="mt-12 overflow-x-auto">
          <table className="w-full min-w-[42rem] text-left text-sm">
            <thead>
              <tr className="border-b border-line text-xs uppercase tracking-wider text-mute">
                <th className="py-3 pr-4 font-normal">作品</th>
                <th className="py-3 pr-4 font-normal">形态</th>
                <th className="py-3 pr-4 font-normal">数字</th>
                <th className="py-3 pr-4 font-normal">章节</th>
                <th className="py-3 font-normal">状态</th>
              </tr>
            </thead>
            <tbody>
              {contentReport.map((r) => {
                const p = projects.find((x) => x.slug === r.slug)!;
                return (
                  <tr key={r.slug} className="border-b border-line-soft">
                    <td className="py-3 pr-4 text-bone">{p.title.zh}</td>
                    <td className="py-3 pr-4 font-mono text-xs text-mute">
                      {p.formFactor}
                    </td>
                    <td className="py-3 pr-4 text-ash">{r.metricCount}</td>
                    <td className="py-3 pr-4 text-ash">{r.sectionCount}</td>
                    <td className="py-3">
                      <span className="flex flex-wrap gap-1.5">
                        <Cell ok={r.englishComplete} label="EN" />
                        {/* 自绘图形态既不需要 poster 也不需要录屏，
                            单独标注；有视频的直接标绿，不要因为
                            "不需要补录" 就误标成自绘图。 */}
                        {r.isDiagram ? (
                          <span className="inline-flex items-center rounded-full bg-elevated/50 px-2 py-0.5 text-[11px] text-mute/70">
                            自绘图 · 无需素材
                          </span>
                        ) : (
                          <>
                            <Cell ok={r.hasRealPoster} label="主视觉" />
                            <Cell ok={r.hasVideo} label="录屏" />
                          </>
                        )}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </main>
  );
}
