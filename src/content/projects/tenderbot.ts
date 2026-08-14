import type { Project } from "../schema";

export const tenderbot: Project = {
  slug: "tenderbot",
  formFactor: "cli",
  status: "shipped",
  year: 2026,
  featured: true,
  order: 40,

  title: { zh: "投标守卫", en: "Tender Guard" },
  tagline: {
    zh: "把废标风险变成 CI 能拦下来的断言",
    en: "Turning disqualification risk into assertions CI can block on",
  },
  summary: {
    zh: "一套投标文件的合规校验系统。日期写错、主体名称不一致、金额对不上、术语不合招标口径、漏盖章、缺附件——这些让整份标书作废的事，被写成了 158 个可以程序化捕捉的测试。回归测试直接对着原始招标 PDF 断言。",
    en: "A compliance gate for bid documents. Wrong dates, inconsistent entity names, mismatched figures, off-spec terminology, missing seals, absent attachments — the mistakes that void an entire submission — are encoded as 158 programmatically catchable tests. Regression asserts directly against the original tender PDF.",
  },
  domain: { zh: "招投标合规", en: "Procurement Compliance" },
  stack: ["Python", "pytest", "PDF 解析", "openpyxl", "python-docx", "确定性规则引擎"],

  metrics: [
    { value: "158", label: { zh: "测试用例", en: "Test cases" } },
    { value: "35", label: { zh: "否决投标风险项", en: "Disqualification risks" } },
    { value: "51", label: { zh: "技术参数响应条目", en: "Technical response items" } },
    { value: "17", label: { zh: "评分证据项（合计 100 分）", en: "Scoring evidence items" } },
  ],

  links: [
    {
      type: "none",
      note: {
        zh: "含客户招标文件，不公开源码。",
        en: "Contains client tender documents; source not public.",
      },
    },
  ],

  frameLabel: "pytest",

  media: { hero: { poster: "/media/placeholder/tenderbot.svg" } },

  sections: [
    {
      kind: "challenge",
      problem: {
        zh: "投标最残酷的地方在于，废标往往不是因为方案不好，而是因为某一页日期写成了去年、公司全称少了两个字、或者某张表忘了盖骑缝章。几十万的项目，死在一个校对失误上。",
        en: "The brutal thing about bidding is that submissions usually fail not on the proposal but on a date written as last year, a company name missing two characters, or a form without its cross-page seal. A project worth hundreds of thousands dies on a proofreading slip.",
      },
      approach: {
        zh: "不靠人再读一遍，而是把每一条会导致废标的规则写成断言。日期、主体、金额、术语、盖章、附件——每一类都是可执行的检查，跑一次命令就知道过不过，退出码非零就是不能提交。",
        en: "Stop relying on another human read-through and encode every disqualifying rule as an assertion. Dates, entities, amounts, terminology, seals, attachments — each is an executable check. One command tells you whether it passes, and a non-zero exit code means it must not be submitted.",
      },
      result: {
        zh: "158 个测试全部通过才允许提交。回归测试对着原始招标 PDF 的哈希断言，这一步通过说明基线没有漂移——招标方发补遗时，你会立刻知道哪些结论作废了。",
        en: "All 158 must pass before submission. Regression asserts against a hash of the original tender PDF, so passing means the baseline hasn't drifted — and when the issuer publishes an addendum, you immediately know which conclusions are void.",
      },
    },
    {
      kind: "prose",
      heading: { zh: "报最低价同样扣分", en: "Bidding lowest also loses points" },
      body: [
        {
          zh: "这个项目的评分规则是「等于平均价得满分」。也就是说报最低价不是优势，是扣分项——这与大多数人对投标的直觉正好相反。",
          en: "This tender scores full marks for matching the average price. Bidding lowest is therefore not an advantage but a penalty — the opposite of most people's intuition about tendering.",
        },
        {
          zh: "把这类规则写进程序而不是留在人脑里，价值不在于自动化，而在于它逼你先把规则读准。写不出断言，通常说明你根本没看懂那条规则。",
          en: "Encoding rules like this in software rather than leaving them in someone's head isn't valuable because it automates — it's valuable because it forces you to read the rule correctly first. If you can't write the assertion, you usually didn't understand the clause.",
        },
      ],
    },
    {
      kind: "stack",
      groups: [
        {
          name: { zh: "校验", en: "Validation" },
          items: ["Python", "pytest（158 用例）", "确定性规则引擎", "PDF 哈希基线"],
        },
        {
          name: { zh: "产出", en: "Deliverables" },
          items: ["评分证据矩阵", "技术参数响应矩阵", "签字盖章检查表", "openpyxl / python-docx"],
        },
      ],
    },
  ],
};
