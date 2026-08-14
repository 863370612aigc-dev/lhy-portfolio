import { ChromeLabel, FrameShell, TrafficLights } from "./FrameShell";
import type { FrameProps } from "./types";

/**
 * 命令行外框 —— TenderBot。
 * 与 BrowserFrame 共用交通灯，差异只在内容区背景更深、字体走等宽。
 */
export function TerminalFrame({
  children,
  label,
  size = "md",
  lifted = false,
  className = "",
}: FrameProps) {
  return (
    <FrameShell
      size={size}
      lifted={lifted}
      className={className}
      chrome={
        <>
          <TrafficLights size={size} />
          <ChromeLabel size={size} variant="plain">
            <span className="mx-auto block w-full text-center">
              {label ?? "zsh"}
            </span>
          </ChromeLabel>
        </>
      }
    >
      <div className="relative aspect-[16/10] w-full bg-[#08080a] font-mono">
        {children}
      </div>
    </FrameShell>
  );
}
