import { getTranslations } from "next-intl/server";

import { Reveal } from "@/components/motion/Reveal";
import type { CaseSection } from "@/content/schema";

/**
 * 案例正文的 block 渲染器。
 *
 * 17 个案例只能用这里定义的几种版式表达——这正是内容模型不用 MDX
 * 的理由：自由的正文会让 17 个案例长成 17 个样子，而"不显得杂乱"
 * 恰恰是本站的第一约束。要新版式就在这里加一种 kind。
 */
export async function CaseSections({
  sections,
  locale,
}: {
  sections: CaseSection[];
  locale: "zh" | "en";
}) {
  const t = await getTranslations("project");

  return (
    <div className="space-y-24 lg:space-y-32">
      {sections.map((section, i) => {
        switch (section.kind) {
          case "challenge":
            return (
              <Reveal key={i} variant="up" as="section">
                <div className="grid gap-x-12 gap-y-8 lg:grid-cols-3">
                  {(
                    [
                      ["问题", "The problem", section.problem],
                      ["做法", "The approach", section.approach],
                      ["结果", "The result", section.result],
                    ] as const
                  ).map(([zh, en, body], k) => (
                    <div key={k}>
                      <div className="flex items-baseline gap-3 border-t border-line pt-4">
                        <span className="font-mono text-[10px] text-amber">
                          0{k + 1}
                        </span>
                        <span className="font-mono text-[10px] uppercase tracking-widest text-mute">
                          {locale === "zh" ? zh : en}
                        </span>
                      </div>
                      <p className="mt-4 text-pretty text-[15px] leading-relaxed text-ash">
                        {body[locale]}
                      </p>
                    </div>
                  ))}
                </div>
              </Reveal>
            );

          case "prose":
            return (
              <Reveal key={i} variant="up" as="section">
                <div className="grid gap-x-12 gap-y-6 lg:grid-cols-3">
                  <h2 className="font-display text-heading font-medium text-balance text-bone">
                    {section.heading[locale]}
                  </h2>
                  <div className="space-y-5 lg:col-span-2">
                    {section.body.map((p, k) => (
                      <p
                        key={k}
                        className="max-w-2xl text-pretty text-[15px] leading-[1.75] text-ash"
                      >
                        {p[locale]}
                      </p>
                    ))}
                  </div>
                </div>
              </Reveal>
            );

          case "metrics":
            return (
              <Reveal key={i} variant="up" as="section">
                <h2 className="font-mono text-[10px] uppercase tracking-widest text-mute">
                  {t("metrics")}
                </h2>
                <div className="mt-8 grid grid-cols-2 gap-8 lg:grid-cols-4">
                  {section.items.map((m) => (
                    <div key={m.label[locale]} className="border-t border-line pt-4">
                      <div className="font-display text-3xl font-medium text-bone">
                        {m.value}
                      </div>
                      <div className="mt-1 text-[13px] text-ash">
                        {m.label[locale]}
                      </div>
                    </div>
                  ))}
                </div>
              </Reveal>
            );

          case "stack":
            return (
              <Reveal key={i} variant="up" as="section">
                <h2 className="font-mono text-[10px] uppercase tracking-widest text-mute">
                  {t("stack")}
                </h2>
                <div className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
                  {section.groups.map((g) => (
                    <div key={g.name[locale]} className="border-t border-line pt-4">
                      <h3 className="text-[13px] font-medium text-bone">
                        {g.name[locale]}
                      </h3>
                      <ul className="mt-3 space-y-1.5">
                        {g.items.map((item) => (
                          <li key={item} className="text-[13px] text-ash">
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </Reveal>
            );

          case "media":
            return (
              <Reveal key={i} variant="up" as="section">
                <div className="grid gap-8 sm:grid-cols-2">
                  {section.items.map((item) => (
                    <figure key={item.src}>
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={item.src}
                        alt={item.caption[locale]}
                        className="w-full rounded-xl border border-line"
                        loading="lazy"
                        decoding="async"
                      />
                      <figcaption className="mt-3 text-[13px] text-mute">
                        {item.caption[locale]}
                      </figcaption>
                    </figure>
                  ))}
                </div>
              </Reveal>
            );
        }
      })}
    </div>
  );
}
