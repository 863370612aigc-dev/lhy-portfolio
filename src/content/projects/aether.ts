import type { Project } from "../schema";

export const aether: Project = {
  slug: "aether",
  formFactor: "web-app",
  status: "shipped",
  year: 2026,
  featured: true,
  order: 1,

  title: { zh: "灵枢 AETHER · 数字员工工作台", en: "AETHER · Digital Workforce Console" },
  tagline: {
    zh: "六个数字员工坐在一间办公室里，把活儿传给彼此",
    en: "Six digital employees in one office, handing work to each other",
  },
  summary: {
    zh: "把「AI 智能体协作」这件抽象的事画成一间看得见的办公室。六个手绘 SVG 数字员工各有性格，会呼吸、眨眼、打字、冒思考气泡、起身走到别人工位交接任务。可以在楼层视图和六边形协作网络之间切换，内置仿真引擎驱动实时 KPI。",
    en: "Renders the abstraction of \"AI agents collaborating\" as an office you can actually watch. Six hand-drawn SVG employees breathe, blink, type, raise thought bubbles, and walk over to each other's desks to hand off tasks. Switch between a floor view and a hexagonal collaboration network, with a built-in simulation engine driving live KPIs.",
  },
  domain: { zh: "AI 智能体 · 可视化", en: "AI Agents · Visualization" },
  stack: ["Vite 6", "React 19", "TypeScript", "Framer Motion", "手绘 SVG 角色", "仿真引擎"],

  metrics: [
    { value: "6", label: { zh: "原创数字员工", en: "Original digital employees" } },
    { value: "2", label: { zh: "视图模式", en: "View modes" } },
    { value: "100%", label: { zh: "角色为手绘 SVG（非贴图）", en: "Characters hand-drawn as SVG" } },
    { value: "可独立运行", label: { zh: "网关缺席时自动降级", en: "Degrades without gateway" } },
  ],

  links: [
    {
      type: "none",
      note: { zh: "未开源，可应邀演示。", en: "Not open-sourced; demo on request." },
    },
  ],

  attribution: {
    zh: "办公室场景底图沿用自开源项目 workbzw/ai-office-react（原作者已授权自由使用）。六个数字员工角色、动画系统、协作网络视图与仿真引擎为本项目原创。",
    en: "The office backdrop is inherited from the open-source project workbzw/ai-office-react (freely licensed by its author). The six characters, the animation system, the collaboration-network view, and the simulation engine are original to this project.",
  },

  frameLabel: "灵枢 AETHER",

  media: {
    hero: {
      mp4: "/media/aether/hero.mp4",
      poster: "/media/aether/poster.avif",
    },
  },

  sections: [
    {
      kind: "challenge",
      problem: {
        zh: "多智能体系统的演示通常是一串滚动的日志，或者一张节点连线图。两者都准确，但都没法让人产生「我看懂它在干什么」的感觉——尤其是给非技术的人看的时候。",
        en: "Multi-agent systems are usually demoed as a scrolling log or a node-and-edge diagram. Both are accurate, and neither gives anyone the feeling of understanding what is happening — least of all a non-technical audience.",
      },
      approach: {
        zh: "换一套隐喻：不画流程，画办公室。任务交接变成一个员工起身走到另一个工位，思考变成头顶的气泡，忙碌变成打字动作。抽象的状态机被翻译成人人都读得懂的社会场景。",
        en: "Change the metaphor: draw an office, not a flowchart. A handoff becomes one employee walking to another's desk; thinking becomes a bubble overhead; being busy becomes typing. The abstract state machine is translated into a social scene anyone can read.",
      },
      result: {
        zh: "六个角色全部是手绘 SVG，在运行时实时驱动，不是预渲染的动画贴图。这意味着任何状态变化都能立刻反映到角色身上，而不用重新导出素材。",
        en: "All six characters are hand-authored SVG driven at runtime, not pre-rendered animation sprites. Any state change reflects on the character immediately, with no asset re-export.",
      },
    },
    {
      kind: "prose",
      heading: { zh: "前端必须能独自活着", en: "The front end has to survive alone" },
      body: [
        {
          zh: "工作台后面挂着一个动作网关，负责真正执行任务。但演示这个东西的场合往往没有网关——投影仪前、别人的电脑上、网络不通的会议室里。",
          en: "A gateway sits behind the console and does the real work. But the moments when you need to show this thing rarely have a gateway running — in front of a projector, on someone else's laptop, in a meeting room with no network.",
        },
        {
          zh: "所以内置了仿真引擎：网关在就走真实任务，不在就自动降级到仿真数据继续跑，界面表现完全一致。演示不该依赖运气。",
          en: "So there's a simulation engine built in: with the gateway present it runs real tasks, and without it the app degrades to simulated data and keeps running identically. A demo should never depend on luck.",
        },
      ],
    },
    {
      kind: "stack",
      groups: [
        {
          name: { zh: "前端", en: "Front end" },
          items: ["Vite 6", "React 19", "TypeScript", "Framer Motion"],
        },
        {
          name: { zh: "角色系统", en: "Character system" },
          items: ["手绘 SVG 骨架", "呼吸 / 眨眼 / 打字", "路径行走", "思考气泡"],
        },
        {
          name: { zh: "视图", en: "Views" },
          items: ["楼层视图", "六边形协作网络", "详情抽屉", "明暗双主题"],
        },
      ],
    },
  ],
};
