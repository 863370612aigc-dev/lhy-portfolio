"use client";

import { useLocale, useTranslations } from "next-intl";
import { useSearchParams } from "next/navigation";
import { useCallback } from "react";

import type { FormFactor } from "@/components/frames/types";
import { usePathname, useRouter } from "@/i18n/navigation";

/**
 * 三维筛选：形态 / 领域 / 技术栈。
 *
 * 筛选状态存在 URL 里而不是组件 state——这样筛完的结果可以直接
 * 复制链接发给别人（比如投简历时想让对方只看某一类作品），
 * 刷新也不会丢。
 */

export interface Facets {
  forms: [FormFactor, number][];
  domains: [string, number][];
  stacks: [string, number][];
}

function Chip({
  active,
  count,
  onClick,
  children,
}: {
  active: boolean;
  count?: number;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={`rounded-full border px-3.5 py-1.5 text-[13px] transition-all duration-300 ease-[var(--ease-out-expo)] ${
        active
          ? "border-amber bg-amber/10 text-amber"
          : "border-line text-ash hover:border-ash hover:text-bone"
      }`}
    >
      {children}
      {count !== undefined ? (
        <span className="ml-1.5 font-mono text-[10px] text-mute">{count}</span>
      ) : null}
    </button>
  );
}

export function WorkFilters({ facets }: { facets: Facets }) {
  const t = useTranslations("work");
  const tf = useTranslations("formFactor");
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();
  const params = useSearchParams();

  const current = {
    form: params.get("form"),
    domain: params.get("domain"),
    stack: params.get("stack"),
  };

  const setParam = useCallback(
    (key: string, value: string | null) => {
      const next = new URLSearchParams(params.toString());
      // 再次点击同一个筛选项 = 取消它
      if (value === null || next.get(key) === value) next.delete(key);
      else next.set(key, value);

      const qs = next.toString();
      router.replace(qs ? `${pathname}?${qs}` : pathname, {
        locale: locale as "zh" | "en",
        scroll: false,
      });
    },
    [params, pathname, router, locale],
  );

  const hasAny = Boolean(current.form || current.domain || current.stack);

  return (
    <div className="space-y-5">
      <Row label={t("filterByForm")}>
        {facets.forms.map(([form, n]) => (
          <Chip
            key={form}
            active={current.form === form}
            count={n}
            onClick={() => setParam("form", form)}
          >
            {tf(form)}
          </Chip>
        ))}
      </Row>

      <Row label={t("filterByDomain")}>
        {facets.domains.map(([domain, n]) => (
          <Chip
            key={domain}
            active={current.domain === domain}
            count={n}
            onClick={() => setParam("domain", domain)}
          >
            {domain}
          </Chip>
        ))}
      </Row>

      <Row label={t("filterByStack")}>
        {facets.stacks.map(([stack, n]) => (
          <Chip
            key={stack}
            active={current.stack === stack}
            count={n}
            onClick={() => setParam("stack", stack)}
          >
            {stack}
          </Chip>
        ))}
      </Row>

      {hasAny ? (
        <button
          type="button"
          onClick={() =>
            router.replace(pathname, {
              locale: locale as "zh" | "en",
              scroll: false,
            })
          }
          className="font-mono text-[11px] uppercase tracking-widest text-mute underline underline-offset-4 transition-colors hover:text-bone"
        >
          {t("clearFilters")}
        </button>
      ) : null}
    </div>
  );
}

function Row({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-2.5 sm:flex-row sm:items-baseline sm:gap-5">
      <span className="w-20 shrink-0 font-mono text-[10px] uppercase tracking-widest text-mute">
        {label}
      </span>
      <div className="flex flex-wrap gap-2">{children}</div>
    </div>
  );
}
