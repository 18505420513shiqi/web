/**
 * 马廷昊-持续进化的AIPM · 个人网站内容配置文件
 * ============================================================
 * 以后新增文章、App 项目或修改个人简介，只需要编辑这个文件即可。
 *
 * 字段说明：
 * - status: "coming-soon"（预留占位）| "published"（已发布）
 * - url: 可选；填外部链接后点击会跳转，留空则打开站内详情/阅读弹窗
 */

window.SITE_CONTENT = {
  profile: {
    name: "马廷昊",
    headline: "马廷昊-持续进化的AIPM",
    monogram: "MTH",
    role: "持续进化的 AIPM",
    slogan: "AI 不该停在概念里，而要真正落在业务中",
    domain: "matinghao.com",
    email: "matinghao1@outlook.com",
    globeCities: [
      { name: "BEIJING", lat: 39.9, lon: 116.41 },
      { name: "TOKYO", lat: 35.68, lon: 139.65 },
      { name: "SINGAPORE", lat: 1.35, lon: 103.82 },
      { name: "SAN FRANCISCO", lat: 37.77, lon: -122.42 },
    ],
    globeArcs: [
      [0, 1],
      [0, 2],
      [1, 2],
      [1, 3],
    ],
  },

  // ============================================================
  // 首页核心理念三点（横向排布 + 专属交互动效）
  // ============================================================
  principles: [
    {
      index: "01",
      tag: "SCENARIO FIRST",
      text: "从真实场景出发，不为技术找需求",
      note: "先锚定用户与业务的真实断点，再决定是否引入 AI 能力。",
      anim: "target",
    },
    {
      index: "02",
      tag: "OUTCOME DRIVEN",
      text: "拿业务结果验收，拒绝技术自嗨",
      note: "所有模型调优与交互设计，最终都用转化、效率与留存说话。",
      anim: "bars",
    },
    {
      index: "03",
      tag: "STEADY DELIVERY",
      text: "克制幻觉与波动，交付确定感",
      note: "通过工程约束、评测闭环与兜底体验，把概率能力做成可靠产品。",
      anim: "wave",
    },
  ],

  // ============================================================
  // 文章界面（#writing）：按顺序显示，支持自由增删条目
  // ============================================================
  articles: [
    {
      index: "01",
      status: "coming-soon",
      category: "AI PRODUCT",
      date: "待发布",
      readTime: "预留位",
      title: "文章位 01 · AI 产品思考与方法论",
      summary: "预留给第一篇深度文章——探讨模型能力边界、场景拆解与 AI 原生交互设计。",
      url: "",
      content: [
        "这篇文章位置已预留，正在整理与撰写中。",
        "后续将在这里发布关于 AI 产品定义、业务落地与实践复盘的完整内容，敬请期待。",
      ],
    },
    {
      index: "02",
      status: "coming-soon",
      category: "BUILD LOG",
      date: "待发布",
      readTime: "预留位",
      title: "文章位 02 · 从 0 到 1 打造一款 AI App 复盘",
      summary: "预留给独立产品实战复盘——记录需求定义、原型验证、技术选型与上线细节。",
      url: "",
      content: [
        "这篇文章位置已预留，将用于分享独立 App 从想法到上线的完整实践记录。",
      ],
    },
    {
      index: "03",
      status: "coming-soon",
      category: "WORKFLOW",
      date: "待发布",
      readTime: "预留位",
      title: "文章位 03 · 业务场景里的 AI 工作流落地",
      summary: "预留给业务实践笔记——聊聊如何用评测与工程约束把大模型稳定接入真实流程。",
      url: "",
      content: [
        "这篇文章位置已预留，将用于沉淀日常打磨下来的 AI 业务落地方法与复盘。",
      ],
    },
    {
      index: "04",
      status: "coming-soon",
      category: "OBSERVATION",
      date: "待发布",
      readTime: "预留位",
      title: "文章位 04 · 行业观察与产品拆解笔记",
      summary: "预留给国内外优秀 AI 产品的拆解与评测，提炼可复用的设计原则。",
      url: "",
      content: [
        "这篇文章位置已预留，将持续记录值得反复琢磨的产品案例与趋势观察。",
      ],
    },
    {
      index: "05",
      status: "coming-soon",
      category: "ESSAY",
      date: "待发布",
      readTime: "预留位",
      title: "文章位 05 · 随笔、阅读与阶段性复盘",
      summary: "预留给更自由的个人随笔，记录阅读摘录、年度思考与持续进化的轨迹。",
      url: "",
      content: [
        "这篇文章位置已预留，后续可持续扩充更多条目。",
      ],
    },
  ],

  // ============================================================
  // 项目界面（#projects）：icon 可选 "phone" | "spark" | "window" | "wave" | "compass"
  // ============================================================
  apps: [
    {
      code: "APP 01",
      status: "coming-soon",
      platform: "iOS · 预留槽位",
      icon: "phone",
      titleLines: ["APP 01", "独立项目预留"],
      summary:
        "预留给第一款个人独立 App。后续可在此展示产品定位、核心功能截图与体验入口。",
      url: "",
      cta: "即将上线",
      highlights: [
        "支持绑定 App Store / TestFlight / 官网体验链接",
        "支持在详情弹窗中补充核心功能介绍与产品设计背景",
      ],
    },
    {
      code: "APP 02",
      status: "coming-soon",
      platform: "AI TOOL · 预留槽位",
      icon: "spark",
      titleLines: ["APP 02", "AI 应用预留"],
      summary:
        "预留给结合大模型能力的智能工具或 Agent 应用，聚焦高频真实痛点与稳定输出。",
      url: "",
      cta: "筹备中",
      highlights: [
        "面向具体业务场景打磨的 AI 原生交互与工作流",
        "上线后即可一键更新介绍与在线访问入口",
      ],
    },
    {
      code: "APP 03",
      status: "coming-soon",
      platform: "MACOS · 预留槽位",
      icon: "window",
      titleLines: ["APP 03", "效率工具预留"],
      summary:
        "预留给桌面端或跨平台效率小工具，用克制的设计解决日常创作与信息处理中的繁琐环节。",
      url: "",
      cta: "规划中",
      highlights: [
        "轻量、快速、无多余干扰的界面设计",
        "后续可直接放上版本记录与体验入口",
      ],
    },
    {
      code: "APP 04",
      status: "coming-soon",
      platform: "WEB / LAB · 预留槽位",
      icon: "wave",
      titleLines: ["APP 04", "交互实验预留"],
      summary:
        "预留给轻量 Web 应用、多模态小实验或有趣的概念验证 Demo，随时可以打开试玩。",
      url: "",
      cta: "孵化中",
      highlights: [
        "快速验证新奇交互与模型能力边界的实验场",
        "支持直接外链到线上 Demo 页面",
      ],
    },
    {
      code: "APP 05",
      status: "coming-soon",
      platform: "MORE · 持续更新",
      icon: "compass",
      titleLines: ["APP 05", "更多作品位"],
      summary:
        "持续构思与构建中的下一款产品。这里留给未来冒出来的好点子与长期打磨的作品。",
      url: "",
      cta: "敬请期待",
      highlights: [
        "在 content.js 中可随时增删项目卡片数量",
        "页面会自动适配展示布局",
      ],
    },
  ],

  // ============================================================
  // 关于我界面（#about）：个人简介、关注方向与经历预留框架
  // ============================================================
  about: {
    location: "待补充城市",
    status: "持续进化 · 构建中",
    bio: [
      "你好，我是马廷昊，一名持续进化的 AI 产品经理。我相信 AI 不该停在概念里，而要真正落在业务中。",
      "目前个人网站的整体结构已经搭好，后续我会逐步补充更完整的个人履历、产品思考文章与独立打造的 App 项目。",
    ],
    focusTags: [
      "真实业务场景落地",
      "AI 应用与 Agent 设计",
      "模型评测与确定性交付",
      "独立 App 打造",
    ],
    timeline: [
      {
        period: "NOW",
        role: "持续进化的 AIPM · 个人项目构建中",
        detail: "聚焦 AI 业务落地、产品方法沉淀与独立 App 探索（详细经历待补充）。",
      },
      {
        period: "PAST 01",
        role: "经历预留位 01",
        detail: "后续可填入过往核心产品经历、负责方向与代表业务结果。",
      },
      {
        period: "PAST 02",
        role: "经历预留位 02",
        detail: "后续可补充教育背景、早期经历或长期关注领域。",
      },
    ],
  },
};
