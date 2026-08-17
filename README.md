# 作品集站

李怀宇的个人作品集。中英双语，17 个作品，九种形态。

## 跑起来

```bash
npm install
npm run dev
```

## 常用命令

| 命令 | 作用 |
|---|---|
| `npm run dev` | 开发服务器 |
| `npm run build` | 生产构建（**含字体校验**，见下） |
| `npm run new -- <slug> <形态> "<标题>"` | 新增作品，见 [ADDING.md](ADDING.md) |
| `node scripts/capture.mjs` | 用 headless Chromium 采集浏览器类作品的截图/录像 |
| `npm run probe:media` | 探明素材规格 + 提示外框裁切 |
| `npm run encode:media` | 素材转码（ffmpeg）+ 预算校验 |
| `npm run verify:fonts` | 单独跑字体校验 |
| `npm run typecheck` / `npm run lint` | 类型 / 规范 |

## 几条不能绕过的约定

**新增形态必须更新分发器**。`FormFactor` 加了成员却没在 `DeviceFrame.tsx`
补 `case`，`tsc` 会直接报 `Type '"xxx"' is not assignable to type 'never'`。

**新外框必须包 `FrameShell`**。整站九种外框看起来是一家人，靠的是边框、
圆角、投影全部由 `FrameShell` 单点提供。自己写 `border` / `box-shadow`
就破了。`/zh/dev/frames` 是肉眼校准页。

**作品数字只填能核实的**。现有 17 个作品的每个数字都有出处（161 个测试、
3000 词、78,122 拼音键……）。编一个好看的数字，代价是整站可信度。

**构建带字体校验**。`next/font` 从 Google Fonts 拉字体失败时只发警告、
构建照样成功，中文标题会静默退化成系统宋体——而这是本站的核心视觉。
所以 `npm run build` 末尾会断言产物里每个 CJK 字体族有 100+ 条
`@font-face`，不达标直接失败。

**第三方素材不上站**。`scripts/media.manifest.mjs` 里的 `DENY` 列表在
流水线入口拦截：竞品截图、含真实人名的客户文档、继承自上游项目的美术素材。

## 目录

```
src/
  app/[locale]/          页面（首页 / 作品 / 案例 / 交付系统 / 关于）
  components/frames/     ★ 形态外框系统（九种外框 + 分发器）
  components/media/      主视觉渲染 + 视频单例播放仲裁
  components/motion/     Reveal / SplitHeading / Lenis
  content/projects/      作品数据（每个作品一个文件）
  proxy.ts               i18n 路由（Next 16 起不叫 middleware.ts）
messages/{zh,en}.json    界面文案
scripts/                 素材流水线 + 脚手架 + 字体校验
public/media/            成品素材
```

## 部署

Vercel。环境变量只需要一个：

```
NEXT_PUBLIC_SITE_URL = https://你的域名
```

它驱动 `metadataBase`、`sitemap.xml`、`robots.txt` 和 OG 图。
换域名只改这一个变量，不动代码。

**上线前**：删掉 `src/app/[locale]/dev/` 和 `public/live/test-explainer/`。
（即使忘了，生产环境 proxy 会 404、页面带 noindex、robots.txt 也 disallow，
三道防线兜着。）

## 还差什么

7 个作品的主视觉仍是占位图，需要人工补录屏（其余已由 capture.mjs 自动采集，
3 个自绘图形态无需素材）—— 清单和拍摄要求在
[RECORDING.md](RECORDING.md)。`/zh/dev/content` 是内容体检页，
一眼看清每个作品缺什么。
