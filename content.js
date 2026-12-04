/**
 * 马廷昊 · 个人网站内容配置文件
 * ============================================================
 * 以后新增文章或 App 项目，只需要修改这个文件即可，无需改动布局与动效代码。
 *
 * 字段说明：
 * - status: "coming-soon"（预留占位）| "published"（已发布，可点击阅读或跳转）
 * - url: 可选；填外部链接后点击会跳转，留空则打开站内阅读/详情抽屉
 * - content: 文章正文段落数组（每项一段），或 App 项目亮点列表
 */

window.SITE_CONTENT = {
  profile: {
    name: "马廷昊",
    monogram: "MTH",
    role: "AI 产品经理",
    roleEn: "AI PRODUCT MANAGER",
    domain: "matinghao.com",
    heroLines: [
      { text: "马廷昊", lang: "cn" },
      { text: "AI 产品经理", lang: "cn" },
      { text: "BUILD & WRITE.", lang: "en" },
    ],
    heroLede:
      "聚焦 AI 应用探索与产品打磨。在这里记录我的产品思考与文章，并持续发布亲手打造的独立 App 项目。",
    // 地球上的三个科技/灵感坐标点（可按需修改）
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
    contact: [
      { label: "EMAIL", value: "待补充邮箱", href: "" },
      { label: "GITHUB", value: "GitHub 主页", href: "https://github.com/18505420513shiqi" },
      { label: "SITE", value: "matinghao.com", href: "#top" },
    ],
  },

  // ============================================================
  // 文章专栏（Writing）：按顺序显示，支持自由增删条目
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
        "后续将在这里发布关于 AI 产品定义、交互范式与实践复盘的完整内容，敬请期待。",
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
      title: "文章位 03 · AI 时代的产品经理工作流",
      summary: "预留给工具与效率实践——聊聊如何用 AI 辅助调研、文档、原型与数据分析。",
      url: "",
      content: [
        "这篇文章位置已预留，将用于沉淀日常打磨下来的 AI 工作流与协作经验。",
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
      summary: "预留给更自由的个人随笔，记录阅读摘录、年度思考与未完待续的想法。",
      url: "",
      content: [
        "这篇文章位置已预留，后续可持续扩充更多条目。",
      ],
    },
  ],

  // ============================================================
  // App 项目（Apps）：横向滚动展示卡，icon 可选：
  // "phone" | "spark" | "window" | "wave" | "compass"
  // ============================================================
  apps: [
    {
      code: "APP 01",
      status: "coming-soon",
      platform: "iOS · 预留槽位",
      icon: "phone",
      titleLines: ["APP 01", "独立项目预留"],
      summary:
        "预留给第一款个人独立 App。后续可在此展示产品定位、核心功能截图与下载体验入口。",
      url: "",
      cta: "即将上线",
      highlights: [
        "支持绑定 App Store / TestFlight / 官网体验链接",
        "支持在详情抽屉中补充核心功能介绍与产品设计背景",
      ],
    },
    {
      code: "APP 02",
      status: "coming-soon",
      platform: "AI TOOL · 预留槽位",
      icon: "spark",
      titleLines: ["APP 02", "AI 应用预留"],
      summary:
        "预留给结合大模型能力的智能工具或 Agent 应用，聚焦高频真实痛点与顺滑交互体验。",
      url: "",
      cta: "筹备中",
      highlights: [
        "面向具体场景打磨的 AI 原生交互与工作流",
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
        "后续可直接放上版本记录与安装包链接",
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
        "横向滚动区域会自动适配卡片总宽度",
      ],
    },
  ],
};
