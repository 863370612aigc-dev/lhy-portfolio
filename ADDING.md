# 怎么往站里加新作品

## 情况一：作品是已有形态之一（最常见）

```bash
npm run new -- <slug> <形态> "<中文标题>"
```

例如：

```bash
npm run new -- my-tool web-app "我的新工作台"
```

脚本会：建作品文件 → 自动接进 `index.ts` → 生成占位主视觉。
之后只需把文件里的 `TODO` 填掉。

**已有形态：**

| 形态 | 外框 | 现有作品 |
|---|---|---|
| `extension` | 浏览器 + 扩展弹窗 | Mira、墨卷、豆包 ×2 |
| `website` | 浏览器 + 地址栏 | RunningAir 官网 |
| `web-app` | 宽屏浏览器 | 灵枢、导演台、img2threejs、RSA 平台 |
| `mini-program` | iPhone + 微信胶囊 | Lumina |
| `mobile-app` | Android + 挖孔 | SonaKey |
| `desktop-tool` | 应用窗口 | 本地大脑、BA 报价 |
| `cli` | 终端 | 投标守卫 |
| `workflow` | 自绘节点图 | AI 晨报、ComfyUI AIFS |
| `service` | 自绘架构图 | FrameVerse AI |
| `explainer` | **真的在跑的 iframe** | （待你添加） |

## 情况二：HTML 科普页 —— 用 `explainer`

这类作品是全站唯一**不需要录屏**的，因为它本来就是网页，可以直接跑：

```bash
npm run new -- quantum explainer "量子纠缠科普"
```

然后把自包含的 HTML 放到：

```
public/live/quantum/index.html
```

就完事了。站上会显示一个封面 + 「运行」按钮，点击后 iframe 才挂载，
访客能真的和你的作品交互。

**注意几点：**

- HTML 必须**自包含**（CSS/JS 内联或同目录），不能依赖外部 CDN——线上会被拦。
  从 Claude 的 artifact 导出的单文件 HTML 天然满足这一条。
- iframe 是懒加载的：不点「运行」就不下载，所以放 20 个也不会拖慢页面。
- 依然要给一张 `poster` 做封面。截个图即可。

## 情况三：全新形态（比如以后做了 VS Code 插件、桌面 App）

要改 4 处，但漏了会被编译器拦住：

1. `src/components/frames/types.ts` —— 加进 `FormFactor` 和 `FORM_FACTORS`
2. `src/components/frames/DeviceFrame.tsx` —— 加一个 `case`
   （**忘了这步 `tsc` 会直接报错**：`Type '"xxx"' is not assignable to type 'never'`）
3. `messages/zh.json` 和 `messages/en.json` —— 在 `formFactor` 下加译名
4. 需要新外框长相时，在 `src/components/frames/` 加组件

> 新外框**必须**用 `FrameShell` 包一层，不要自己写 `border` / `border-radius` /
> `box-shadow`。整站九种外框看起来是一家人，靠的就是这一条——
> 一旦有人绕过去，家族相似性就破了。
> 校准页 `/zh/dev/frames` 用来肉眼确认新外框有没有跑偏。

## 加完之后

```bash
npm run build
```

字段漏填、slug 重复、形态与素材不匹配（比如 `workflow` 没给 `graph`）
都会**直接让构建失败**并指出是哪个作品的哪个字段。

体检表在 `/zh/dev/content`，能看到每个作品还缺英文文案 / 主视觉 / 录屏。

## 数字怎么写

`metrics` 里只填**能从 README 或仓库里核实到的真实数字**。
现有 17 个作品的数字全部有出处（158 个测试、3000 词、78,122 拼音键……）。
编一个好看的数字，代价是整站的可信度。

## 上线前记得删

`src/app/[locale]/dev/` 整个目录是开发用的（外框校准 + 内容体检），
和 `public/live/test-explainer/` 一起删掉。
