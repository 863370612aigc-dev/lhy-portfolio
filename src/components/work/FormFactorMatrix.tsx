import { getTranslations } from "next-intl/server";

import { FORM_FACTORS } from "@/components/frames/types";
import { Reveal } from "@/components/motion/Reveal";
import { projects } from "@/content/projects";

/**
 * 形态矩阵。
 *
 * 这一块是整站定位陈述的证据：把九种形态各有几个作品直接摊开。
 * "全形态开发者"这句话如果只写在首屏，是自称；配上这张表，
 * 它就是可数的事实。数量为 0 的形态照样列出——诚实比整齐重要。
 */
export async function FormFactorMatrix() {
  const t = await getTranslations("formFactor");

  const counts = FORM_FACTORS.map((f) => ({
    form: f,
    label: t(f),
    n: projects.filter((p) => p.formFactor === f).length,
  }));

  return (
    <div className="grid grid-cols-2 gap-x-6 gap-y-8 sm:grid-cols-3 lg:grid-cols-5">
      {counts.map((c, i) => (
        <Reveal key={c.form} variant="up" delay={i * 0.04}>
          <div className="border-t border-line pt-4">
            <div
              className={`font-display text-3xl font-medium tabular-nums ${
                c.n > 0 ? "text-bone" : "text-mute/40"
              }`}
            >
              {c.n}
            </div>
            <div
              className={`mt-1 text-[13px] ${c.n > 0 ? "text-ash" : "text-mute/50"}`}
            >
              {c.label}
            </div>
          </div>
        </Reveal>
      ))}
    </div>
  );
}
