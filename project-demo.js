/**
 * 自动化剪辑 · 纯前端可交互功能展示台 (AutoClipWorkbench)
 * ============================================================
 * 纯前端状态机模拟：演示从原始录屏归档、本地转写选片、9:16 竖屏自动精剪包装、
 * 四平台差异化文案与多尺寸封面、智能排期定时发布，到数据复盘与标准迭代的完整闭环。
 * 所有演示片段、文案与数据均为合成示例，不涉及真实账号与后台调用。
 */
(function () {
  "use strict";

  const CLIPS = [
    {
      id: "CLIP-01",
      shortTitle: "为什么 90% 的 AI 功能上线没人用",
      hookType: "反常识冲突",
      priority: "强烈推荐",
      rawSec: 136,
      cutSec: 74,
      removedFillers: 18,
      packTitle: ["为什么 90% 的 AI 功能", "上线后【没人用】"],
      packEn: "WHY MOST AI FEATURES STAY UNUSED",
      summary: "拆解 AI 产品从“堆对话入口”转向“嵌入高频业务断点”的关键设计分水岭。",
      transcript: [
        { del: "嗯，那个就是说，我先喝口水啊，大家看屏幕……", keep: "很多团队做 AI 功能，第一反应就是在页面角落塞一个聊天框。" },
        { del: "呃其实怎么说呢，大概有", keep: "结果上线一个月，90% 的用户根本懒得点开去提问。" },
        { del: "就是那种，你懂我意思吧，", keep: "真正高频的工作流里，多打一行 Prompt 本身就是新的负担。" },
        { del: "然后我们复盘的时候就发现，", keep: "好的 AI 交互不是等用户来问，而是把草稿和判断直接送到手边，只让人做最后拍板。" },
      ],
      beats: [
        {
          time: "00:00",
          pct: 8,
          tag: "钩子开场",
          lead: "直击痛点",
          quote: ["90% 的 AI 功能没人用", "不是模型笨，是【入口错了】"],
          caption: "很多 AI 功能上线就吃灰，根本原因不在模型",
        },
        {
          time: "00:18",
          pct: 32,
          tag: "核心冲突",
          lead: "拆解断点",
          quote: ["硬塞一个聊天气泡", "用户根本【懒得打字】"],
          caption: "在高频流程里多写一段提示词，反而是新负担",
        },
        {
          time: "00:44",
          pct: 66,
          tag: "实操方案",
          lead: "交互原则",
          quote: ["把草稿送到手边", "只让人做【最后拍板】"],
          caption: "让 AI 先把 80% 脏活干完，把确认权留给人",
        },
        {
          time: "01:02",
          pct: 90,
          tag: "收尾金句",
          lead: "产品验收",
          quote: ["拒绝技术自嗨", "拿【业务确定感】验收"],
          caption: "真正留住用户的，是稳定可预期的结果交付",
        },
      ],
      platforms: {
        douyin: {
          name: "抖音",
          ratioLabel: "3:4 竖版 + 4:3 横版",
          candidates: [
            { formula: "反常识冲突", recommended: true, title: "90% 的 AI 功能上线没人用？不是模型笨，是你把聊天气泡塞错了地方" },
            { formula: "痛点直问", recommended: false, title: "花了三个月接大模型，为什么用户打开一次就再也不用了？" },
            { formula: "结论前置", recommended: false, title: "做 AI 产品别再堆对话框了：让用户少点三下，留存直接翻倍" },
          ],
          desc: "做 AI 产品最容易掉的坑，就是把聊天框当成万能解。把模型藏进高频业务断点里，只把关键拍板留给人，才算真正落地。",
          tags: ["#AI产品经理", "#产品设计", "#大模型落地", "#人机协作"],
        },
        xhs: {
          name: "小红书",
          ratioLabel: "3:4 竖版",
          candidates: [
            { formula: "干货清单", recommended: true, title: "复盘 10 个吃灰的 AI 功能：这 1 个交互误区劝退了 90% 用户" },
            { formula: "对比反差", recommended: false, title: "同样接大模型，为什么有的工具天天用，有的上线即吃灰？" },
            { formula: "经验避坑", recommended: false, title: "AI 产品经理血泪经验：千万别动不动就在角落塞聊天框" },
          ],
          desc: "整理了一条实战切片：大模型能力越来越强，但产品好不好用，取决于你有没有帮用户省去“组织 Prompt”的心理门槛。",
          tags: ["#AIPM", "#AI产品复盘", "#互联网产品", "#效率工作流"],
        },
        wechat: {
          name: "视频号",
          ratioLabel: "3:4 竖版",
          candidates: [
            { formula: "理性洞察", recommended: true, title: "为什么大多数 AI 功能留不住用户？聊透「对话式」和「流程式」的本质区别" },
            { formula: "行业复盘", recommended: false, title: "AI 落地的分水岭：从炫技的聊天入口，走向省事的业务闭环" },
            { formula: "方法总结", recommended: false, title: "把 80% 执行交给 AI，把 20% 拍板留给人，这才是靠谱的 AI 产品" },
          ],
          desc: "很多团队在 AI 落地时容易陷入技术自嗨。真正打动业务方的，往往不是模型多聪明，而是交互上是否足够克制、结果是否稳定可控。",
          tags: ["#AI产品", "#数字化转型", "#产品思维", "#效率工具"],
        },
        bilibili: {
          name: "B 站",
          ratioLabel: "4:3 列表 + 16:9 宽屏",
          candidates: [
            { formula: "专栏深度", recommended: true, title: "【AI产品拆解】为什么 90% 的 AI 功能上线没人用？聊聊入口与工作流设计" },
            { formula: "问题驱动", recommended: false, title: "【产品方法论】别再往页面塞聊天框了！大模型交互到底该怎么做？" },
            { formula: "实战复盘", recommended: false, title: "【从 0 到 1】AI 功能留存低的底层原因：别把写 Prompt 的成本甩给用户" },
          ],
          desc: "本条切片来自 AI 产品实战分享，拆解为什么「给现有软件加一个 AI 聊天框」往往跑不通，以及如何用流程嵌入提升真实使用率。",
          tags: ["AI产品经理", "交互设计", "大模型应用", "产品复盘"],
        },
      },
      covers: [
        { line1: "90% 的 AI 功能", line2: "上线后【没人用】", prop: "手持空白对话框卡片伸向镜头" },
        { line1: "别再往页面", line2: "硬塞【聊天框】", prop: "手比叉号指向发光对话气泡" },
        { line1: "好用的 AI", line2: "都藏在【流程里】", prop: "手持三步流程模块卡片递向镜头" },
      ],
    },
    {
      id: "CLIP-02",
      shortTitle: "做 Agent 别急着全自动，先画人机边界",
      hookType: "方法论拆解",
      priority: "强烈推荐",
      rawSec: 152,
      cutSec: 82,
      removedFillers: 21,
      packTitle: ["做 Agent 别急着全自动", "先画清【人机边界】"],
      packEn: "DESIGN HUMAN-IN-THE-LOOP FIRST",
      summary: "为什么真正能稳定跑在业务里的 Agent，靠的不是完全无人值守，而是清晰的审批卡点与状态交接。",
      transcript: [
        { del: "好，接下来聊第二个大家特别爱问的问题啊……", keep: "很多人设计 AI 工作流，上来就追求一键全自动，中间完全不要人。" },
        { del: "那实际上跑两天你就会发现，呃，", keep: "只要模型有 5% 的波动，全自动就会把一个小失误一路放大到对外事故。" },
        { del: "所以我自己现在做方案，", keep: "内部可撤销的活儿让 AI 一口气跑完，但凡涉及对外和花钱，必须设明确的人工拍板点。" },
        { del: "这样跑下来呢，", keep: "人只花 5% 的时间做关键决定，就能换回 95% 的稳定确定感。" },
      ],
      beats: [
        {
          time: "00:00",
          pct: 8,
          tag: "钩子开场",
          lead: "先泼冷水",
          quote: ["追求 100% 全自动", "往往是【翻车的开始】"],
          caption: "做 Agent 最容易踩的坑，是一上来就去掉人",
        },
        {
          time: "00:22",
          pct: 36,
          tag: "风险拆解",
          lead: "错误放大",
          quote: ["5% 的模型波动", "足以酿成【对外事故】"],
          caption: "链路越长，没有卡点的自动执行风险越不可控",
        },
        {
          time: "00:50",
          pct: 68,
          tag: "边界法则",
          lead: "人机分工",
          quote: ["内部可逆全自动", "对外拍板【必须留人】"],
          caption: "把状态机拆干净，人在关键节点点一下确认就行",
        },
        {
          time: "01:12",
          pct: 92,
          tag: "结果验收",
          lead: "稳定落地",
          quote: ["5% 人工把关", "换回【95% 确定感】"],
          caption: "真正敢放进业务的 Agent，边界永远画得很清楚",
        },
      ],
      platforms: {
        douyin: {
          name: "抖音",
          ratioLabel: "3:4 竖版 + 4:3 横版",
          candidates: [
            { formula: "反常识警示", recommended: true, title: "做 AI Agent 千万别追求 100% 全自动！先画清这 2 条人机边界" },
            { formula: "经验方法", recommended: false, title: "为什么你的 AI 工作流老翻车？少了最关键的「人工拍板卡点」" },
            { formula: "效率对比", recommended: false, title: "花 5% 时间做关键确认，让 AI 稳定干完 95% 重复活儿" },
          ],
          desc: "真正能跑进日常业务的 Agent，不是彻底把人踢出去，而是把可逆的繁琐工作自动化，把高风险决策权稳稳交还给人。",
          tags: ["#AIAgent", "#工作流设计", "#AI产品经理", "#人机协作"],
        },
        xhs: {
          name: "小红书",
          ratioLabel: "3:4 竖版",
          candidates: [
            { formula: "框架总结", recommended: true, title: "把 Agent 真正跑稳的秘诀：内部全自动 + 对外留卡点" },
            { formula: "避坑指南", recommended: false, title: "别再盲目吹全自动 Agent 了！产品经理怎么设计兜底边界？" },
            { formula: "干货笔记", recommended: false, title: "用状态机管 AI 工作流：出问题不阻塞，随时能人工接管" },
          ],
          desc: "分享一套我自己一直在用的 Agent 落地原则：环节之间只用状态交接，单点失败标「需人工」不拖垮全局。",
          tags: ["#Agent设计", "#AIPM笔记", "#效率自动化", "#产品方法论"],
        },
        wechat: {
          name: "视频号",
          ratioLabel: "3:4 竖版",
          candidates: [
            { formula: "商业实用", recommended: true, title: "AI Agent 怎么落地才敢真用？讲清「人机协作边界」的三个核心原则" },
            { formula: "视角切入", recommended: false, title: "为什么靠谱的自动化系统，反而会刻意留下几个“停顿点”？" },
            { formula: "案例拆解", recommended: false, title: "从概念到生产环境：给 AI 工作流加上确定性的状态机设计" },
          ],
          desc: "模型天生是概率输出，业务要的却是确定交付。清晰的人机分工和兜底机制，才是 Agent 从 Demo 走向真实生产力的关键。",
          tags: ["#人工智能", "#Agent", "#业务落地", "#产品经理"],
        },
        bilibili: {
          name: "B 站",
          ratioLabel: "4:3 列表 + 16:9 宽屏",
          candidates: [
            { formula: "深度干货", recommended: true, title: "【Agent架构思维】为什么千万别做 100% 全自动？人机边界与状态机设计拆解" },
            { formula: "避坑复盘", recommended: false, title: "【AI工程实战】工作流一跑就翻车？教你用 2 个审核卡点锁死确定性" },
            { formula: "体系分享", recommended: false, title: "【AIPM必修】如何把概率大模型包装成可靠的生产级自动化流水线" },
          ],
          desc: "结合自动化剪辑流水线的真实设计经验，拆解多环节 AI 任务如何通过状态机解耦、如何划定人机边界以及单点异常隔离。",
          tags: ["AIAgent", "工作流", "产品设计", "自动化"],
        },
      },
      covers: [
        { line1: "做 Agent 别全自动", line2: "先画清【人机边界】", prop: "手持双色分界卡板伸向镜头" },
        { line1: "5% 人工拍板", line2: "换【95% 确定感】", prop: "手持确认印章模型递向镜头" },
        { line1: "靠谱的工作流", line2: "都懂得【留卡点】", prop: "手持状态机节点卡片伸向镜头" },
      ],
    },
    {
      id: "CLIP-03",
      shortTitle: "模型幻觉压不下去？用工程约束兜底",
      hookType: "实战踩坑",
      priority: "备选",
      rawSec: 118,
      cutSec: 68,
      removedFillers: 14,
      packTitle: ["模型幻觉压不下去", "靠【工程约束】兜底"],
      packEn: "CONSTRAIN PROBABILITY WITH SYSTEMS",
      summary: "能用确定性脚本完成的事情绝不让模型临场发挥，把 Prompt 焦虑转化为结构化校验与规则文件。",
      transcript: [
        { del: "有同学问啊，说我改了一百遍 Prompt，怎么还是偶尔会胡说？", keep: "光靠改提示词，永远不可能把大模型的波动降到零。" },
        { del: "因为你让模型干了太多，呃，", keep: "排时间、算字数、校验格式这些确定性逻辑，本来就不该让模型凭感觉猜。" },
        { del: "把它拆开之后呢，", keep: "脚本负责 100% 确定性的校验和排期，模型只专心做它最擅长的理解与创作。" },
        { del: "同时把规则写进独立标准文件，", keep: "越用越准，改风格只改规则，不用重写整套系统。" },
      ],
      beats: [
        {
          time: "00:00",
          pct: 10,
          tag: "钩子开场",
          lead: "打破幻想",
          quote: ["改一百遍提示词", "也压不死【概率波动】"],
          caption: "只靠叠 Prompt 救不了生产环境的稳定性",
        },
        {
          time: "00:20",
          pct: 38,
          tag: "职责拆分",
          lead: "脚本兜底",
          quote: ["确定性逻辑写进脚本", "别让模型【临场发挥】"],
          caption: "排期、字数、轨道校验交给代码，零出错率",
        },
        {
          time: "00:42",
          pct: 68,
          tag: "规则解耦",
          lead: "标准沉淀",
          quote: ["风格写进规则文件", "系统就能【持续进化】"],
          caption: "把经验和红线沉淀为标准文件，随时迭代升级",
        },
        {
          time: "00:58",
          pct: 90,
          tag: "收尾总结",
          lead: "工程思维",
          quote: ["用确定性的工程", "框住【概率性的 AI】"],
          caption: "这就是把 AI 做成可靠产品的底层方法",
        },
      ],
      platforms: {
        douyin: {
          name: "抖音",
          ratioLabel: "3:4 竖版 + 4:3 横版",
          candidates: [
            { formula: "痛点破局", recommended: true, title: "Prompt 改了 100 遍还是不稳定？学会这招「脚本+模型」拆分立刻稳了" },
            { formula: "金句总结", recommended: false, title: "别再让大模型算时间查字数了！确定性的活必须交给代码兜底" },
            { formula: "方法对比", recommended: false, title: "高阶 AI 玩家都在用的思维：把规则从提示词里彻底拆出来" },
          ],
          desc: "把确定性计算交给脚本，把语义创作交给模型，再把风格与红线沉淀成独立规则文件，系统才能越跑越稳。",
          tags: ["#大模型", "#工程思维", "#AI工作流", "#提示词工程"],
        },
        xhs: {
          name: "小红书",
          ratioLabel: "3:4 竖版",
          candidates: [
            { formula: "实战心法", recommended: true, title: "治愈 Prompt 焦虑：用确定性工程兜住大模型的不确定性" },
            { formula: "结构拆解", recommended: false, title: "为什么别人的 AI 流水线这么稳？因为脚本、模型和标准是分开的" },
            { formula: "干货收藏", recommended: false, title: "AI 产品经理必备意识：哪些事交给模型，哪些事必须写死脚本" },
          ],
          desc: "记录一个非常实用的架构心得：能用确定性规则校验的环节，就绝不赌模型临场发挥。",
          tags: ["#AI产品经理", "#大模型应用", "#工程约束", "#工作流"],
        },
        wechat: {
          name: "视频号",
          ratioLabel: "3:4 竖版",
          candidates: [
            { formula: "深度观点", recommended: true, title: "大模型幻觉压不下去怎么办？聊聊 AI 产品里的「工程兜底」思维" },
            { formula: "实战方法", recommended: false, title: "别再死磕提示词了：把规则与执行解耦，AI 系统才能越用越准" },
            { formula: "总结提炼", recommended: false, title: "用确定性的工程约束，把概率能力做成靠谱产品" },
          ],
          desc: "模型负责理解与创意，脚本负责校验与确定性执行，标准文件负责沉淀业务经验，三者各司其职。",
          tags: ["#AI落地", "#产品方法", "#大模型", "#效率提升"],
        },
        bilibili: {
          name: "B 站",
          ratioLabel: "4:3 列表 + 16:9 宽屏",
          candidates: [
            { formula: "技术产品", recommended: true, title: "【AI工程实践】别再靠叠 Prompt 祈祷了！脚本、模型与标准文件的三层解耦" },
            { formula: "经验总结", recommended: false, title: "【大模型落地】如何压制 AI 波动？把确定性交给代码，把规则做成可迭代资产" },
            { formula: "方法分享", recommended: false, title: "【AIPM实战】从玄学调参到稳定交付：工程约束才是 AI 产品的护城河" },
          ],
          desc: "拆解自动化工作流稳定运行的核心秘密：确定性操作交给脚本，内容判断交给模型，行业经验沉淀到独立标准文档。",
          tags: ["AI工程", "Prompt", "产品经理", "自动化流水线"],
        },
      },
      covers: [
        { line1: "幻觉压不下去", line2: "靠【工程约束】兜底", prop: "手持代码校验框卡片伸向镜头" },
        { line1: "别再死磕 Prompt", line2: "学会【三层解耦】", prop: "手持三层结构积木递向镜头" },
        { line1: "用确定性工程", line2: "框住【概率 AI】", prop: "手持金属卡尺指向镜头" },
      ],
    },
  ];

  const ANALYTICS_DATA = {
    "24h": {
      label: "发布满 24 小时",
      views: "48,600",
      completion: "41.8%",
      stay5s: "68.4%",
      interact: "6.9%",
      platforms: [
        { name: "抖音", views: "21,400", completion: 44, stay5s: 71, tag: "钩子表现最佳" },
        { name: "小红书", views: "11,200", completion: 39, stay5s: 66, tag: "收藏率 4.8% 领先" },
        { name: "视频号", views: "9,800", completion: 42, stay5s: 69, tag: "转发扩散稳定" },
        { name: "B 站", views: "6,200", completion: 37, stay5s: 62, tag: "长尾持续爬坡" },
      ],
      note: "数据采集已达 24h 窗口；遵循迭代纪律，需满 72h 且同类规律 ≥5 条作品一致后才生成标准修改提案。",
      proposalReady: false,
    },
    "72h": {
      label: "发布满 72 小时（可归因）",
      views: "136,400",
      completion: "46.2%",
      stay5s: "73.1%",
      interact: "8.4%",
      platforms: [
        { name: "抖音", views: "58,900", completion: 49, stay5s: 76, tag: "前 3 秒留存 +6.4%" },
        { name: "小红书", views: "31,700", completion: 44, stay5s: 72, tag: "收藏 2,140 次" },
        { name: "视频号", views: "26,500", completion: 47, stay5s: 74, tag: "推荐流二次起量" },
        { name: "B 站", views: "19,300", completion: 42, stay5s: 68, tag: "三连比例提升" },
      ],
      note: "已满足 ≥72h 归因门槛：结合近期 6 条同类型成片数据，识别出稳定的前 3 秒留存规律，已生成标准迭代提案等待你拍板。",
      proposalReady: true,
    },
    "7d": {
      label: "发布满 7 天（长尾沉淀）",
      views: "214,800",
      completion: "47.5%",
      stay5s: "74.0%",
      interact: "9.1%",
      platforms: [
        { name: "抖音", views: "84,200", completion: 50, stay5s: 77, tag: "完播稳定前 10%" },
        { name: "小红书", views: "52,600", completion: 46, stay5s: 73, tag: "搜索长尾持续进流" },
        { name: "视频号", views: "41,100", completion: 48, stay5s: 75, tag: "社群转发贡献高" },
        { name: "B 站", views: "36,900", completion: 44, stay5s: 70, tag: "专栏合集拉动明显" },
      ],
      note: "7 天完整周期回流完成：评论区高频提问已自动归档为下一轮「新选题线索」，供选片环节参考。",
      proposalReady: true,
    },
  };

  function esc(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function renderGoldMarkup(text) {
    return esc(text).replace(/【([^】]+)】/g, '<span class="wb-gold">$1</span>');
  }

  let activeTimers = [];
  function clearTimers() {
    activeTimers.forEach((id) => {
      clearTimeout(id);
      clearInterval(id);
    });
    activeTimers = [];
  }

  function addTimeout(fn, ms) {
    const id = window.setTimeout(() => {
      activeTimers = activeTimers.filter((x) => x !== id);
      fn();
    }, ms);
    activeTimers.push(id);
    return id;
  }

  function createInitialState() {
    return {
      step: 0,
      ingested: false,
      ingesting: false,
      ingestLogStep: 0,
      selectedClipIds: ["CLIP-01", "CLIP-02"],
      activeClipId: "CLIP-01",
      compareTrim: true,
      layers: { titleBar: true, quoteCard: true, caption: true },
      beatIdx: 0,
      isPlaying: false,
      activePlatform: "douyin",
      pickedTitleIdx: {
        "CLIP-01": { douyin: 0, xhs: 0, wechat: 0, bilibili: 0 },
        "CLIP-02": { douyin: 0, xhs: 0, wechat: 0, bilibili: 0 },
        "CLIP-03": { douyin: 0, xhs: 0, wechat: 0, bilibili: 0 },
      },
      coverAspect: "3x4",
      coverVariantIdx: 0,
      draftApproved: false,
      preferredSlot: "10:00",
      simulateConflict: false,
      simulateRisk: false,
      publishing: false,
      publishStates: {
        douyin: "idle",
        xhs: "idle",
        wechat: "idle",
        bilibili: "idle",
      },
      horizon: "72h",
      stdVersion: "v1.0",
      proposalDecision: "pending", // pending | accepted | rejected
    };
  }

  function mount(rootEl) {
    if (!rootEl) return;
    clearTimers();
    let state = createInitialState();

    function getActiveClip() {
      return CLIPS.find((c) => c.id === state.activeClipId) || CLIPS[0];
    }

    function computeSlots() {
      const pSlot = state.preferredSlot;
      const altSlot = pSlot === "10:00" ? "12:00" : "10:00";
      const tomorrow = "明日";
      const dayAfter = "后日";
      return [
        {
          key: "douyin",
          name: "抖音",
          cover: "抖音_竖3x4 + 横4x3",
          slot: state.simulateConflict ? `${tomorrow} ${altSlot}（已自动避让冲突）` : `${tomorrow} ${pSlot}`,
          shifted: state.simulateConflict,
        },
        {
          key: "xhs",
          name: "小红书",
          cover: "小红书_3x4",
          slot: `${tomorrow} ${pSlot}`,
          shifted: false,
        },
        {
          key: "wechat",
          name: "视频号",
          cover: "视频号_3x4",
          slot: `${tomorrow} ${altSlot}`,
          shifted: false,
        },
        {
          key: "bilibili",
          name: "B 站",
          cover: "B站_4x3 + 16x9",
          slot: state.simulateConflict ? `${dayAfter} ${pSlot}` : `${tomorrow} ${altSlot}`,
          shifted: state.simulateConflict,
        },
      ];
    }

    function getPoolBadges() {
      const pool1 = state.ingested || state.step >= 1 ? { text: "已生成", tone: "ok" } : { text: "待归档", tone: "idle" };
      let pool2 = { text: "待转写", tone: "idle" };
      if (state.step >= 2) {
        pool2 = { text: `已剪辑 (${Math.max(1, state.selectedClipIds.length)} 条)`, tone: "ok" };
      } else if (state.ingested || state.step === 1) {
        pool2 = {
          text: `${CLIPS.length} 候选 · ${state.selectedClipIds.length} 待剪`,
          tone: state.selectedClipIds.length > 0 ? "warn" : "idle",
        };
      }

      const pubVals = Object.values(state.publishStates);
      const doneCount = pubVals.filter((v) => v === "scheduled").length;
      const riskCount = pubVals.filter((v) => v === "manual").length;
      let pool3 = { text: "未入池", tone: "idle" };
      if (state.step === 4) {
        pool3 = { text: `已发布 · ${state.horizon} 回流`, tone: "ok" };
      } else if (riskCount > 0) {
        pool3 = { text: `${doneCount} 已定时 · ${riskCount} 需人工`, tone: "risk" };
      } else if (doneCount === 4) {
        pool3 = { text: "4 平台已定时", tone: "ok" };
      } else if (state.draftApproved) {
        pool3 = { text: "待发布（已授权）", tone: "warn" };
      } else if (state.step >= 2) {
        pool3 = { text: "4 平台草稿", tone: "active" };
      }
      return { pool1, pool2, pool3 };
    }

    function stopPlayback() {
      state.isPlaying = false;
      clearTimers();
    }

    function startPlayback() {
      stopPlayback();
      state.isPlaying = true;
      render();
      const id = window.setInterval(() => {
        if (!state.isPlaying || state.step !== 1) {
          stopPlayback();
          return;
        }
        state.beatIdx = (state.beatIdx + 1) % 4;
        render();
      }, 2200);
      activeTimers.push(id);
    }

    function runIngestSimulation() {
      if (state.ingesting) return;
      stopPlayback();
      state.ingesting = true;
      state.ingested = false;
      state.ingestLogStep = 1;
      render();
      addTimeout(() => {
        state.ingestLogStep = 2;
        render();
      }, 360);
      addTimeout(() => {
        state.ingestLogStep = 3;
        render();
      }, 760);
      addTimeout(() => {
        state.ingestLogStep = 4;
        state.ingesting = false;
        state.ingested = true;
        render();
      }, 1180);
    }

    function runPublishSimulation() {
      if (state.publishing) return;
      stopPlayback();
      state.draftApproved = true;
      state.publishing = true;
      state.publishStates = { douyin: "running", xhs: "idle", wechat: "idle", bilibili: "idle" };
      render();

      const seq = ["douyin", "xhs", "wechat", "bilibili"];
      seq.forEach((key, idx) => {
        addTimeout(() => {
          if (state.simulateRisk && key === "wechat") {
            state.publishStates[key] = "manual";
          } else {
            state.publishStates[key] = "scheduled";
          }
          if (idx + 1 < seq.length) {
            state.publishStates[seq[idx + 1]] = "running";
          } else {
            state.publishing = false;
          }
          render();
        }, 520 * (idx + 1));
      });
    }

    function renderStep0() {
      const stepsLog = [
        { idx: 1, text: "扫描原片：识别 2026-12-02_AI产品实战课.mkv（3h42m），跨天文件自动跳过保护" },
        { idx: 2, text: "无损转封装：ffmpeg -c copy 输出 MP4，校验音视频轨道与时长 100% 一致" },
        { idx: 3, text: "本地转写：Apple Silicon 离线转写逐字稿，自动过滤静音段幻觉句" },
        { idx: 4, text: "复盘与选片：写入 ① 复盘池，提炼 3 条高价值切片写入 ② 候选切片池" },
      ];
      const shownLog = state.ingested ? 4 : state.ingestLogStep;

      return `
        <div class="wb-grid wb-grid-2">
          <div class="wb-panel">
            <div class="wb-panel-head">
              <span class="wb-panel-kicker">TRIGGER · 收课归档与转写</span>
              <span class="wb-chip ${state.ingested ? "is-ok" : state.ingesting ? "is-active" : ""}">
                ${state.ingested ? "已完成归档与选片" : state.ingesting ? "流水线执行中…" : "等待触发"}
              </span>
            </div>

            <div class="wb-file-list">
              <div class="wb-file-item ${state.ingested ? "is-done" : ""}">
                <div class="wb-file-main">
                  <span class="wb-file-name">2026-12-02_AI产品实战课.mkv</span>
                  <span class="wb-file-meta">3h 42m · 14.8 GB · 原片保留不删除</span>
                </div>
                <span class="wb-status-tag ${state.ingested ? "is-ok" : "is-active"}">
                  ${state.ingested ? "已无损归档 ✓" : state.ingesting ? "处理中…" : "待处理"}
                </span>
              </div>
              <div class="wb-file-item is-skipped">
                <div class="wb-file-main">
                  <span class="wb-file-name">2026-12-03_00-18_补充录制.mkv</span>
                  <span class="wb-file-meta">跨午夜录制 · 自动触发安全保护规则</span>
                </div>
                <span class="wb-status-tag is-warn">跳过 · 待人工确认</span>
              </div>
            </div>

            <div class="wb-action-row">
              <button type="button" class="wb-btn wb-btn-primary" data-action="run-ingest" ${state.ingesting ? "disabled" : ""}>
                ${state.ingesting ? "正在执行归档与转写…" : state.ingested ? "↻ 重新模拟执行「收课」" : "▶ 点击触发「收课」演示"}
              </button>
            </div>

            <ol class="wb-log-list" aria-live="polite">
              ${stepsLog
                .map((s) => {
                  const done = shownLog >= s.idx && (!state.ingesting || shownLog > s.idx);
                  const active = state.ingesting && shownLog === s.idx;
                  return `
                    <li class="wb-log-item ${done ? "is-done" : active ? "is-active" : ""}">
                      <span class="wb-log-dot" aria-hidden="true">${done ? "✓" : active ? "●" : s.idx}</span>
                      <span>${esc(s.text)}</span>
                    </li>`;
                })
                .join("")}
            </ol>
          </div>

          <div class="wb-panel">
            <div class="wb-panel-head">
              <span class="wb-panel-kicker">NOTION ② 候选切片池 · 人机决策卡点 #1</span>
              <span class="wb-chip is-warn">已标待剪：${state.selectedClipIds.length} 条</span>
            </div>
            <p class="wb-panel-sub">
              AI 自动挑出候选后在此停下。<strong>点击下方卡片右侧状态</strong>，亲自决定哪些片段进入「待剪」：
            </p>
            <div class="wb-clip-list">
              ${CLIPS.map((clip) => {
                const picked = state.selectedClipIds.includes(clip.id);
                return `
                  <div class="wb-clip-card ${picked ? "is-picked" : ""}">
                    <div class="wb-clip-info">
                      <div class="wb-clip-meta">
                        <span class="wb-mono-id">${esc(clip.id)}</span>
                        <span>${esc(clip.hookType)}</span>
                        <span>${clip.cutSec}s</span>
                        <span class="wb-prio">${esc(clip.priority)}</span>
                      </div>
                      <p class="wb-clip-title">${esc(clip.shortTitle)}</p>
                      <p class="wb-clip-sum">${esc(clip.summary)}</p>
                    </div>
                    <button type="button" class="wb-toggle-pill ${picked ? "is-picked" : ""}" data-action="toggle-clip" data-clip="${esc(clip.id)}">
                      ${picked ? "✓ 待剪" : "+ 候选"}
                    </button>
                  </div>`;
              }).join("")}
            </div>
            <div class="wb-panel-foot">
              <span class="wb-foot-hint">选片决定权永远留给人，勾选后即可进入自动剪辑</span>
              <button type="button" class="wb-btn wb-btn-primary" data-action="goto-step" data-step="1">
                下一步：自动精剪包装 →
              </button>
            </div>
          </div>
        </div>
      `;
    }

    function renderStep1() {
      const clip = getActiveClip();
      const beat = clip.beats[state.beatIdx] || clip.beats[0];

      return `
        <div class="wb-grid wb-grid-edit">
          <div class="wb-panel">
            <div class="wb-panel-head">
              <span class="wb-panel-kicker">TRIGGER · 出片（自动精剪 + 9:16 包装）</span>
              <span class="wb-chip is-active">1080×1920 · 30fps</span>
            </div>

            <div class="wb-subtabs" role="tablist" aria-label="切换体验切片">
              ${CLIPS.map((c) => {
                const isSel = c.id === clip.id;
                const marked = state.selectedClipIds.includes(c.id);
                return `
                  <button type="button" class="wb-subtab ${isSel ? "is-active" : ""}" data-action="select-clip" data-clip="${esc(c.id)}">
                    <span>${esc(c.id)}</span>
                    ${marked ? '<i class="wb-dot-gold" title="已标待剪"></i>' : ""}
                  </button>`;
              }).join("")}
            </div>

            <!-- Transcript trim preview -->
            <div class="wb-box">
              <div class="wb-box-head">
                <span class="wb-box-title">文稿精剪预览（${clip.rawSec}s → ${clip.cutSec}s · 删口癖 ${clip.removedFillers} 处）</span>
                <button type="button" class="wb-mini-toggle ${state.compareTrim ? "is-on" : ""}" data-action="toggle-compare">
                  ${state.compareTrim ? "隐藏删除痕迹" : "显示删去的口水词"}
                </button>
              </div>
              <div class="wb-transcript">
                ${clip.transcript
                  .map(
                    (seg) => `
                    <p>
                      ${state.compareTrim ? `<del class="wb-del">${esc(seg.del)}</del>` : ""}
                      <span class="wb-keep">${esc(seg.keep)}</span>
                    </p>`
                  )
                  .join("")}
              </div>
            </div>

            <!-- Packaging Layer Switches -->
            <div class="wb-box">
              <div class="wb-box-head">
                <span class="wb-box-title">实时叠加包装层（点击开关，右侧画面即时生效）</span>
              </div>
              <div class="wb-layer-toggles">
                <button type="button" class="wb-layer-btn ${state.layers.titleBar ? "is-on" : ""}" data-action="toggle-layer" data-layer="titleBar">
                  <span>${state.layers.titleBar ? "✓" : "○"}</span> 顶部双行标题栏 + 金色重点词
                </button>
                <button type="button" class="wb-layer-btn ${state.layers.quoteCard ? "is-on" : ""}" data-action="toggle-layer" data-layer="quoteCard">
                  <span>${state.layers.quoteCard ? "✓" : "○"}</span> 中屏动态金句卡
                </button>
                <button type="button" class="wb-layer-btn ${state.layers.caption ? "is-on" : ""}" data-action="toggle-layer" data-layer="caption">
                  <span>${state.layers.caption ? "✓" : "○"}</span> 底部单行精准字幕（≤15字）
                </button>
              </div>
            </div>

            <!-- Interactive Timeline Chapters -->
            <div class="wb-box">
              <div class="wb-box-head">
                <span class="wb-box-title">时间轴卡点预览（点击跳转或自动轮播）</span>
                <button type="button" class="wb-mini-toggle ${state.isPlaying ? "is-on" : ""}" data-action="toggle-play">
                  ${state.isPlaying ? "❚❚ 暂停模拟播放" : "▶ 自动播放卡点"}
                </button>
              </div>
              <div class="wb-timeline-track">
                <div class="wb-timeline-fill" style="width:${beat.pct}%"></div>
              </div>
              <div class="wb-beats-row">
                ${clip.beats
                  .map(
                    (b, idx) => `
                    <button type="button" class="wb-beat-btn ${idx === state.beatIdx ? "is-active" : ""}" data-action="select-beat" data-beat="${idx}">
                      <span class="wb-beat-time">${esc(b.time)}</span>
                      <span class="wb-beat-tag">${esc(b.tag)}</span>
                    </button>`
                  )
                  .join("")}
              </div>
            </div>

            <div class="wb-panel-foot">
              <span class="wb-foot-hint">成片自动写入切片编号元数据，导出 .mp4 + .srt</span>
              <button type="button" class="wb-btn wb-btn-primary" data-action="goto-step" data-step="2">
                下一步：生成多平台文案与封面 →
              </button>
            </div>
          </div>

          <!-- Right: Live 9:16 Phone Packaging Preview -->
          <div class="wb-phone-stage">
            <div class="wb-phone-frame">
              <div class="wb-phone-notch">
                <span>9:16 PREVIEW</span>
                <span>${esc(beat.time)} / 01:${String(clip.cutSec - 60).padStart(2, "0")}</span>
              </div>

              <!-- Top Packaging Title Panel -->
              <div class="wb-p-top ${state.layers.titleBar ? "" : "is-muted"}">
                ${
                  state.layers.titleBar
                    ? `
                    <div class="wb-p-title">
                      <div>${renderGoldMarkup(clip.packTitle[0])}</div>
                      <div>${renderGoldMarkup(clip.packTitle[1])}</div>
                    </div>
                    <div class="wb-p-en">${esc(clip.packEn)}</div>`
                    : `<div class="wb-p-off">标题栏层已关闭</div>`
                }
              </div>

              <!-- Gold Hairline Top -->
              <div class="wb-p-goldline"></div>

              <!-- Middle 16:9 Speaker Window -->
              <div class="wb-p-video ${state.isPlaying ? "is-playing" : ""}">
                <div class="wb-p-badge">${esc(clip.id)} · ${esc(beat.tag)}</div>
                <div class="wb-p-wave" aria-hidden="true">
                  <span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span>
                </div>
                <div class="wb-p-vidnote">16:9 主讲画面窗口（无损裁剪接入）</div>
              </div>

              <!-- Gold Hairline Bottom -->
              <div class="wb-p-goldline"></div>

              <!-- Bottom Panel: Quote Card + Caption -->
              <div class="wb-p-bottom">
                <div class="wb-p-quote ${state.layers.quoteCard ? "" : "is-muted"}">
                  ${
                    state.layers.quoteCard
                      ? `
                      <div class="wb-p-qlead"><i></i><span>${esc(beat.lead)}</span><i></i></div>
                      <div class="wb-p-qmain">
                        <div>${renderGoldMarkup(beat.quote[0])}</div>
                        <div>${renderGoldMarkup(beat.quote[1])}</div>
                      </div>`
                      : `<div class="wb-p-off">金句卡层已关闭</div>`
                  }
                </div>
                <div class="wb-p-caption ${state.layers.caption ? "" : "is-muted"}">
                  ${state.layers.caption ? esc(beat.caption) : "字幕层已关闭"}
                </div>
              </div>
            </div>
          </div>
        </div>
      `;
    }

    function renderStep2() {
      const clip = getActiveClip();
      const platKeys = ["douyin", "xhs", "wechat", "bilibili"];
      const plat = clip.platforms[state.activePlatform] || clip.platforms.douyin;
      const pickedIdx = (state.pickedTitleIdx[clip.id] && state.pickedTitleIdx[clip.id][state.activePlatform]) || 0;
      const activeCand = plat.candidates[pickedIdx] || plat.candidates[0];
      const cover = clip.covers[state.coverVariantIdx] || clip.covers[0];

      return `
        <div class="wb-grid wb-grid-2">
          <div class="wb-panel">
            <div class="wb-panel-head">
              <span class="wb-panel-kicker">NOTION ③ 发布池草稿 · 四平台差异化文案</span>
              <span class="wb-chip is-ok">✓ 红线与字数自检通过</span>
            </div>

            <div class="wb-subtabs" role="tablist" aria-label="切换平台文案">
              ${platKeys
                .map(
                  (k) => `
                  <button type="button" class="wb-subtab ${k === state.activePlatform ? "is-active" : ""}" data-action="select-platform" data-platform="${k}">
                    ${esc(clip.platforms[k].name)}
                  </button>`
                )
                .join("")}
            </div>

            <p class="wb-panel-sub">
              每个平台按不同公式产出 <strong>3 套候选标题</strong>（默认采用 AI 推荐），点击即可切换最终定稿：
            </p>

            <div class="wb-cand-list">
              ${plat.candidates
                .map((c, idx) => {
                  const active = idx === pickedIdx;
                  const letter = ["A", "B", "C"][idx];
                  return `
                    <button type="button" class="wb-cand-card ${active ? "is-active" : ""}" data-action="pick-title" data-idx="${idx}">
                      <span class="wb-cand-top">
                        <span class="wb-cand-badge">候选 ${letter} · ${esc(c.formula)}</span>
                        ${c.recommended ? '<span class="wb-rec-tag">AI 推荐</span>' : ""}
                        ${active ? '<span class="wb-used-tag">当前选用 ✓</span>' : ""}
                      </span>
                      <span class="wb-cand-title">${esc(c.title)}</span>
                    </button>`;
                })
                .join("")}
            </div>

            <div class="wb-box wb-copy-preview">
              <div class="wb-box-head">
                <span class="wb-box-title">定稿简介与话题（${esc(plat.name)} · ${activeCand.title.length} 字）</span>
              </div>
              <p class="wb-copy-desc">${esc(plat.desc)}</p>
              <div class="wb-copy-tags">
                ${plat.tags.map((t) => `<span>${esc(t)}</span>`).join("")}
              </div>
            </div>
          </div>

          <div class="wb-panel">
            <div class="wb-panel-head">
              <span class="wb-panel-kicker">AI 封面工坊 · 统一风格多尺寸输出</span>
              <span class="wb-chip is-active">6 张平台成品</span>
            </div>

            <div class="wb-cover-controls">
              <div class="wb-seg-group" role="tablist" aria-label="切换封面比例">
                <button type="button" class="wb-seg-btn ${state.coverAspect === "3x4" ? "is-active" : ""}" data-action="set-aspect" data-aspect="3x4">3:4 竖版</button>
                <button type="button" class="wb-seg-btn ${state.coverAspect === "4x3" ? "is-active" : ""}" data-action="set-aspect" data-aspect="4x3">4:3 横版</button>
                <button type="button" class="wb-seg-btn ${state.coverAspect === "16x9" ? "is-active" : ""}" data-action="set-aspect" data-aspect="16x9">16:9 宽屏</button>
              </div>
              <div class="wb-seg-group" role="tablist" aria-label="切换封面文案候选">
                ${clip.covers
                  .map(
                    (_, i) => `
                    <button type="button" class="wb-seg-btn ${i === state.coverVariantIdx ? "is-active" : ""}" data-action="set-cover-var" data-idx="${i}">
                      封面字 ${i + 1}
                    </button>`
                  )
                  .join("")}
              </div>
            </div>

            <div class="wb-cover-stage">
              <div class="wb-cover-mockup ratio-${state.coverAspect}">
                <div class="wb-cm-glow"></div>
                <div class="wb-cm-topmeta">
                  <span>${state.coverAspect.replace("x", ":")} · ${esc(clip.id)}</span>
                  <span>逐字核对 ✓</span>
                </div>
                <div class="wb-cm-prop">
                  <span class="wb-cm-prop-pill">道具构图：${esc(cover.prop)}</span>
                </div>
                <div class="wb-cm-headline">
                  <div>${renderGoldMarkup(cover.line1)}</div>
                  <div>${renderGoldMarkup(cover.line2)}</div>
                </div>
              </div>
            </div>

            <div class="wb-export-files">
              <span>抖音_竖3x4.jpg</span>
              <span>小红书_3x4.jpg</span>
              <span>视频号_3x4.jpg</span>
              <span>抖音_横4x3.jpg</span>
              <span>B站_4x3.jpg</span>
              <span>B站_16x9.jpg</span>
            </div>

            <div class="wb-panel-foot">
              <span class="wb-foot-hint">人机决策卡点 #2：审核定稿后才授权发布</span>
              <button type="button" class="wb-btn wb-btn-primary" data-action="approve-draft">
                ${state.draftApproved ? "✓ 已标「待发布」，前往排期 →" : "审核通过：设为「待发布」 →"}
              </button>
            </div>
          </div>
        </div>
      `;
    }

    function renderStep3() {
      const slots = computeSlots();
      const allDone = Object.values(state.publishStates).every((v) => v === "scheduled");
      const hasManual = Object.values(state.publishStates).some((v) => v === "manual");

      return `
        <div class="wb-panel wb-panel-full">
          <div class="wb-panel-head">
            <span class="wb-panel-kicker">TRIGGER · 发布（智能排期 + 四平台定时提交）</span>
            <span class="wb-chip ${allDone ? "is-ok" : hasManual ? "is-risk" : "is-warn"}">
              ${allDone ? "4 平台全部已定时 ✓" : hasManual ? "1 个平台等待人工扫码" : "铁律：仅定时，绝不立即发布"}
            </span>
          </div>

          <div class="wb-rule-banner">
            <strong>安全铁律：</strong>
            提交前自动核验「定时模式已开启 + 时间匹配排期 + 按钮文字含『定时』」，否则拒绝点击并标为「需人工」。
          </div>

          <div class="wb-pub-controls">
            <div class="wb-seg-group">
              <span class="wb-ctl-label">优先档位：</span>
              <button type="button" class="wb-seg-btn ${state.preferredSlot === "10:00" ? "is-active" : ""}" data-action="set-slot" data-slot="10:00">10:00 档</button>
              <button type="button" class="wb-seg-btn ${state.preferredSlot === "12:00" ? "is-active" : ""}" data-action="set-slot" data-slot="12:00">12:00 档</button>
            </div>

            <button type="button" class="wb-layer-btn ${state.simulateConflict ? "is-on" : ""}" data-action="toggle-conflict">
              <span>${state.simulateConflict ? "✓" : "○"}</span> 模拟明日 ${state.preferredSlot} 已被占用（自动顺延）
            </button>

            <button type="button" class="wb-layer-btn ${state.simulateRisk ? "is-on" : ""}" data-action="toggle-risk">
              <span>${state.simulateRisk ? "✓" : "○"}</span> 模拟视频号触发扫码弹窗（故障隔离）
            </button>
          </div>

          <div class="wb-pub-grid">
            ${slots
              .map((s) => {
                const st = state.publishStates[s.key];
                const badgeText =
                  st === "scheduled"
                    ? "已定时 ✓"
                    : st === "running"
                    ? "填表上传中…"
                    : st === "manual"
                    ? "需人工 · 待扫码"
                    : "待提交";
                return `
                  <div class="wb-pub-card is-${st}">
                    <div class="wb-pub-top">
                      <span class="wb-pub-name">${esc(s.name)}</span>
                      <span class="wb-status-tag ${st === "scheduled" ? "is-ok" : st === "manual" ? "is-risk" : st === "running" ? "is-active" : ""}">
                        ${badgeText}
                      </span>
                    </div>
                    <p class="wb-pub-slot ${s.shifted ? "is-shifted" : ""}">排期：${esc(s.slot)}</p>
                    <p class="wb-pub-meta">封面：${esc(s.cover)}</p>
                    <div class="wb-pub-checks">
                      <span class="${st === "scheduled" || st === "running" ? "is-ok" : ""}">1. 上传成片与封面</span>
                      <span class="${st === "scheduled" ? "is-ok" : ""}">2. 核对定时模式（非立即）</span>
                    </div>
                    ${
                      st === "manual"
                        ? `<button type="button" class="wb-mini-resolve" data-action="resolve-manual" data-platform="${s.key}">模拟我已扫码，继续完成提交 →</button>`
                        : ""
                    }
                  </div>`;
              })
              .join("")}
          </div>

          <div class="wb-panel-foot">
            <button type="button" class="wb-btn wb-btn-primary" data-action="run-publish" ${state.publishing ? "disabled" : ""}>
              ${state.publishing ? "正在逐平台执行定时提交…" : allDone ? "↻ 重新模拟定时发布" : "▶ 模拟浏览器自动定时发布"}
            </button>
            <button type="button" class="wb-btn wb-btn-ghost" data-action="goto-step" data-step="4">
              下一步：查看发布后数据与迭代 →
            </button>
          </div>
        </div>
      `;
    }

    function renderStep4() {
      const data = ANALYTICS_DATA[state.horizon] || ANALYTICS_DATA["72h"];

      return `
        <div class="wb-grid wb-grid-2">
          <div class="wb-panel">
            <div class="wb-panel-head">
              <span class="wb-panel-kicker">TRIGGER · 数据（只读采集 + 四平台对比）</span>
              <span class="wb-chip is-active">标准版本：${esc(state.stdVersion)}</span>
            </div>

            <div class="wb-subtabs" role="tablist" aria-label="切换监测时间窗">
              ${["24h", "72h", "7d"]
                .map(
                  (h) => `
                  <button type="button" class="wb-subtab ${h === state.horizon ? "is-active" : ""}" data-action="set-horizon" data-horizon="${h}">
                    满 ${h} 数据
                  </button>`
                )
                .join("")}
            </div>

            <div class="wb-kpi-grid">
              <div class="wb-kpi"><span class="wb-kpi-val">${esc(data.views)}</span><span class="wb-kpi-lab">四平台总播放</span></div>
              <div class="wb-kpi"><span class="wb-kpi-val">${esc(data.completion)}</span><span class="wb-kpi-lab">平均完播率</span></div>
              <div class="wb-kpi"><span class="wb-kpi-val">${esc(data.stay5s)}</span><span class="wb-kpi-lab">5 秒留存率</span></div>
              <div class="wb-kpi"><span class="wb-kpi-val">${esc(data.interact)}</span><span class="wb-kpi-lab">综合互动率</span></div>
            </div>

            <div class="wb-bars-list">
              ${data.platforms
                .map(
                  (p) => `
                  <div class="wb-bar-row">
                    <div class="wb-bar-head">
                      <strong>${esc(p.name)}</strong>
                      <span>${esc(p.views)} 播放 · 完播 ${p.completion}% · <em>${esc(p.tag)}</em></span>
                    </div>
                    <div class="wb-bar-track">
                      <div class="wb-bar-fill" style="width:${p.completion * 1.65}%"></div>
                    </div>
                  </div>`
                )
                .join("")}
            </div>
          </div>

          <div class="wb-panel">
            <div class="wb-panel-head">
              <span class="wb-panel-kicker">归因诊断与标准自迭代（只提案不擅改）</span>
              <span class="wb-chip ${state.proposalDecision === "accepted" ? "is-ok" : "is-warn"}">
                ${state.proposalDecision === "accepted" ? "已升级至 v1.1 ✓" : state.proposalDecision === "rejected" ? "保持 v1.0" : "待你拍板"}
              </span>
            </div>

            <div class="wb-attr-list">
              <div class="wb-attr-item">
                <span>完播与 5 秒留存</span>
                <strong>→ 归因到「剪辑标准」</strong>
              </div>
              <div class="wb-attr-item">
                <span>曝光与点击率</span>
                <strong>→ 归因到「文案与封面标准」</strong>
              </div>
              <div class="wb-attr-item">
                <span>收藏转发与评论提问</span>
                <strong>→ 归因到「选题标准 + 新选题池」</strong>
              </div>
            </div>

            <div class="wb-proposal-card ${state.proposalDecision === "accepted" ? "is-accepted" : ""}">
              <p class="wb-prop-kicker">AI 标准迭代提案 · ${esc(data.label)}</p>
              <p class="wb-prop-note">${esc(data.note)}</p>
              ${
                data.proposalReady
                  ? `
                  <div class="wb-prop-diff">
                    <strong>建议改动（一次只改一项）：</strong>
                    将开场结论金句卡从第 3 秒提前至第 0 帧随钩子同步弹出（依据：同平台近 6 条成片 5 秒留存均值高出 +6.4%）。
                  </div>
                  <div class="wb-prop-actions">
                    <button type="button" class="wb-btn wb-btn-primary" data-action="accept-proposal">
                      ${state.proposalDecision === "accepted" ? "✓ 已采纳并升级为 v1.1" : "✓ 同意提案，升级标准至 v1.1"}
                    </button>
                    <button type="button" class="wb-btn wb-btn-ghost" data-action="reject-proposal">
                      暂不采纳
                    </button>
                  </div>`
                  : `<div class="wb-prop-wait">切换到「满 72h 数据」或「满 7d 数据」即可触发归因与标准迭代提案。</div>`
              }
            </div>

            <div class="wb-panel-foot">
              <span class="wb-foot-hint">
                ${state.proposalDecision === "accepted" ? "下一轮「收课 → 出片」将自动沿用 v1.1 新标准" : "数据越积累，整条自动化剪辑流水线越贴近你的风格"}
              </span>
              <button type="button" class="wb-btn wb-btn-ghost" data-action="reset-demo">
                ↻ 重新体验全流程
              </button>
            </div>
          </div>
        </div>
      `;
    }

    function render() {
      const pools = getPoolBadges();
      const stepsMeta = [
        { num: "01", label: "归档与选片", trigger: "收课" },
        { num: "02", label: "自动精剪包装", trigger: "出片·剪辑" },
        { num: "03", label: "文案与封面", trigger: "出片·包装" },
        { num: "04", label: "四平台定时发", trigger: "发布" },
        { num: "05", label: "复盘与迭代", trigger: "数据" },
      ];

      let bodyHtml = "";
      if (state.step === 0) bodyHtml = renderStep0();
      else if (state.step === 1) bodyHtml = renderStep1();
      else if (state.step === 2) bodyHtml = renderStep2();
      else if (state.step === 3) bodyHtml = renderStep3();
      else bodyHtml = renderStep4();

      rootEl.innerHTML = `
        <div class="wb-shell">
          <!-- Top Bar: Window Chrome + 3-Pool State Machine + Reset -->
          <div class="wb-chrome">
            <div class="wb-chrome-left">
              <span class="wb-lights" aria-hidden="true"><i></i><i></i><i></i></span>
              <span class="wb-brand-tag">AUTO CLIP // INTERACTIVE SIMULATOR</span>
            </div>
            <div class="wb-pools" aria-label="状态池实时状态">
              <span class="wb-pool-pill is-${pools.pool1.tone}"><b>① 复盘池</b> ${esc(pools.pool1.text)}</span>
              <span class="wb-pool-pill is-${pools.pool2.tone}"><b>② 候选池</b> ${esc(pools.pool2.text)}</span>
              <span class="wb-pool-pill is-${pools.pool3.tone}"><b>③ 发布池</b> ${esc(pools.pool3.text)}</span>
            </div>
            <button type="button" class="wb-reset-btn" data-action="reset-demo">重置</button>
          </div>

          <!-- 5-Step Pipeline Stepper -->
          <nav class="wb-stepper" role="tablist" aria-label="流水线五个环节">
            ${stepsMeta
              .map(
                (s, idx) => `
                <button type="button" role="tab" aria-selected="${idx === state.step}" class="wb-step-btn ${idx === state.step ? "is-active" : ""} ${idx < state.step ? "is-passed" : ""}" data-action="goto-step" data-step="${idx}">
                  <span class="wb-step-num">${s.num}</span>
                  <span class="wb-step-text">
                    <strong>${s.label}</strong>
                    <small>触发词：${s.trigger}</small>
                  </span>
                </button>`
              )
              .join("")}
          </nav>

          <!-- Active Stage Panel -->
          <div class="wb-body">${bodyHtml}</div>
        </div>
      `;
    }

    // Event delegation on rootEl (replace listener cleanly on re-mount)
    if (rootEl._wbHandler) {
      rootEl.removeEventListener("click", rootEl._wbHandler);
    }

    rootEl._wbHandler = function (e) {
      const btn = e.target.closest("[data-action]");
      if (!btn) return;
      const action = btn.dataset.action;

      switch (action) {
        case "goto-step": {
          stopPlayback();
          const nextStep = Number(btn.dataset.step);
          if (nextStep >= 1 && !state.ingested) state.ingested = true;
          if (nextStep === 1 && state.selectedClipIds.length > 0 && !state.selectedClipIds.includes(state.activeClipId)) {
            state.activeClipId = state.selectedClipIds[0];
          }
          state.step = Math.max(0, Math.min(4, nextStep));
          render();
          break;
        }
        case "run-ingest":
          runIngestSimulation();
          break;
        case "toggle-clip": {
          const cid = btn.dataset.clip;
          if (state.selectedClipIds.includes(cid)) {
            if (state.selectedClipIds.length > 1) {
              state.selectedClipIds = state.selectedClipIds.filter((x) => x !== cid);
            }
          } else {
            state.selectedClipIds = state.selectedClipIds.concat(cid);
          }
          state.ingested = true;
          render();
          break;
        }
        case "select-clip":
          stopPlayback();
          state.activeClipId = btn.dataset.clip;
          state.beatIdx = 0;
          render();
          break;
        case "toggle-compare":
          state.compareTrim = !state.compareTrim;
          render();
          break;
        case "toggle-layer": {
          const layer = btn.dataset.layer;
          state.layers[layer] = !state.layers[layer];
          render();
          break;
        }
        case "select-beat":
          stopPlayback();
          state.beatIdx = Number(btn.dataset.beat) || 0;
          render();
          break;
        case "toggle-play":
          if (state.isPlaying) {
            stopPlayback();
            render();
          } else {
            startPlayback();
          }
          break;
        case "select-platform":
          state.activePlatform = btn.dataset.platform;
          render();
          break;
        case "pick-title": {
          const clipId = getActiveClip().id;
          state.pickedTitleIdx[clipId][state.activePlatform] = Number(btn.dataset.idx) || 0;
          render();
          break;
        }
        case "set-aspect":
          state.coverAspect = btn.dataset.aspect;
          render();
          break;
        case "set-cover-var":
          state.coverVariantIdx = Number(btn.dataset.idx) || 0;
          render();
          break;
        case "approve-draft":
          stopPlayback();
          state.draftApproved = true;
          state.step = 3;
          render();
          break;
        case "set-slot":
          state.preferredSlot = btn.dataset.slot;
          render();
          break;
        case "toggle-conflict":
          state.simulateConflict = !state.simulateConflict;
          render();
          break;
        case "toggle-risk":
          state.simulateRisk = !state.simulateRisk;
          render();
          break;
        case "run-publish":
          runPublishSimulation();
          break;
        case "resolve-manual": {
          const p = btn.dataset.platform;
          state.publishStates[p] = "scheduled";
          render();
          break;
        }
        case "set-horizon":
          state.horizon = btn.dataset.horizon;
          render();
          break;
        case "accept-proposal":
          state.proposalDecision = "accepted";
          state.stdVersion = "v1.1";
          render();
          break;
        case "reject-proposal":
          state.proposalDecision = "rejected";
          state.stdVersion = "v1.0";
          render();
          break;
        case "reset-demo":
          stopPlayback();
          state = createInitialState();
          render();
          break;
        default:
          break;
      }
    };

    rootEl.addEventListener("click", rootEl._wbHandler);
    render();
  }

  window.AutoClipWorkbench = { mount, unmount: clearTimers };
})();
