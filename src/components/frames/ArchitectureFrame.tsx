import { ChromeLabel, FrameShell, TrafficLights } from "./FrameShell";
import type { FrameProps } from "./types";

/**
 * 后端服务外框 —— Ruishian FrameVerse AI。
 *
 * 该项目的 web 与小程序在 README 里都标着"待建"，只有 NestJS API 存在。
 * 给它套一个设备壳等于撒谎。这里改画它真正存在的东西：服务端的分阶段
 * 架构，配上每阶段的成本/延迟数字。诚实展示比伪造界面更有说服力。
 */

export interface ArchStage {
  label: string;
  detail: string;
  /** 右上角的小字注记，如 "≈0.75 元" "~10s" */
  note?: string;
  accent?: boolean;
}

export function ArchitectureFrame({
  label,
  size = "md",
  lifted = false,
  className = "",
  stages,
}: FrameProps & { stages: ArchStage[] }) {
  return (
    <FrameShell
      size={size}
      lifted={lifted}
      className={className}
      chrome={
        <>
          <TrafficLights size={size} />
          <ChromeLabel size={size} variant="plain">
            <span className="mx-auto block w-full text-center">{label}</span>
          </ChromeLabel>
        </>
      }
    >
      <div className="relative flex aspect-[16/10] w-full items-center bg-ink px-[5%]">
        <ol className="flex w-full items-stretch gap-0">
          {stages.map((s, i) => (
            <li key={s.label} className="flex min-w-0 flex-1 items-center">
              <div
                className="min-w-0 flex-1 rounded-[10px] border p-3"
                style={{
                  borderColor: s.accent
                    ? "var(--color-amber)"
                    : "var(--color-line)",
                  background: "var(--color-elevated)",
                }}
              >
                <div className="flex items-baseline justify-between gap-2">
                  <span
                    className="truncate text-[13px] font-medium"
                    style={{
                      color: s.accent
                        ? "var(--color-amber)"
                        : "var(--color-bone)",
                    }}
                  >
                    {s.label}
                  </span>
                  {s.note ? (
                    <span className="shrink-0 font-mono text-[10px] text-mute">
                      {s.note}
                    </span>
                  ) : null}
                </div>
                <p className="mt-1.5 line-clamp-3 text-[11px] leading-relaxed text-ash">
                  {s.detail}
                </p>
              </div>

              {i < stages.length - 1 ? (
                <span
                  className="shrink-0 px-1.5 text-mute"
                  aria-hidden
                >
                  <svg width="18" height="10" viewBox="0 0 18 10" fill="none">
                    <path
                      d="M0 5h14M11 1l4 4-4 4"
                      stroke="currentColor"
                      strokeWidth="1.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
              ) : null}
            </li>
          ))}
        </ol>
      </div>
    </FrameShell>
  );
}
