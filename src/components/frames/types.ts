/**
 * 形态系统 —— 本站的核心抽象。
 *
 * 17 个作品形态各异（扩展/小程序/App/工作台/工作流/CLI/后端服务）。
 * 让它们看起来像一个体系而不是一堆散件的唯一手段，就是把"形态"
 * 收敛成一个封闭联合类型，每个值 1:1 映射到一个外框组件，
 * 而所有外框共用同一套 CSS 令牌（见 globals.css 的设备外框令牌段）。
 *
 * 新增形态时必须同时：① 在此加一个成员 ② 在 DeviceFrame 分发器补一条
 * ③ 在 messages/{zh,en}.json 的 formFactor 命名空间加译名。
 * TypeScript 的穷尽性检查会强制 ②。
 */
export type FormFactor =
  | "extension" // 浏览器扩展   → BrowserFrame（扩展弹窗变体）
  | "website" // 官网         → BrowserFrame（带地址栏）
  | "web-app" // 工作台       → BrowserFrame（宽屏无地址栏）
  | "mini-program" // 微信小程序   → MiniProgramFrame
  | "mobile-app" // 移动应用     → AndroidFrame
  | "desktop-tool" // 本地工具     → BrowserFrame（应用窗口变体）
  | "cli" // 命令行       → TerminalFrame
  | "workflow" // 工作流       → NodeGraphFrame
  | "service" // 后端服务     → ArchitectureFrame
  | "explainer"; // 可交互科普页 → LiveFrame（真的在站内跑，不是录屏）

export const FORM_FACTORS: readonly FormFactor[] = [
  "extension",
  "website",
  "web-app",
  "mini-program",
  "mobile-app",
  "desktop-tool",
  "cli",
  "workflow",
  "service",
  "explainer",
] as const;

/** 外框的显示尺寸档位。Bento 小格用 sm，案例页 hero 用 lg。 */
export type FrameSize = "sm" | "md" | "lg";

export interface FrameProps {
  children?: React.ReactNode;
  /** 顶部装饰栏里显示的文本：网址 / 应用名 / 提示符 */
  label?: string;
  size?: FrameSize;
  className?: string;
  /** 是否处于"抬起"状态（hover / 焦点），用更强的投影 */
  lifted?: boolean;
}
