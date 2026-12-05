(function () {
  "use strict";

  const root = document.documentElement;
  const reducedMotion =
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const CONTENT = window.SITE_CONTENT || {
    profile: {},
    principles: [],
    articles: [],
    apps: [],
    about: {},
  };

  const clamp = (v, min = 0, max = 1) => (v < min ? min : v > max ? max : v);
  const lerp = (a, b, t) => a + (b - a) * t;
  const easeOutCubic = (t) => 1 - Math.pow(1 - clamp(t), 3);
  const easeInOutQuad = (t) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2);
  const smoothstep = (e0, e1, x) => {
    const t = clamp((x - e0) / (e1 - e0));
    return t * t * (3 - 2 * t);
  };
  const DEG = Math.PI / 180;

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  // =========================================================================
  // 1. BESPOKE SVG ILLUSTRATIONS (Principles, Icons & Featured Work Covers)
  // =========================================================================
  const PRINCIPLE_VIZ = {
    target: `
      <svg viewBox="0 0 48 36" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <circle class="viz-ring-outer" cx="24" cy="18" r="14" stroke="rgba(17,17,17,0.22)" stroke-width="1.3" stroke-dasharray="4 4"/>
        <circle class="viz-ring-inner" cx="24" cy="18" r="8.5" stroke="rgba(17,17,17,0.42)" stroke-width="1.3"/>
        <line x1="24" y1="2" x2="24" y2="7" stroke="rgba(17,17,17,0.28)" stroke-width="1.2" stroke-linecap="round"/>
        <line x1="24" y1="29" x2="24" y2="34" stroke="rgba(17,17,17,0.28)" stroke-width="1.2" stroke-linecap="round"/>
        <line x1="8" y1="18" x2="13" y2="18" stroke="rgba(17,17,17,0.28)" stroke-width="1.2" stroke-linecap="round"/>
        <line x1="35" y1="18" x2="40" y2="18" stroke="rgba(17,17,17,0.28)" stroke-width="1.2" stroke-linecap="round"/>
        <circle class="viz-core" cx="24" cy="18" r="3" fill="#2f63ff"/>
      </svg>
    `,
    bars: `
      <svg viewBox="0 0 48 36" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <line x1="6" y1="31" x2="42" y2="31" stroke="rgba(17,17,17,0.22)" stroke-width="1.2" stroke-linecap="round"/>
        <rect class="viz-bar viz-bar-1" x="10" y="19" width="6" height="12" rx="1.5" fill="rgba(17,17,17,0.25)"/>
        <rect class="viz-bar viz-bar-2" x="21" y="13" width="6" height="18" rx="1.5" fill="rgba(17,17,17,0.48)"/>
        <rect class="viz-bar viz-bar-3" x="32" y="7" width="6" height="24" rx="1.5" fill="#111111"/>
        <path class="viz-check" d="M10 13L18 9L25 11L35 3" stroke="#2f63ff" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>
    `,
    wave: `
      <svg viewBox="0 0 48 36" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <path class="viz-wave-noisy" d="M4 18 C8 6, 12 30, 17 14 C21 3, 26 32, 31 16 C35 8, 39 26, 44 18" stroke="rgba(17,17,17,0.38)" stroke-width="1.4" stroke-linecap="round"/>
        <line class="viz-wave-steady" x1="4" y1="18" x2="44" y2="18" stroke="#2f63ff" stroke-width="2" stroke-linecap="round"/>
        <circle class="viz-steady-dot" cx="44" cy="18" r="3" fill="#2f63ff"/>
      </svg>
    `,
  };

  const ICON_SVGS = {
    doc:
      '<svg viewBox="0 0 38 38" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"><path d="M10 4.5H22.5L29 11V33.5H10Z"/><path d="M22.5 4.5V11H29"/><line x1="14" y1="17" x2="25" y2="17"/><line x1="14" y1="22" x2="25" y2="22"/><line x1="14" y1="27" x2="21" y2="27"/></svg>',
    tree:
      '<svg viewBox="0 0 38 38" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="15.5" width="10" height="7" rx="2"/><rect x="24" y="5.5" width="10" height="7" rx="2"/><rect x="24" y="15.5" width="10" height="7" rx="2"/><rect x="24" y="25.5" width="10" height="7" rx="2"/><path d="M14 19H18.5M18.5 9V29M18.5 9H24M18.5 19H24M18.5 29H24"/></svg>',
    pen:
      '<svg viewBox="0 0 38 38" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"><path d="M25.5 5.5L32.5 12.5L15 30L6.5 31.5L8 23Z"/><line x1="21.5" y1="9.5" x2="28.5" y2="16.5"/><line x1="17" y1="33" x2="32" y2="33"/></svg>',
    db:
      '<svg viewBox="0 0 38 38" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"><ellipse cx="19" cy="9" rx="11" ry="4"/><path d="M8 9V29C8 31.2 12.9 33 19 33S30 31.2 30 29V9"/><path d="M8 19C8 21.2 12.9 23 19 23S30 21.2 30 19"/></svg>',
    film:
      '<svg viewBox="0 0 38 38" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"><rect x="4.5" y="7.5" width="29" height="23" rx="3.2"/><line x1="11" y1="7.5" x2="11" y2="30.5"/><line x1="27" y1="7.5" x2="27" y2="30.5"/><line x1="4.5" y1="14.5" x2="11" y2="14.5"/><line x1="4.5" y1="23.5" x2="11" y2="23.5"/><line x1="27" y1="14.5" x2="33.5" y2="14.5"/><line x1="27" y1="23.5" x2="33.5" y2="23.5"/><polygon points="17,15 23,19 17,23" fill="currentColor" stroke="none"/></svg>',
    phone:
      '<svg viewBox="0 0 38 38" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"><rect x="10" y="4" width="18" height="30" rx="3.5"/><line x1="16" y1="8.5" x2="22" y2="8.5"/><circle cx="19" cy="29.5" r="1.2" fill="currentColor" stroke="none"/><rect x="13.5" y="13" width="11" height="11" rx="2"/></svg>',
    spark:
      '<svg viewBox="0 0 38 38" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"><path d="M19 5L22 15.5L32.5 18.5L22 21.5L19 32L16 21.5L5.5 18.5L16 15.5L19 5Z"/><circle cx="29.5" cy="8.5" r="1.8"/><circle cx="8.5" cy="29.5" r="1.4"/></svg>',
    window:
      '<svg viewBox="0 0 38 38" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"><rect x="4.5" y="7" width="29" height="24" rx="3"/><line x1="4.5" y1="13.5" x2="33.5" y2="13.5"/><circle cx="8.8" cy="10.2" r="0.9" fill="currentColor" stroke="none"/><circle cx="12.2" cy="10.2" r="0.9" fill="currentColor" stroke="none"/><path d="M11 20.5L14.5 23L11 25.5"/><line x1="17.5" y1="25.5" x2="25.5" y2="25.5"/></svg>',
    wave:
      '<svg viewBox="0 0 38 38" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"><line x1="6" y1="19" x2="6" y2="19"/><line x1="11" y1="13" x2="11" y2="25"/><line x1="16" y1="7.5" x2="16" y2="30.5"/><line x1="21.5" y1="11" x2="21.5" y2="27"/><line x1="27" y1="14.5" x2="27" y2="23.5"/><line x1="32" y1="17" x2="32" y2="21"/></svg>',
    compass:
      '<svg viewBox="0 0 38 38" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"><circle cx="19" cy="19" r="13.5"/><polygon points="24.2,13.8 21.2,21.2 13.8,24.2 16.8,16.8"/><circle cx="19" cy="19" r="1.2" fill="currentColor" stroke="none"/></svg>',
  };

  function makeAutoClipCoverSvg(wide = false, sfx = "") {
    if (wide) {
      return `
        <svg viewBox="0 0 1120 460" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="自动化剪辑流水线概念视觉图">
          <defs>
            <radialGradient id="acHeroGlow1${sfx}" cx="76%" cy="28%" r="65%">
              <stop offset="0%" stop-color="#2f63ff" stop-opacity="0.72"/>
              <stop offset="48%" stop-color="#173078" stop-opacity="0.34"/>
              <stop offset="100%" stop-color="#0b101d" stop-opacity="0"/>
            </radialGradient>
            <radialGradient id="acHeroGlow2${sfx}" cx="22%" cy="82%" r="52%">
              <stop offset="0%" stop-color="#e9b949" stop-opacity="0.22"/>
              <stop offset="100%" stop-color="#0b101d" stop-opacity="0"/>
            </radialGradient>
            <linearGradient id="acGoldLine${sfx}" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stop-color="#e9b949" stop-opacity="0"/>
              <stop offset="50%" stop-color="#e9b949" stop-opacity="0.95"/>
              <stop offset="100%" stop-color="#e9b949" stop-opacity="0"/>
            </linearGradient>
          </defs>
          <rect width="1120" height="460" fill="#0b101d"/>
          <rect width="1120" height="460" fill="url(#acHeroGlow1${sfx})"/>
          <rect width="1120" height="460" fill="url(#acHeroGlow2${sfx})"/>
          <g stroke="#ffffff" stroke-opacity="0.055" stroke-width="1">
            <line x1="0" y1="92" x2="1120" y2="92"/><line x1="0" y1="184" x2="1120" y2="184"/>
            <line x1="0" y1="276" x2="1120" y2="276"/><line x1="0" y1="368" x2="1120" y2="368"/>
            <line x1="160" y1="0" x2="160" y2="460"/><line x1="320" y1="0" x2="320" y2="460"/>
            <line x1="480" y1="0" x2="480" y2="460"/><line x1="640" y1="0" x2="640" y2="460"/>
            <line x1="800" y1="0" x2="800" y2="460"/><line x1="960" y1="0" x2="960" y2="460"/>
          </g>

          <!-- Left: Input Long Video Waveform + State Pool -->
          <g transform="translate(58 70)">
            <rect x="0" y="0" width="292" height="148" rx="12" fill="rgba(255,255,255,0.045)" stroke="rgba(255,255,255,0.14)"/>
            <text x="18" y="28" fill="#a9bcff" font-family="JetBrains Mono, monospace" font-size="11" letter-spacing="1.4">01 / RAW STREAM + TRANSCRIPT</text>
            <rect x="18" y="46" width="256" height="44" rx="7" fill="rgba(47,99,255,0.14)" stroke="rgba(169,188,255,0.22)"/>
            <path d="M32 68 L44 57 L56 76 L68 53 L80 79 L92 61 L104 72 L116 54 L128 80 L140 60 L152 75 L164 56 L176 74 L188 64 L200 77 L212 58 L224 72 L236 62 L248 70 L260 66" fill="none" stroke="#6f95ff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
            <rect x="96" y="46" width="84" height="44" rx="5" fill="rgba(233,185,73,0.18)" stroke="#e9b949" stroke-width="1.2"/>
            <text x="138" y="106" text-anchor="middle" fill="#e9b949" font-family="JetBrains Mono, monospace" font-size="10">CLIP-01 · 74s HOOK</text>
            <rect x="18" y="116" width="76" height="18" rx="9" fill="rgba(47,99,255,0.28)"/>
            <text x="56" y="128" text-anchor="middle" fill="#dce5ff" font-family="Noto Sans SC, sans-serif" font-size="10">本地转写</text>
            <rect x="102" y="116" width="82" height="18" rx="9" fill="rgba(233,185,73,0.22)"/>
            <text x="143" y="128" text-anchor="middle" fill="#f5d37d" font-family="Noto Sans SC, sans-serif" font-size="10">AI 选片候选</text>
            <rect x="192" y="116" width="82" height="18" rx="9" fill="rgba(255,255,255,0.08)"/>
            <text x="233" y="128" text-anchor="middle" fill="rgba(255,255,255,0.72)" font-family="Noto Sans SC, sans-serif" font-size="10">人工标待剪</text>
          </g>

          <!-- Left bottom: 3-Pool State Machine -->
          <g transform="translate(58 242)">
            <rect x="0" y="0" width="292" height="148" rx="12" fill="rgba(255,255,255,0.035)" stroke="rgba(255,255,255,0.12)"/>
            <text x="18" y="28" fill="rgba(255,255,255,0.62)" font-family="JetBrains Mono, monospace" font-size="11" letter-spacing="1.4">STATE MACHINE // 3 POOLS</text>
            <rect x="18" y="44" width="256" height="24" rx="6" fill="rgba(255,255,255,0.05)"/>
            <circle cx="32" cy="56" r="4" fill="#6f95ff"/>
            <text x="44" y="60" fill="#ffffff" font-family="Noto Sans SC, sans-serif" font-size="11.5">① 复盘池</text>
            <text x="260" y="60" text-anchor="end" fill="#a9bcff" font-family="JetBrains Mono, monospace" font-size="10">DONE</text>
            <rect x="18" y="76" width="256" height="24" rx="6" fill="rgba(47,99,255,0.18)" stroke="rgba(47,99,255,0.45)"/>
            <circle cx="32" cy="88" r="4" fill="#e9b949"/>
            <text x="44" y="92" fill="#ffffff" font-family="Noto Sans SC, sans-serif" font-size="11.5">② 候选切片池</text>
            <text x="260" y="92" text-anchor="end" fill="#f5d37d" font-family="JetBrains Mono, monospace" font-size="10">TO CLIP → CLIPPED</text>
            <rect x="18" y="108" width="256" height="24" rx="6" fill="rgba(255,255,255,0.05)"/>
            <circle cx="32" cy="120" r="4" fill="#47d18c"/>
            <text x="44" y="124" fill="#ffffff" font-family="Noto Sans SC, sans-serif" font-size="11.5">③ 发布池</text>
            <text x="260" y="124" text-anchor="end" fill="#7be6b0" font-family="JetBrains Mono, monospace" font-size="10">SCHEDULED 10:00</text>
          </g>

          <!-- Flow connector arrows -->
          <path d="M350 144 C394 144, 404 220, 452 220" fill="none" stroke="#2f63ff" stroke-width="2" stroke-dasharray="5 5"/>
          <path d="M350 316 C394 316, 404 240, 452 240" fill="none" stroke="rgba(169,188,255,0.5)" stroke-width="1.5"/>
          <path d="M668 230 C712 230, 720 148, 768 148" fill="none" stroke="#2f63ff" stroke-width="2"/>
          <path d="M668 230 C712 230, 720 314, 768 314" fill="none" stroke="#e9b949" stroke-width="1.8" stroke-dasharray="5 5"/>

          <!-- Center: 9:16 Vertical Packaging Frame -->
          <g transform="translate(454 38)">
            <rect x="0" y="0" width="212" height="384" rx="22" fill="#08080b" stroke="rgba(255,255,255,0.22)" stroke-width="1.5"/>
            <rect x="8" y="8" width="196" height="368" rx="16" fill="#0d0e14"/>
            <text x="106" y="34" text-anchor="middle" fill="rgba(255,255,255,0.45)" font-family="JetBrains Mono, monospace" font-size="9" letter-spacing="1.4">9:16 AUTO PACKAGING</text>
            <!-- Top Title Block -->
            <text x="106" y="72" text-anchor="middle" fill="#ffffff" font-family="Noto Sans SC, sans-serif" font-weight="900" font-size="17">为什么 90% 的 AI 功能</text>
            <text x="106" y="96" text-anchor="middle" fill="#e9b949" font-family="Noto Sans SC, sans-serif" font-weight="900" font-size="18">上线后没人用</text>
            <text x="106" y="114" text-anchor="middle" fill="rgba(255,255,255,0.55)" font-family="JetBrains Mono, monospace" font-size="7.5" letter-spacing="2">WHY AI FEATURES FAIL</text>
            <!-- Gold Hairline Top -->
            <rect x="20" y="130" width="172" height="2" fill="url(#acGoldLine${sfx})"/>
            <!-- Video Window -->
            <rect x="14" y="132" width="184" height="106" fill="#17233d"/>
            <circle cx="106" cy="176" r="24" fill="rgba(47,99,255,0.3)" stroke="#6f95ff" stroke-width="1.2"/>
            <polygon points="101,167 116,176 101,185" fill="#ffffff"/>
            <rect x="26" y="216" width="160" height="4" rx="2" fill="rgba(255,255,255,0.16)"/>
            <rect x="26" y="216" width="96" height="4" rx="2" fill="#2f63ff"/>
            <!-- Gold Hairline Bottom -->
            <rect x="20" y="238" width="172" height="2" fill="url(#acGoldLine${sfx})"/>
            <!-- Key Quote Card -->
            <line x1="56" y1="264" x2="78" y2="264" stroke="#e9b949" stroke-width="1.4"/>
            <text x="106" y="268" text-anchor="middle" fill="rgba(255,255,255,0.85)" font-family="Noto Sans SC, sans-serif" font-size="9.5">划重点</text>
            <line x1="134" y1="264" x2="156" y2="264" stroke="#e9b949" stroke-width="1.4"/>
            <text x="106" y="294" text-anchor="middle" fill="#ffffff" font-family="Noto Sans SC, sans-serif" font-weight="900" font-size="14.5">别为技术找需求</text>
            <text x="106" y="314" text-anchor="middle" fill="#e9b949" font-family="Noto Sans SC, sans-serif" font-weight="900" font-size="14.5">先锁死真实断点</text>
            <!-- Single-line Caption -->
            <rect x="24" y="338" width="164" height="22" rx="6" fill="rgba(255,255,255,0.08)"/>
            <text x="106" y="352" text-anchor="middle" fill="#ffffff" font-family="Noto Sans SC, sans-serif" font-size="9.5">真正留住人的是确定的业务闭环</text>
          </g>

          <!-- Right Top: 4-Platform Scheduled Distribution -->
          <g transform="translate(770 70)">
            <rect x="0" y="0" width="292" height="148" rx="12" fill="rgba(255,255,255,0.045)" stroke="rgba(255,255,255,0.14)"/>
            <text x="18" y="28" fill="#a9bcff" font-family="JetBrains Mono, monospace" font-size="11" letter-spacing="1.4">04 / MULTI-PLATFORM SCHEDULE</text>
            <g font-family="Noto Sans SC, sans-serif" font-size="11.5">
              <rect x="18" y="44" width="122" height="36" rx="8" fill="rgba(47,99,255,0.16)" stroke="rgba(47,99,255,0.4)"/>
              <text x="30" y="61" fill="#ffffff" font-weight="700">抖音</text>
              <text x="30" y="74" fill="#a9bcff" font-family="JetBrains Mono, monospace" font-size="9">3:4 · 10:00 定时</text>
              <rect x="152" y="44" width="122" height="36" rx="8" fill="rgba(255,255,255,0.05)" stroke="rgba(255,255,255,0.12)"/>
              <text x="164" y="61" fill="#ffffff" font-weight="700">小红书</text>
              <text x="164" y="74" fill="rgba(255,255,255,0.62)" font-family="JetBrains Mono, monospace" font-size="9">3:4 · 10:00 定时</text>
              <rect x="18" y="92" width="122" height="36" rx="8" fill="rgba(255,255,255,0.05)" stroke="rgba(255,255,255,0.12)"/>
              <text x="30" y="109" fill="#ffffff" font-weight="700">视频号</text>
              <text x="30" y="122" fill="rgba(255,255,255,0.62)" font-family="JetBrains Mono, monospace" font-size="9">3:4 · 12:00 定时</text>
              <rect x="152" y="92" width="122" height="36" rx="8" fill="rgba(255,255,255,0.05)" stroke="rgba(255,255,255,0.12)"/>
              <text x="164" y="109" fill="#ffffff" font-weight="700">B 站</text>
              <text x="164" y="122" fill="rgba(255,255,255,0.62)" font-family="JetBrains Mono, monospace" font-size="9">16:9 · 12:00 定时</text>
            </g>
          </g>

          <!-- Right Bottom: Data Monitor & Standard Iteration -->
          <g transform="translate(770 242)">
            <rect x="0" y="0" width="292" height="148" rx="12" fill="rgba(255,255,255,0.035)" stroke="rgba(255,255,255,0.12)"/>
            <text x="18" y="28" fill="#f5d37d" font-family="JetBrains Mono, monospace" font-size="11" letter-spacing="1.4">05 / ANALYTICS &amp; ITERATION</text>
            <rect x="24" y="96" width="28" height="32" rx="4" fill="rgba(169,188,255,0.28)"/>
            <rect x="64" y="78" width="28" height="50" rx="4" fill="rgba(169,188,255,0.48)"/>
            <rect x="104" y="64" width="28" height="64" rx="4" fill="#2f63ff"/>
            <rect x="144" y="48" width="28" height="80" rx="4" fill="#e9b949"/>
            <path d="M38 88 L78 72 L118 58 L158 42" fill="none" stroke="#ffffff" stroke-width="1.6" stroke-linecap="round"/>
            <text x="190" y="68" fill="#ffffff" font-family="JetBrains Mono, monospace" font-weight="700" font-size="18">+28%</text>
            <text x="190" y="86" fill="rgba(255,255,255,0.6)" font-family="Noto Sans SC, sans-serif" font-size="10.5">72h 完播趋势</text>
            <rect x="190" y="102" width="84" height="22" rx="11" fill="rgba(71,209,140,0.18)" stroke="rgba(71,209,140,0.45)"/>
            <text x="232" y="116" text-anchor="middle" fill="#7be6b0" font-family="JetBrains Mono, monospace" font-size="9.5">STD v1.0→v1.1</text>
          </g>
        </svg>
      `;
    }
    return `
      <svg viewBox="0 0 600 375" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <defs>
          <radialGradient id="acCardGlow${sfx}" cx="72%" cy="28%" r="70%">
            <stop offset="0%" stop-color="#2f63ff" stop-opacity="0.82"/>
            <stop offset="52%" stop-color="#193377" stop-opacity="0.36"/>
            <stop offset="100%" stop-color="#0b101d" stop-opacity="0"/>
          </radialGradient>
        </defs>
        <rect width="600" height="375" fill="#0b101d"/>
        <rect width="600" height="375" fill="url(#acCardGlow${sfx})"/>
        <g stroke="#ffffff" stroke-opacity="0.06" stroke-width="1">
          <line x1="0" y1="75" x2="600" y2="75"/><line x1="0" y1="150" x2="600" y2="150"/>
          <line x1="0" y1="225" x2="600" y2="225"/><line x1="0" y1="300" x2="600" y2="300"/>
          <line x1="120" y1="0" x2="120" y2="375"/><line x1="240" y1="0" x2="240" y2="375"/>
          <line x1="360" y1="0" x2="360" y2="375"/><line x1="480" y1="0" x2="480" y2="375"/>
        </g>
        <!-- Left pipeline stack -->
        <g transform="translate(42 54)">
          <rect x="0" y="0" width="236" height="46" rx="9" fill="rgba(255,255,255,0.06)" stroke="rgba(255,255,255,0.16)"/>
          <circle cx="20" cy="23" r="5" fill="#2f63ff"/>
          <text x="36" y="21" fill="#ffffff" font-family="Noto Sans SC, sans-serif" font-weight="700" font-size="12.5">01 归档转写 &amp; AI 选片</text>
          <text x="36" y="36" fill="rgba(255,255,255,0.56)" font-family="JetBrains Mono, monospace" font-size="9.5">MKV → MP4 · 5–10 CLIPS</text>

          <rect x="0" y="62" width="236" height="46" rx="9" fill="rgba(47,99,255,0.18)" stroke="rgba(47,99,255,0.55)"/>
          <circle cx="20" cy="85" r="5" fill="#e9b949"/>
          <text x="36" y="83" fill="#ffffff" font-family="Noto Sans SC, sans-serif" font-weight="700" font-size="12.5">02 自动精剪 &amp; 9:16 包装</text>
          <text x="36" y="98" fill="#a9bcff" font-family="JetBrains Mono, monospace" font-size="9.5">TITLE · QUOTE · CAPTION</text>

          <rect x="0" y="124" width="236" height="46" rx="9" fill="rgba(255,255,255,0.06)" stroke="rgba(255,255,255,0.16)"/>
          <circle cx="20" cy="147" r="5" fill="#47d18c"/>
          <text x="36" y="145" fill="#ffffff" font-family="Noto Sans SC, sans-serif" font-weight="700" font-size="12.5">03 四平台定时发布 &amp; 复盘</text>
          <text x="36" y="160" fill="rgba(255,255,255,0.56)" font-family="JetBrains Mono, monospace" font-size="9.5">DOUYIN · XHS · WECHAT · BILI</text>
        </g>
        <!-- Right 9:16 Mini Frame -->
        <g transform="translate(362 36)">
          <rect x="0" y="0" width="174" height="302" rx="18" fill="#08080b" stroke="rgba(255,255,255,0.24)" stroke-width="1.4"/>
          <text x="87" y="42" text-anchor="middle" fill="#ffffff" font-family="Noto Sans SC, sans-serif" font-weight="900" font-size="14">自动化剪辑</text>
          <text x="87" y="62" text-anchor="middle" fill="#e9b949" font-family="Noto Sans SC, sans-serif" font-weight="900" font-size="14">AI 短视频流水线</text>
          <line x1="22" y1="84" x2="152" y2="84" stroke="#e9b949" stroke-opacity="0.85" stroke-width="1.5"/>
          <rect x="14" y="86" width="146" height="86" fill="#172440"/>
          <circle cx="87" cy="129" r="19" fill="rgba(47,99,255,0.34)" stroke="#6f95ff" stroke-width="1.2"/>
          <polygon points="83,121 96,129 83,137" fill="#ffffff"/>
          <line x1="22" y1="174" x2="152" y2="174" stroke="#e9b949" stroke-opacity="0.85" stroke-width="1.5"/>
          <text x="87" y="212" text-anchor="middle" fill="#ffffff" font-family="Noto Sans SC, sans-serif" font-weight="700" font-size="12">7 环节自动串联</text>
          <text x="87" y="232" text-anchor="middle" fill="#e9b949" font-family="Noto Sans SC, sans-serif" font-weight="700" font-size="12">支持在线交互体验</text>
          <rect x="24" y="258" width="126" height="22" rx="11" fill="rgba(47,99,255,0.28)" stroke="rgba(169,188,255,0.4)"/>
          <text x="87" y="273" text-anchor="middle" fill="#ffffff" font-family="JetBrains Mono, monospace" font-size="9.5">INTERACTIVE DEMO</text>
        </g>
        <text x="42" y="336" fill="#a9bcff" fill-opacity="0.9" font-family="JetBrains Mono, monospace" font-size="12" letter-spacing="1.5">PROJECT 01 // AUTO CLIP PIPELINE</text>
      </svg>
    `;
  }

  function makeWorkCoverSvg(idx, code, app) {
    if (app && app.id === "auto-clip") {
      return makeAutoClipCoverSvg(false);
    }
    const cx = idx === 0 ? "72%" : "28%";
    const cy = idx === 0 ? "32%" : "64%";
    const nodeX = idx === 0 ? 410 : 190;
    const nodeY = idx === 0 ? 140 : 210;
    return `
      <svg viewBox="0 0 600 375" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <defs>
          <radialGradient id="wg${idx}" cx="${cx}" cy="${cy}" r="68%">
            <stop offset="0%" stop-color="#2f63ff" stop-opacity="0.78"/>
            <stop offset="52%" stop-color="#193377" stop-opacity="0.34"/>
            <stop offset="100%" stop-color="#0f1726" stop-opacity="0"/>
          </radialGradient>
        </defs>
        <rect width="600" height="375" fill="#0f1726"/>
        <rect width="600" height="375" fill="url(#wg${idx})"/>
        <g stroke="#ffffff" stroke-opacity="0.065" stroke-width="1">
          <line x1="0" y1="75" x2="600" y2="75"/><line x1="0" y1="150" x2="600" y2="150"/>
          <line x1="0" y1="225" x2="600" y2="225"/><line x1="0" y1="300" x2="600" y2="300"/>
          <line x1="120" y1="0" x2="120" y2="375"/><line x1="240" y1="0" x2="240" y2="375"/>
          <line x1="360" y1="0" x2="360" y2="375"/><line x1="480" y1="0" x2="480" y2="375"/>
        </g>
        <circle cx="${nodeX}" cy="${nodeY}" r="118" fill="none" stroke="#a9bcff" stroke-opacity="0.18" stroke-dasharray="4 6"/>
        <circle cx="${nodeX}" cy="${nodeY}" r="56" fill="none" stroke="#ffffff" stroke-opacity="0.28"/>
        <rect x="64" y="68" width="230" height="142" rx="10" fill="rgba(255,255,255,0.06)" stroke="rgba(255,255,255,0.18)"/>
        <rect x="84" y="92" width="72" height="7" rx="3.5" fill="#2f63ff"/>
        <rect x="84" y="114" width="174" height="6" rx="3" fill="rgba(255,255,255,0.72)"/>
        <rect x="84" y="132" width="136" height="5" rx="2.5" fill="rgba(255,255,255,0.36)"/>
        <rect x="84" y="150" width="108" height="5" rx="2.5" fill="rgba(255,255,255,0.22)"/>
        <circle cx="${nodeX}" cy="${nodeY}" r="6" fill="#ffffff"/>
        <circle cx="${nodeX}" cy="${nodeY}" r="14" fill="#2f63ff" fill-opacity="0.4"/>
        <text x="40" y="340" fill="#a9bcff" fill-opacity="0.82" font-family="JetBrains Mono, monospace" font-size="13" letter-spacing="1.6">${escapeHtml(code)} // PREVIEW SLOT</text>
      </svg>
    `;
  }

  // =========================================================================
  // 2. HYDRATE CONTENT FOR HOME TEASERS & ALL 4 VIEWS
  // =========================================================================
  let activeArticleCategory = "ALL";
  let activeArticlePage = 1;
  const ARTICLES_PER_PAGE = 6;

  function renderPrinciples() {
    const grid = document.getElementById("principles-grid");
    if (!grid || !Array.isArray(CONTENT.principles)) return;
    grid.innerHTML = "";

    CONTENT.principles.forEach((p, idx) => {
      const card = document.createElement("article");
      card.className = "principle-card";
      card.tabIndex = 0;
      card.dataset.idx = String(idx);
      card.innerHTML = `
        <div class="p-head">
          <span class="p-num">${escapeHtml(p.index || String(idx + 1).padStart(2, "0"))}</span>
          <span class="p-viz">${PRINCIPLE_VIZ[p.anim] || PRINCIPLE_VIZ.target}</span>
        </div>
        <span class="p-tag">${escapeHtml(p.tag || "")}</span>
        <h3 class="p-text">${escapeHtml(p.text || "")}</h3>
        <p class="p-note">${escapeHtml(p.note || "")}</p>
        <div class="p-meter" aria-hidden="true">
          <div class="p-meter-track"><div class="p-meter-fill"></div></div>
        </div>
      `;

      card.addEventListener("pointermove", (e) => {
        if (reducedMotion || e.pointerType === "touch") return;
        const rect = card.getBoundingClientRect();
        const px = clamp((e.clientX - rect.left) / rect.width);
        const py = clamp((e.clientY - rect.top) / rect.height);
        card.style.setProperty("--mx", `${(px * 100).toFixed(1)}%`);
        card.style.setProperty("--my", `${(py * 100).toFixed(1)}%`);
        card.style.setProperty("--rx", `${((0.5 - py) * 5).toFixed(2)}deg`);
        card.style.setProperty("--ry", `${((px - 0.5) * 6).toFixed(2)}deg`);
      });

      card.addEventListener("pointerenter", () => {
        grid.classList.add("has-focus");
        card.classList.add("is-hot");
      });

      card.addEventListener("pointerleave", () => {
        card.classList.remove("is-hot");
        card.style.setProperty("--rx", "0deg");
        card.style.setProperty("--ry", "0deg");
        if (!grid.querySelector(".principle-card.is-pinned")) {
          grid.classList.remove("has-focus");
        }
      });

      card.addEventListener("click", () => {
        const wasPinned = card.classList.contains("is-pinned");
        grid.querySelectorAll(".principle-card.is-pinned").forEach((el) => el.classList.remove("is-pinned"));
        if (!wasPinned) {
          card.classList.add("is-pinned");
          grid.classList.add("has-focus");
        } else {
          grid.classList.remove("has-focus");
        }
      });

      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          card.click();
        }
      });

      grid.appendChild(card);
    });
  }

  function parseArticleDateValue(dateStr) {
    const m = String(dateStr || "").match(/(\d{4})[.\-/](\d{1,2})[.\-/](\d{1,2})/);
    if (!m) return -1;
    return Number(m[1]) * 10000 + Number(m[2]) * 100 + Number(m[3]);
  }

  function getSortedArticles() {
    if (!Array.isArray(CONTENT.articles)) return [];
    return CONTENT.articles
      .map((art, origIdx) => ({ art, origIdx, ts: parseArticleDateValue(art.date) }))
      .sort((a, b) => (b.ts !== a.ts ? b.ts - a.ts : a.origIdx - b.origIdx))
      .map((entry, sortedIdx) => ({
        ...entry.art,
        index: String(sortedIdx + 1).padStart(2, "0"),
      }));
  }

  function renderHomePreviews() {
    // 2 selected work preview cards on Home
    const workGrid = document.getElementById("home-work-grid");
    if (workGrid && Array.isArray(CONTENT.apps)) {
      workGrid.innerHTML = "";
      CONTENT.apps.slice(0, 2).forEach((app, idx) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "work-card";
        const name = app.title || (Array.isArray(app.titleLines) ? app.titleLines.join(" · ") : app.code);
        const isLive = app.status === "published";
        btn.innerHTML = `
          <div class="work-cover">${
            app.cover
              ? `<img src="${escapeHtml(app.cover)}" alt="${escapeHtml(name)} 界面截图" loading="lazy" />`
              : makeWorkCoverSvg(idx, app.code || `APP 0${idx + 1}`, app)
          }</div>
          <div class="work-body">
            <div class="work-meta">
              <span>${escapeHtml(app.platform || "APP")}</span>
              <span class="${isLive ? "work-live-pill" : ""}">${escapeHtml(app.cta || "即将上线")} ↗</span>
            </div>
            <h3 class="work-name">${escapeHtml(name)}</h3>
            <p class="work-desc">${escapeHtml(app.summary || "")}</p>
          </div>
        `;
        btn.addEventListener("click", () => openApp(app));
        workGrid.appendChild(btn);
      });
    }

    // 3 selected article preview cards on Home (always newest first)
    const wrGrid = document.getElementById("home-writing-grid");
    const sortedArticles = getSortedArticles();
    if (wrGrid && sortedArticles.length) {
      wrGrid.innerHTML = "";
      sortedArticles.slice(0, 3).forEach((art, idx) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "wp-card";
        const coverHtml = art.cover
          ? `<div class="wp-cover"><img src="${escapeHtml(art.cover)}" alt="${escapeHtml(art.title || "")}" loading="lazy" /></div>`
          : "";
        btn.innerHTML = `
          ${coverHtml}
          <div class="wp-top">
            <span class="wp-date">${escapeHtml(art.category || "NOTE")} · ${escapeHtml(art.date || "待发布")}</span>
          </div>
          <h3 class="wp-title">${escapeHtml(art.title || "")}</h3>
          <p class="wp-desc">${escapeHtml(art.summary || "")}</p>
          <div class="wp-foot">
            <span>${art.status === "published" ? "阅读全文" : "内容预留位"}</span>
            <span aria-hidden="true">↗</span>
          </div>
        `;
        btn.addEventListener("click", () => openArticle(art));
        wrGrid.appendChild(btn);
      });
    }
  }

  function renderWritingFilters() {
    const wrap = document.getElementById("writing-filters");
    const sortedArticles = getSortedArticles();
    if (!wrap || !sortedArticles.length) return;
    const cats = ["ALL"];
    sortedArticles.forEach((a) => {
      if (a.category && !cats.includes(a.category)) cats.push(a.category);
    });
    wrap.innerHTML = "";
    cats.forEach((cat) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `filter-chip ${cat === activeArticleCategory ? "is-active" : ""}`;
      btn.textContent = cat === "ALL" ? "ALL · 全部" : cat;
      btn.addEventListener("click", () => {
        activeArticleCategory = cat;
        activeArticlePage = 1;
        wrap.querySelectorAll(".filter-chip").forEach((c) => c.classList.remove("is-active"));
        btn.classList.add("is-active");
        renderArticles();
      });
      wrap.appendChild(btn);
    });
  }

  function scrollToWritingTop() {
    const filters = document.getElementById("writing-filters");
    if (filters) {
      const top = filters.getBoundingClientRect().top + window.scrollY - 96;
      window.scrollTo({ top: Math.max(0, top), behavior: reducedMotion ? "auto" : "smooth" });
    } else {
      window.scrollTo({ top: 0, behavior: reducedMotion ? "auto" : "smooth" });
    }
  }

  function renderWritingPagination(totalItems, totalPages) {
    const nav = document.getElementById("writing-pagination");
    if (!nav) return;
    if (totalPages <= 1) {
      nav.hidden = true;
      nav.innerHTML = "";
      return;
    }
    nav.hidden = false;
    nav.innerHTML = "";

    const meta = document.createElement("span");
    meta.className = "page-meta";
    meta.textContent = `PAGE ${activeArticlePage} / ${totalPages} · 共 ${totalItems} 篇`;

    const controls = document.createElement("div");
    controls.className = "page-controls";

    const prevBtn = document.createElement("button");
    prevBtn.type = "button";
    prevBtn.className = "page-btn page-nav-btn";
    prevBtn.disabled = activeArticlePage <= 1;
    prevBtn.innerHTML = '<span aria-hidden="true">←</span> 上一页';
    prevBtn.addEventListener("click", () => {
      if (activeArticlePage > 1) {
        activeArticlePage -= 1;
        renderArticles();
        scrollToWritingTop();
      }
    });
    controls.appendChild(prevBtn);

    const numsWrap = document.createElement("div");
    numsWrap.className = "page-nums";
    // 页码折叠：只显示首页、尾页、当前页及其上一页和下一页；
    // 被折叠的页收进 …，点开后弹出小菜单让人选页
    const pageList = [];
    for (let p = 1; p <= totalPages; p++) {
      const show = p === 1 || p === totalPages || Math.abs(p - activeArticlePage) <= 1;
      if (show) {
        pageList.push(p);
      } else if (typeof pageList[pageList.length - 1] === "number") {
        pageList.push({ hidden: [p] });
      } else {
        pageList[pageList.length - 1].hidden.push(p);
      }
    }
    const goToPage = (p) => {
      if (p !== activeArticlePage) {
        activeArticlePage = p;
        renderArticles();
        scrollToWritingTop();
      }
    };
    for (const p of pageList) {
      if (typeof p === "object") {
        const gapWrap = document.createElement("span");
        gapWrap.className = "page-gap";
        const gap = document.createElement("button");
        gap.type = "button";
        gap.className = "page-ellipsis";
        gap.textContent = "…";
        gap.setAttribute("aria-haspopup", "true");
        gap.setAttribute("aria-expanded", "false");
        gap.setAttribute("aria-label", `选择第 ${p.hidden[0]}–${p.hidden[p.hidden.length - 1]} 页`);
        const menu = document.createElement("div");
        menu.className = "page-gap-menu";
        menu.hidden = true;
        p.hidden.forEach((hp) => {
          const item = document.createElement("button");
          item.type = "button";
          item.className = "page-btn page-num-btn";
          item.textContent = String(hp);
          item.setAttribute("aria-label", `第 ${hp} 页`);
          item.addEventListener("click", () => goToPage(hp));
          menu.appendChild(item);
        });
        const closeMenu = () => {
          menu.hidden = true;
          gap.setAttribute("aria-expanded", "false");
          document.removeEventListener("click", onDocClick);
          document.removeEventListener("keydown", onKey);
        };
        const onDocClick = (e) => {
          if (!gapWrap.contains(e.target)) closeMenu();
        };
        const onKey = (e) => {
          if (e.key === "Escape") {
            closeMenu();
            gap.focus();
          }
        };
        gap.addEventListener("click", () => {
          if (menu.hidden) {
            menu.hidden = false;
            gap.setAttribute("aria-expanded", "true");
            setTimeout(() => {
              document.addEventListener("click", onDocClick);
              document.addEventListener("keydown", onKey);
            });
          } else {
            closeMenu();
          }
        });
        gapWrap.appendChild(gap);
        gapWrap.appendChild(menu);
        numsWrap.appendChild(gapWrap);
        continue;
      }
      const pBtn = document.createElement("button");
      pBtn.type = "button";
      pBtn.className = `page-btn page-num-btn ${p === activeArticlePage ? "is-active" : ""}`;
      pBtn.textContent = String(p);
      pBtn.setAttribute("aria-label", `第 ${p} 页`);
      if (p === activeArticlePage) pBtn.setAttribute("aria-current", "page");
      pBtn.addEventListener("click", () => {
        if (p !== activeArticlePage) {
          activeArticlePage = p;
          renderArticles();
          scrollToWritingTop();
        }
      });
      numsWrap.appendChild(pBtn);
    }
    controls.appendChild(numsWrap);

    const nextBtn = document.createElement("button");
    nextBtn.type = "button";
    nextBtn.className = "page-btn page-nav-btn";
    nextBtn.disabled = activeArticlePage >= totalPages;
    nextBtn.innerHTML = '下一页 <span aria-hidden="true">→</span>';
    nextBtn.addEventListener("click", () => {
      if (activeArticlePage < totalPages) {
        activeArticlePage += 1;
        renderArticles();
        scrollToWritingTop();
      }
    });
    controls.appendChild(nextBtn);

    nav.appendChild(meta);
    nav.appendChild(controls);
  }

  function renderArticles() {
    const list = document.getElementById("articles-list");
    const sortedArticles = getSortedArticles();
    if (!list || !sortedArticles.length) return;
    list.innerHTML = "";

    const filtered =
      activeArticleCategory === "ALL"
        ? sortedArticles
        : sortedArticles.filter((a) => a.category === activeArticleCategory);

    const totalPages = Math.max(1, Math.ceil(filtered.length / ARTICLES_PER_PAGE));
    if (activeArticlePage > totalPages) activeArticlePage = totalPages;
    if (activeArticlePage < 1) activeArticlePage = 1;

    const startIdx = (activeArticlePage - 1) * ARTICLES_PER_PAGE;
    const pageItems = filtered.slice(startIdx, startIdx + ARTICLES_PER_PAGE);

    pageItems.forEach((art, idx) => {
      const li = document.createElement("li");
      li.className = "art-item";
      const isLive = art.status === "published";
      const numStr = String(startIdx + idx + 1).padStart(2, "0");

      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "art-btn";
      const coverThumb = art.cover
        ? `<span class="art-cover"><img src="${escapeHtml(art.cover)}" alt="${escapeHtml(art.title || "")}" loading="lazy" /></span>`
        : "";
      btn.innerHTML = `
        <span class="art-main">
          <span class="art-meta">
            <span>${escapeHtml(art.category || "NOTE")}</span>
            <span class="art-badge ${isLive ? "is-live" : ""}">${isLive ? "已发布" : "预留位"}</span>
            <span>${escapeHtml(art.date || "")}</span>
            ${art.readTime && isLive ? `<span>· ${escapeHtml(art.readTime)}</span>` : ""}
          </span>
          <span class="art-title">${escapeHtml(art.title)}</span>
          <span class="art-summary">${escapeHtml(art.summary)}</span>
          ${coverThumb}
        </span>
        <span class="art-arrow" aria-hidden="true">↗</span>
      `;
      btn.addEventListener("click", () => openArticle(art));
      li.appendChild(btn);
      list.appendChild(li);
    });

    renderWritingPagination(filtered.length, totalPages);
  }

  function renderApps() {
    const container = document.getElementById("apps-cards");
    if (!container || !Array.isArray(CONTENT.apps)) return;
    container.innerHTML = "";

    CONTENT.apps.forEach((app, i) => {
      const btn = document.createElement("button");
      btn.type = "button";
      const isLive = app.status === "published";
      const coverHtml = app.cover
        ? `<img src="${escapeHtml(app.cover)}" alt="" loading="lazy" />`
        : app.id === "auto-clip"
          ? makeAutoClipCoverSvg(false, "-grid")
          : makeWorkCoverSvg(100 + i, app.code, app);
      btn.className = `app-card ${isLive ? "is-live" : ""}`;
      const iconSvg = ICON_SVGS[app.icon] || ICON_SVGS.phone;
      const lines = Array.isArray(app.titleLines) ? app.titleLines : [app.code || "APP", app.title || ""];
      const badgeText = app.badge !== undefined ? app.badge : isLive ? "可交互体验" : "";
      const liveBadge = badgeText ? `<span class="app-live-badge"><i aria-hidden="true"></i>${escapeHtml(badgeText)}</span>` : "";
      btn.innerHTML = `
        <span class="app-cover" aria-hidden="true">${coverHtml}</span>
        <span class="app-card-top">
          <span class="app-icon" aria-hidden="true">${iconSvg}</span>
          ${liveBadge}
        </span>
        <span class="app-platform">${escapeHtml(app.platform || "APP")}</span>
        <span class="app-title">
          <span>${escapeHtml(lines[0] || "")}</span>
          <span>${escapeHtml(lines[1] || "")}</span>
        </span>
        <span class="app-desc">${escapeHtml(app.summary || "")}</span>
        <span class="app-cta">${escapeHtml(app.cta || "查看详情")} <span aria-hidden="true">→</span></span>
      `;
      btn.addEventListener("click", () => openApp(app));
      container.appendChild(btn);
    });
  }

  function renderAbout() {
    const aboutData = CONTENT.about;
    if (!aboutData) return;

    const locEl = document.getElementById("about-location");
    const statusEl = document.getElementById("about-status");
    if (locEl && aboutData.location) locEl.textContent = aboutData.location;
    if (statusEl && aboutData.status) statusEl.textContent = aboutData.status;

    const bioEl = document.getElementById("about-bio");
    if (bioEl && Array.isArray(aboutData.bio)) {
      bioEl.innerHTML = aboutData.bio.map((p) => `<p>${escapeHtml(p)}</p>`).join("");
    }

    const tagsEl = document.getElementById("about-tags");
    if (tagsEl && Array.isArray(aboutData.focusTags)) {
      tagsEl.innerHTML = aboutData.focusTags.map((t) => `<li>${escapeHtml(t)}</li>`).join("");
    }

    const tlEl = document.getElementById("about-timeline");
    if (tlEl && Array.isArray(aboutData.timeline)) {
      tlEl.innerHTML = aboutData.timeline
        .map(
          (item) => `
          <li>
            <span class="tl-period">${escapeHtml(item.period)}</span>
            <div>
              <p class="tl-role">${escapeHtml(item.role)}</p>
              <p class="tl-detail">${escapeHtml(item.detail)}</p>
            </div>
          </li>`
        )
        .join("");
    }
  }

  // Copy email helper for both Home "聊聊" & About contact buttons
  function fallbackCopy(text) {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand("copy");
    } catch (_) {}
    document.body.removeChild(ta);
  }

  document.addEventListener("click", (e) => {
    const copyBtn = e.target.closest("[data-copy-email]");
    if (!copyBtn) return;
    const email = (CONTENT.profile && CONTENT.profile.email) || "matinghao1@outlook.com";
    const done = () => {
      const orig = copyBtn.dataset.origLabel || copyBtn.textContent;
      copyBtn.dataset.origLabel = orig;
      copyBtn.textContent = `已复制 ${email} ✓`;
      window.setTimeout(() => {
        copyBtn.textContent = orig;
      }, 2200);
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(email).then(done).catch(() => {
        fallbackCopy(email);
        done();
      });
    } else {
      fallbackCopy(email);
      done();
    }
  });

  // =========================================================================
  // 3. MODAL / EDITORIAL ARTICLE READER & IMAGE LIGHTBOX
  // =========================================================================
  const modalBackdrop = document.getElementById("detail-modal");
  const modalScroll = document.getElementById("modal-scroll");
  const modalProgress = document.getElementById("modal-progress");
  const modalKicker = document.getElementById("modal-kicker");
  const modalTitle = document.getElementById("modal-title");
  const modalMeta = document.getElementById("modal-meta");
  const modalBody = document.getElementById("modal-body");
  const modalFoot = document.getElementById("modal-foot");
  const modalClose = document.getElementById("modal-close");

  const lightbox = document.getElementById("img-lightbox");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxCap = document.getElementById("lightbox-cap");
  const lightboxClose = document.getElementById("lightbox-close");

  let lastFocused = null;

  function formatInlineMarkdown(text) {
    let html = escapeHtml(text);
    html = html.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
    html = html.replace(/`([^`]+)`/g, '<code class="inline-tag">$1</code>');
    return html;
  }

  function renderArticleBlocks(blocks) {
    return blocks
      .map((blk) => {
        if (typeof blk === "string") return `<p>${formatInlineMarkdown(blk)}</p>`;
        switch (blk.type) {
          case "h2":
            return `<h4 class="art-h2">${formatInlineMarkdown(blk.text)}</h4>`;
          case "h3":
            return `<h5 class="art-h3">${formatInlineMarkdown(blk.text)}</h5>`;
          case "ul":
            return `<ul class="art-ul">${(blk.items || [])
              .map((it) => `<li>${formatInlineMarkdown(it)}</li>`)
              .join("")}</ul>`;
          case "ol":
            return `<ol class="art-ol">${(blk.items || [])
              .map((it) => `<li>${formatInlineMarkdown(it)}</li>`)
              .join("")}</ol>`;
          case "img":
            return `
              <figure class="art-figure">
                <button type="button" class="art-figure-btn" data-zoom-src="${escapeHtml(blk.src)}" data-zoom-cap="${escapeHtml(blk.caption || blk.alt || "")}" aria-label="点击放大查看配图">
                  <img src="${escapeHtml(blk.src)}" alt="${escapeHtml(blk.alt || blk.caption || "")}" loading="lazy" />
                </button>
                ${blk.caption ? `<figcaption>${escapeHtml(blk.caption)}</figcaption>` : ""}
              </figure>
            `;
          case "callout":
            return `
              <div class="art-callout">
                ${blk.title ? `<p class="art-callout-title">${formatInlineMarkdown(blk.title)}</p>` : ""}
                <ol class="art-ol">${(blk.items || [])
                  .map((it) => `<li>${formatInlineMarkdown(it)}</li>`)
                  .join("")}</ol>
              </div>
            `;
          case "note":
            return `<p class="art-ref-note">${formatInlineMarkdown(blk.text || "")}</p>`;
          case "p":
          default:
            return `<p>${formatInlineMarkdown(blk.text || "")}</p>`;
        }
      })
      .join("");
  }

  function openLightbox(src, caption) {
    if (!lightbox || !lightboxImg) return;
    lightboxImg.src = src;
    lightboxImg.alt = caption || "";
    if (lightboxCap) lightboxCap.textContent = caption || "";
    lightbox.classList.add("is-open");
    lightbox.setAttribute("aria-hidden", "false");
    if (lightboxClose) lightboxClose.focus();
  }

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.classList.remove("is-open");
    lightbox.setAttribute("aria-hidden", "true");
    if (modalBackdrop.classList.contains("is-open")) modalClose.focus();
  }

  if (lightboxClose) lightboxClose.addEventListener("click", closeLightbox);
  if (lightbox) {
    lightbox.addEventListener("click", (e) => {
      if (e.target === lightbox) closeLightbox();
    });
  }

  if (modalScroll && modalProgress) {
    modalScroll.addEventListener(
      "scroll",
      () => {
        const max = modalScroll.scrollHeight - modalScroll.clientHeight;
        const pct = max > 0 ? clamp(modalScroll.scrollTop / max) * 100 : 0;
        modalProgress.style.width = `${pct.toFixed(1)}%`;
      },
      { passive: true }
    );
  }

  function showModal({ kicker, title, meta, bodyHtml, footHtml, isArticle = false }) {
    lastFocused = document.activeElement;
    modalBackdrop.classList.toggle("is-article", Boolean(isArticle));
    modalKicker.textContent = kicker;
    modalTitle.textContent = title;
    modalMeta.textContent = meta;
    modalBody.innerHTML = bodyHtml;
    modalFoot.innerHTML = footHtml;
    if (modalScroll) modalScroll.scrollTop = 0;
    if (modalProgress) modalProgress.style.width = "0%";
    modalBackdrop.classList.add("is-open");
    modalBackdrop.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    modalClose.focus();
  }

  function hideModal() {
    if (lightbox && lightbox.classList.contains("is-open")) closeLightbox();
    modalBackdrop.classList.remove("is-open", "is-article");
    modalBackdrop.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    // Restore view hash if currently on #article/<id>
    if (window.location.hash && window.location.hash.startsWith("#article/")) {
      if (window.history && window.history.replaceState) {
        window.history.replaceState({ view: currentView }, "", `#${currentView}`);
      }
    }
    if (lastFocused && typeof lastFocused.focus === "function") lastFocused.focus();
  }

  const readProgressEl = document.getElementById("read-progress");
  const articleBackBtn = document.getElementById("article-back-btn");
  const articleShareBtn = document.getElementById("article-share-btn");
  const articleSerialEl = document.getElementById("article-page-serial");
  const articleMetaEl = document.getElementById("article-page-meta");
  const articleTitleEl = document.getElementById("article-page-title");
  const articleSummaryEl = document.getElementById("article-page-summary");
  const articleBodyEl = document.getElementById("article-page-body");
  const articleDateFootEl = document.getElementById("article-page-datefoot");

  let activeArticle = null;
  let articleReturnView = "writing";

  const projectBackBtn = document.getElementById("project-back-btn");
  const projectShareBtn = document.getElementById("project-share-btn");
  const projectSerialEl = document.getElementById("project-page-serial");
  const projectMetaEl = document.getElementById("project-page-meta");
  const projectTitleEl = document.getElementById("project-page-title");
  const projectSummaryEl = document.getElementById("project-page-summary");
  const projectTagsEl = document.getElementById("project-page-tags");
  const projectActionsEl = document.getElementById("project-header-actions");
  const projectHeroEl = document.getElementById("project-hero-visual");
  const projectMetricsEl = document.getElementById("project-metrics-strip");
  const projectWbSection = document.getElementById("project-workbench-section");
  const projectWbRoot = document.getElementById("project-workbench-root");
  const projectBodyEl = document.getElementById("project-editorial-body");
  const projectFootEl = document.getElementById("project-page-foot");

  let activeProject = null;
  let projectReturnView = "projects";

  function updateReadProgress() {
    if (!readProgressEl) return;
    if (currentView !== "article" && currentView !== "project") {
      readProgressEl.classList.remove("is-visible");
      readProgressEl.style.width = "0%";
      return;
    }
    readProgressEl.classList.add("is-visible");
    const doc = document.documentElement;
    const max = Math.max(1, doc.scrollHeight - doc.clientHeight);
    const pct = clamp((window.scrollY || 0) / max) * 100;
    readProgressEl.style.width = `${pct.toFixed(1)}%`;
  }

  window.addEventListener("scroll", updateReadProgress, { passive: true });

  function renderArticlePage(art) {
    if (!art) return;
    activeArticle = art;
    const isLive = art.status === "published";
    const numStr = art.index || "01";
    if (articleSerialEl) articleSerialEl.textContent = `WRITING · ${numStr}`;
    if (articleMetaEl) {
      articleMetaEl.innerHTML = `
        <span class="article-cat-pill">${escapeHtml(art.category || "ARTICLE")}</span>
        <span>${escapeHtml(art.date || "待发布")}</span>
        ${art.readTime ? `<span>· ${escapeHtml(art.readTime)}</span>` : ""}
        ${isLive ? `<span>· 点击配图可放大查看</span>` : ""}
      `;
    }
    if (articleTitleEl) articleTitleEl.textContent = art.title || "";
    if (articleSummaryEl) {
      articleSummaryEl.textContent = art.summary || "";
      articleSummaryEl.style.display = art.summary ? "" : "none";
    }
    if (articleBodyEl) {
      const hasRichBlocks = Array.isArray(art.blocks) && art.blocks.length > 0;
      if (hasRichBlocks) {
        articleBodyEl.innerHTML = renderArticleBlocks(art.blocks);
      } else {
        const paras = (Array.isArray(art.content) && art.content.length ? art.content : [art.summary || "文章内容筹备中，敬请期待。"])
          .map((p) => `<p>${formatInlineMarkdown(p)}</p>`)
          .join("");
        articleBodyEl.innerHTML = `<div class="article-coming-box">${paras}</div>`;
      }
    }
    if (articleDateFootEl) {
      articleDateFootEl.textContent = isLive
        ? `发布于 ${art.date || ""} · AI 不该停在概念里，而要真正落在业务中。`
        : "该文章位正在整理与撰写中，敬请期待。";
    }
    if (articleBackBtn) {
      articleBackBtn.innerHTML =
        articleReturnView === "home"
          ? '<span aria-hidden="true">←</span> 返回首页'
          : '<span aria-hidden="true">←</span> 返回文章列表';
    }
  }

  if (articleBackBtn) {
    articleBackBtn.addEventListener("click", () => {
      switchView(articleReturnView === "home" ? "home" : "writing", true);
    });
  }

  if (articleShareBtn) {
    articleShareBtn.addEventListener("click", () => {
      const url = window.location.href;
      const done = () => {
        articleShareBtn.textContent = "已复制链接 ✓";
        window.setTimeout(() => {
          articleShareBtn.textContent = "复制文章链接";
        }, 2000);
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(url).then(done).catch(() => {
          fallbackCopy(url);
          done();
        });
      } else {
        fallbackCopy(url);
        done();
      }
    });
  }

  function openArticle(art, syncHash = true) {
    if (!art) return;
    if (art.url && art.status === "published") {
      window.open(art.url, "_blank", "noopener,noreferrer");
      return;
    }
    if (currentView !== "article") {
      articleReturnView = currentView === "home" ? "home" : "writing";
    }
    renderArticlePage(art);
    switchView("article", false);

    const slug = art.id || `slot-${art.index || "01"}`;
    document.title = `${art.title} · 马廷昊-持续进化的AIPM`;
    if (syncHash && window.location.hash !== `#article/${slug}`) {
      if (window.history && window.history.pushState) {
        window.history.pushState({ view: "article", article: slug }, "", `#article/${slug}`);
      } else {
        window.location.hash = `#article/${slug}`;
      }
    }
    updateReadProgress();
  }

  // Click delegation for zoomable article figures (both article page & modal)
  document.addEventListener("click", (e) => {
    const zoomBtn = e.target.closest("[data-zoom-src]");
    if (!zoomBtn) return;
    openLightbox(zoomBtn.dataset.zoomSrc, zoomBtn.dataset.zoomCap);
  });

  function renderProjectPage(app) {
    if (!app) return;
    activeProject = app;
    const detail = app.detail || {};
    const numStr = app.index || "01";
    const displayTitle = app.title || (Array.isArray(app.titleLines) ? app.titleLines.join(" · ") : app.code);

    if (projectSerialEl) projectSerialEl.textContent = `PROJECT · ${numStr}`;
    if (projectMetaEl) {
      projectMetaEl.innerHTML = `
        <span class="article-cat-pill">${escapeHtml(app.category || app.platform || "PROJECT")}</span>
        ${app.year ? `<span>${escapeHtml(app.year)}</span>` : ""}
        ${app.hasInteractiveDemo ? `<span>· 纯前端可交互体验</span>` : ""}
      `;
    }
    if (projectTitleEl) projectTitleEl.textContent = displayTitle;
    if (projectSummaryEl) {
      projectSummaryEl.textContent = detail.subtitle || app.summary || "";
    }
    if (projectTagsEl) {
      const tags = Array.isArray(app.tags) ? app.tags : [];
      projectTagsEl.innerHTML = tags.map((t) => `<li>${escapeHtml(t)}</li>`).join("");
    }
    if (projectActionsEl) {
      const demoBtn = app.hasInteractiveDemo
        ? `<button type="button" class="btn btn-fill" id="project-jump-demo">进入交互功能展示台 ↓</button>`
        : "";
      const extBtn = app.url
        ? `<a href="${escapeHtml(app.url)}" target="_blank" rel="noopener noreferrer" class="btn btn-out">${escapeHtml(app.urlLabel || "访问外部链接")} ↗</a>`
        : `<a href="mailto:matinghao1@outlook.com" class="btn btn-out">交流方案 ↗</a>`;
      projectActionsEl.innerHTML = `${demoBtn}${extBtn}`;
      const jumpBtn = document.getElementById("project-jump-demo");
      if (jumpBtn && projectWbSection) {
        jumpBtn.addEventListener("click", () => {
          const top = projectWbSection.getBoundingClientRect().top + window.scrollY - 88;
          window.scrollTo({ top: Math.max(0, top), behavior: reducedMotion ? "auto" : "smooth" });
        });
      }
    }
    if (projectHeroEl) {
      projectHeroEl.innerHTML = app.cover
        ? `<img src="${escapeHtml(app.cover)}" alt="${escapeHtml(displayTitle)} 界面截图" />`
        : app.id === "auto-clip"
          ? makeAutoClipCoverSvg(true)
          : makeWorkCoverSvg(0, app.code, app);
    }
    if (projectMetricsEl) {
      const metrics = Array.isArray(detail.metrics) ? detail.metrics : [];
      projectMetricsEl.innerHTML = metrics
        .map(
          (m) => `
          <div class="pm-item">
            <span class="pm-value">${escapeHtml(m.value)}</span>
            <span class="pm-label">${escapeHtml(m.label)}</span>
          </div>`
        )
        .join("");
      projectMetricsEl.hidden = metrics.length === 0;
    }
    if (projectWbSection && projectWbRoot) {
      if (app.hasInteractiveDemo && window.AutoClipWorkbench && typeof window.AutoClipWorkbench.mount === "function") {
        projectWbSection.hidden = false;
        window.AutoClipWorkbench.mount(projectWbRoot);
      } else {
        projectWbSection.hidden = true;
        projectWbRoot.innerHTML = "";
      }
    }
    if (projectBodyEl) {
      const sec = detail.sections || {};
      const secText = (key, field, fallback) => escapeHtml((sec[key] && sec[key][field]) || fallback);
      const leadHtml = Array.isArray(detail.leadParagraphs) && detail.leadParagraphs.length
        ? `<section class="project-ed-block project-lead-prose">
             <p class="ed-kicker">${secText("lead", "kicker", "01 / OVERVIEW · 项目定位")}</p>
             <h2 class="project-section-title">${secText("lead", "title", "为什么做这套自动化剪辑流水线")}</h2>
             <div class="project-lead-copy">${detail.leadParagraphs.map((p) => `<p>${formatInlineMarkdown(p)}</p>`).join("")}</div>
           </section>`
        : "";

      const featuresHtml = Array.isArray(detail.features) && detail.features.length
        ? `<section class="project-ed-block">
             <p class="ed-kicker">${secText("features", "kicker", "02 / CAPABILITIES · 核心功能模块")}</p>
             <h2 class="project-section-title">${secText("features", "title", "从原始录屏到数据复盘的完整闭环")}</h2>
             <div class="project-features-grid">
               ${detail.features
                 .map(
                   (f) => `
                   <article class="pf-card">
                     <span class="pf-step">${escapeHtml(f.step)}</span>
                     <h3 class="pf-name">${escapeHtml(f.name)}</h3>
                     <p class="pf-desc">${escapeHtml(f.desc)}</p>
                   </article>`
                 )
                 .join("")}
             </div>
           </section>`
        : "";

      const boundariesHtml = Array.isArray(detail.boundaries) && detail.boundaries.length
        ? `<section class="project-ed-block">
             <p class="ed-kicker">${secText("boundaries", "kicker", "03 / DESIGN PRINCIPLES · 人机协作与风控设计")}</p>
             <h2 class="project-section-title">${secText("boundaries", "title", "把确定性交给系统，把判断权留给人")}</h2>
             <div class="project-boundaries-grid">
               ${detail.boundaries
                 .map(
                   (b) => `
                   <article class="pb-card">
                     <span class="pb-tag">${escapeHtml(b.tag)}</span>
                     <h3 class="pb-title">${escapeHtml(b.title)}</h3>
                     <p class="pb-text">${escapeHtml(b.text)}</p>
                   </article>`
                 )
                 .join("")}
             </div>
           </section>`
        : "";

      projectBodyEl.innerHTML = `${leadHtml}${featuresHtml}${boundariesHtml}`;
    }
    if (projectFootEl) {
      projectFootEl.textContent = `${app.year || "2026"} · AI 不该停在概念里，而要真正落在业务中。`;
    }
    if (projectBackBtn) {
      projectBackBtn.innerHTML =
        projectReturnView === "home"
          ? '<span aria-hidden="true">←</span> 返回首页'
          : '<span aria-hidden="true">←</span> 返回全部项目';
    }
  }

  if (projectBackBtn) {
    projectBackBtn.addEventListener("click", () => {
      switchView(projectReturnView === "home" ? "home" : "projects", true);
    });
  }

  if (projectShareBtn) {
    projectShareBtn.addEventListener("click", () => {
      const url = window.location.href;
      const done = () => {
        projectShareBtn.textContent = "已复制链接 ✓";
        window.setTimeout(() => {
          projectShareBtn.textContent = "复制项目链接";
        }, 2000);
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(url).then(done).catch(() => {
          fallbackCopy(url);
          done();
        });
      } else {
        fallbackCopy(url);
        done();
      }
    });
  }

  function openApp(app, syncHash = true) {
    if (!app) return;
    if (app.hasDetailPage || app.detail) {
      if (currentView !== "project") {
        projectReturnView = currentView === "home" ? "home" : "projects";
      }
      renderProjectPage(app);
      switchView("project", false);

      const slug = app.id || `project-${app.index || "01"}`;
      const displayTitle = app.title || (Array.isArray(app.titleLines) ? app.titleLines.join(" · ") : app.code);
      document.title = `${displayTitle} · 马廷昊-持续进化的AIPM`;
      if (syncHash && window.location.hash !== `#project/${slug}`) {
        if (window.history && window.history.pushState) {
          window.history.pushState({ view: "project", project: slug }, "", `#project/${slug}`);
        } else {
          window.location.hash = `#project/${slug}`;
        }
      }
      updateReadProgress();
      return;
    }
    if (app.url && app.status === "published") {
      window.open(app.url, "_blank", "noopener,noreferrer");
      return;
    }
    const isLive = app.status === "published";
    const lines = Array.isArray(app.titleLines) ? app.titleLines.join(" · ") : app.code;
    const highlights = Array.isArray(app.highlights)
      ? `<ul class="modal-highlights">${app.highlights.map((h) => `<li>${escapeHtml(h)}</li>`).join("")}</ul>`
      : "";
    const bodyHtml = `<p>${escapeHtml(app.summary)}</p>${highlights}`;
    const footHtml = `
      <span class="modal-note">${isLive ? "MATINGHAO.COM · APP" : "STATUS · 项目槽位预留中，敬请期待"}</span>
      ${
        app.url
          ? `<a href="${escapeHtml(app.url)}" target="_blank" rel="noopener noreferrer" class="btn btn-fill">打开项目 ↗</a>`
          : `<button type="button" class="btn btn-out" id="modal-ok-btn">返回浏览</button>`
      }
    `;
    showModal({
      kicker: `${app.code || "APP"} · ${app.platform || "PROJECT"}`,
      title: lines,
      meta: isLive ? "已上线作品" : "独立 App 项目预留位",
      bodyHtml,
      footHtml,
      isArticle: false,
    });
    const okBtn = document.getElementById("modal-ok-btn");
    if (okBtn) okBtn.addEventListener("click", hideModal);
  }

  modalClose.addEventListener("click", hideModal);
  modalBackdrop.addEventListener("click", (e) => {
    if (e.target === modalBackdrop) hideModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    if (lightbox && lightbox.classList.contains("is-open")) {
      closeLightbox();
    } else if (modalBackdrop.classList.contains("is-open")) {
      hideModal();
    }
  });

  // =========================================================================
  // 4. GLITCH DOUBLE-EXPOSURE & FADE-UP ANIMATION HELPERS
  // =========================================================================
  const GLITCH_KEYFRAMES = [
    {
      offset: 0,
      opacity: 0,
      clipPath: "inset(0 100% 0 0)",
      transform: "translateX(-0.05em)",
      textShadow: "-0.12em 0 0 rgba(47,99,255,0.8), 0.07em 0 0 rgba(17,17,17,0.25)",
    },
    {
      offset: 0.3,
      opacity: 1,
      clipPath: "inset(0 38% 0 0)",
      transform: "translateX(0.035em)",
      textShadow: "0.09em 0 0 rgba(47,99,255,0.65), -0.05em 0 0 rgba(17,17,17,0.3)",
    },
    {
      offset: 0.55,
      opacity: 0.82,
      clipPath: "inset(0 0 0 0)",
      transform: "translateX(-0.018em)",
      textShadow: "-0.045em 0 0 rgba(47,99,255,0.55), 0.025em 0 0 rgba(17,17,17,0.2)",
    },
    {
      offset: 0.78,
      opacity: 1,
      clipPath: "inset(0 0 0 0)",
      transform: "translateX(0.008em)",
      textShadow: "0.015em 0 0 rgba(47,99,255,0.35)",
    },
    {
      offset: 1,
      opacity: 1,
      clipPath: "inset(0 0 0 0)",
      transform: "none",
      textShadow: "none",
    },
  ];

  function playGlitch(el, delayMs = 0, onDone) {
    if (!el) return null;
    if (reducedMotion || typeof el.animate !== "function") {
      el.classList.remove("ent");
      if (onDone) onDone();
      return null;
    }
    const anim = el.animate(GLITCH_KEYFRAMES, {
      duration: 880,
      delay: delayMs,
      easing: "steps(14, end)",
      fill: "backwards",
    });
    anim.onfinish = () => {
      el.classList.remove("ent");
      if (onDone) onDone();
    };
    return anim;
  }

  function playFadeUp(el, distPx, durationMs, delayMs) {
    if (!el) return null;
    if (reducedMotion || typeof el.animate !== "function") {
      el.classList.remove("ent");
      return null;
    }
    const anim = el.animate(
      [
        { opacity: 0, transform: `translateY(${distPx}px)` },
        { opacity: 1, transform: "none" },
      ],
      {
        duration: durationMs,
        delay: delayMs,
        easing: "cubic-bezier(0.2, 0.75, 0.2, 1)",
        fill: "backwards",
      }
    );
    anim.onfinish = () => el.classList.remove("ent");
    return anim;
  }

  // =========================================================================
  // 5. LAYOUT STATE & RESTORED KV HERO + HORIZON GLOW PHYSICS
  // =========================================================================
  const hwrap = document.getElementById("hwrap");
  const hero = document.getElementById("top");
  const heroCopy = document.getElementById("hero-copy");
  const heroTopMeta = document.getElementById("hero-topmeta");
  const heroBotMeta = document.getElementById("hero-botmeta");
  const heroLines = Array.from(document.querySelectorAll("#hero-hl .ln"));
  const hzEl = document.getElementById("hz");
  const globeCanvas = document.getElementById("globe");
  const globeCtx = globeCanvas.getContext("2d");

  const state = {
    vw: 1440,
    vh: 900,
    dpr: 1,
    isPort: false,
    isLand: false,
    isSticky: true,
    uc: 1,
    uv: 1,
    heroHeight: 900,
    hwrapHeight: 1485,
    headlineEntranceDone: reducedMotion,
  };

  function updateHomeLayout() {
    const vw = document.documentElement.clientWidth || window.innerWidth;
    const vh = document.documentElement.clientHeight || window.innerHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const isPort = vw <= vh;
    const isLand = vw > vh && vh < 500;
    const isSticky = !isPort && !isLand;

    state.vw = vw;
    state.vh = vh;
    state.dpr = dpr;
    state.isPort = isPort;
    state.isLand = isLand;
    state.isSticky = isSticky;

    root.classList.toggle("m-port", isPort);
    root.classList.toggle("m-land", isLand);
    root.classList.toggle("sticky", isSticky);

    const uc =
      vh < 520 && !isPort ? Math.min(vw / 1440, Math.max(vh / 900, 0.6)) : Math.min(vw / 1440, vh / 900);
    state.uc = uc;
    root.style.setProperty("--uc", `${uc}px`);

    if (currentView === "home") {
      if (isSticky) {
        hero.style.height = "";
        hwrap.style.height = `${Math.round(1.65 * vh)}px`;
        state.heroHeight = vh;
        state.hwrapHeight = Math.round(1.65 * vh);
      } else {
        hero.style.height = "";
        hwrap.style.height = "";
        const h = hero.offsetHeight || vh;
        state.heroHeight = h;
        const wh = Math.max(1.65 * vh, h + 0.12 * vh);
        hwrap.style.height = `${Math.round(wh)}px`;
        state.hwrapHeight = wh;
      }

      const uv = Math.max(vw / 1440, state.heroHeight / 900);
      state.uv = uv;
      root.style.setProperty("--uv", `${uv}px`);

      const gRect = globeCanvas.parentElement.getBoundingClientRect();
      const gw = Math.max(1, Math.round(gRect.width));
      const gh = Math.max(1, Math.round(gRect.height));
      if (globeCanvas.width !== Math.round(gw * dpr) || globeCanvas.height !== Math.round(gh * dpr)) {
        globeCanvas.width = Math.round(gw * dpr);
        globeCanvas.height = Math.round(gh * dpr);
      }
    }
  }

  function updateHeroAndGlow(scrollY) {
    if (currentView !== "home") {
      hzEl.style.display = "none";
      return -1;
    }

    const vh = state.vh || 1;
    const vw = state.vw || 1;
    const e = (state.hwrapHeight - scrollY) / vh - 0.47;

    // Decelerated edge (exact KV Section 6 formula)
    const drawnEdge = e > 0.12 ? e : -0.03 + 0.15 * Math.exp((e - 0.12) / 0.15);
    const glowOpacity = 1 - easeInOutQuad(clamp((-0.12 - e) / 0.4));

    if (glowOpacity < 0.002 || e > 1.04) {
      hzEl.style.display = "none";
    } else {
      hzEl.style.display = "block";
      hzEl.style.opacity = glowOpacity.toFixed(4);
      const Rx = Math.max(0.75 * vw, 0.9 * vh);
      const Ry = 0.72 * vh;
      const centerY = drawnEdge * vh - Ry;

      const s = (m) => `${(m * Rx).toFixed(1)}px`;
      hzEl.style.background =
        `radial-gradient(${Rx.toFixed(1)}px ${Ry.toFixed(1)}px at 50% ${centerY.toFixed(1)}px, ` +
        `rgba(255,255,255,0) 0px, ` +
        `rgba(238,242,255,0) ${s(0.985)}, ` +
        `rgba(214,224,255,0.6) ${s(1.0)}, ` +
        `#9fb2ff ${s(1.06)}, ` +
        `#5a80ff ${s(1.14)}, ` +
        `#2f63ff ${s(1.236)}, ` +
        `#5a80ff ${s(1.32)}, ` +
        `#a9bcff ${s(1.42)}, ` +
        `#dfe6ff ${s(1.53)}, ` +
        `#ffffff ${s(1.65)})`;
    }

    if (state.isSticky) {
      hero.style.visibility = e < -0.06 ? "hidden" : "visible";
    } else {
      hero.style.visibility = "visible";
    }

    // Hero copy fade + rise & stepped cobalt-ghost headline glitch-out
    const k = clamp((0.95 - e) / 0.42);
    if (heroCopy) {
      heroCopy.style.opacity = (1 - k).toFixed(4);
      heroCopy.style.transform = k > 0 ? `translateY(${(-5 * k).toFixed(3)}vh)` : "";
    }

    const chromeFade = 1 - clamp((0.9 - e) / 0.35);
    if (heroTopMeta) heroTopMeta.style.opacity = chromeFade.toFixed(4);
    if (heroBotMeta) heroBotMeta.style.opacity = chromeFade.toFixed(4);

    if (state.headlineEntranceDone) {
      if (k > 0 && k < 1 && !reducedMotion) {
        const stepSeed = Math.floor(k * 16);
        const j = ((stepSeed * 9301 + 49297) % 233280) / 233280 - 0.5;
        const wipePct = (k * k * 100).toFixed(2);
        heroLines.forEach((ln, idx) => {
          const sign = idx % 2 === 0 ? 1 : -1;
          const o = j * 0.09 * sign;
          ln.style.transform = `translateX(${o.toFixed(4)}em)`;
          ln.style.textShadow = `${(-1.6 * o).toFixed(4)}em 0 0 rgba(47,99,255,${(0.7 * k + 0.15).toFixed(3)}), ${(0.8 * o).toFixed(4)}em 0 0 rgba(17,17,17,0.25)`;
          ln.style.clipPath = `inset(0 ${wipePct}% 0 0)`;
        });
      } else if (k >= 1) {
        heroLines.forEach((ln) => {
          ln.style.transform = "";
          ln.style.textShadow = "";
          ln.style.clipPath = "inset(0 100% 0 0)";
        });
      } else {
        heroLines.forEach((ln) => {
          ln.style.transform = "";
          ln.style.textShadow = "";
          ln.style.clipPath = "";
        });
      }
    }

    return e;
  }

  // Smooth scroll cue buttons inside Home
  const heroScrollBtn = document.getElementById("hero-scroll-btn");
  if (heroScrollBtn) {
    heroScrollBtn.addEventListener("click", () => {
      const vp = document.getElementById("home-viewpoint");
      if (!vp) return;
      const y = vp.getBoundingClientRect().top + (window.scrollY || 0);
      window.scrollTo({ top: y, behavior: reducedMotion ? "instant" : "smooth" });
    });
  }

  const vpDownBtn = document.getElementById("vp-down-btn");
  if (vpDownBtn) {
    vpDownBtn.addEventListener("click", () => {
      const hw = document.getElementById("home-work");
      if (!hw) return;
      const y = hw.getBoundingClientRect().top + (window.scrollY || 0) - 24;
      window.scrollTo({ top: y, behavior: reducedMotion ? "instant" : "smooth" });
    });
  }

  // =========================================================================
  // 6. 3D ROTATING DOTTED GLOBE CANVAS (Exact KV Section 5 geometry & dim)
  // =========================================================================
  const rawDots = Array.isArray(window.__LAND_DOTS) ? window.__LAND_DOTS : [];
  const dotCount = Math.floor(rawDots.length / 2);
  const dotX = new Float32Array(dotCount);
  const dotY = new Float32Array(dotCount);
  const dotZ = new Float32Array(dotCount);

  for (let i = 0; i < dotCount; i++) {
    const lon = (rawDots[i * 2] / 10) * DEG;
    const lat = (rawDots[i * 2 + 1] / 10) * DEG;
    const cosLat = Math.cos(lat);
    dotX[i] = cosLat * Math.sin(lon);
    dotY[i] = Math.sin(lat);
    dotZ[i] = cosLat * Math.cos(lon);
  }

  function toUnitVec(latDeg, lonDeg) {
    const lat = latDeg * DEG;
    const lon = lonDeg * DEG;
    const cosLat = Math.cos(lat);
    return { x: cosLat * Math.sin(lon), y: Math.sin(lat), z: cosLat * Math.cos(lon) };
  }

  const cities = (CONTENT.profile.globeCities || []).map((c) => ({
    name: c.name,
    v: toUnitVec(c.lat, c.lon),
  }));

  const ARC_STEPS = 56;
  const globeArcs = (CONTENT.profile.globeArcs || [])
    .filter(([a, b]) => cities[a] && cities[b])
    .map(([aIdx, bIdx]) => {
      const a = cities[aIdx].v;
      const b = cities[bIdx].v;
      const omega = Math.acos(clamp(a.x * b.x + a.y * b.y + a.z * b.z, -1, 1));
      const sinO = Math.sin(omega) || 1e-6;
      const pts = [];
      for (let i = 0; i <= ARC_STEPS; i++) {
        const t = i / ARC_STEPS;
        const w1 = Math.sin((1 - t) * omega) / sinO;
        const w2 = Math.sin(t * omega) / sinO;
        const lift = 1 + (0.07 + (0.42 * omega) / Math.PI) * Math.sin(Math.PI * t);
        pts.push({
          x: (a.x * w1 + b.x * w2) * lift,
          y: (a.y * w1 + b.y * w2) * lift,
          z: (a.z * w1 + b.z * w2) * lift,
        });
      }
      return pts;
    });

  const GLOBE_TILT = 9 * DEG;
  const COS_TILT = Math.cos(GLOBE_TILT);
  const SIN_TILT = Math.sin(GLOBE_TILT);
  const START_LON = 118;
  const bucketsX = [[], [], [], [], []];
  const bucketsY = [[], [], [], [], []];
  const bucketsR = [[], [], [], [], []];

  function projectPoint(x, y, z, cosV, sinV) {
    const rx = x * cosV - z * sinV;
    const rz = z * cosV + x * sinV;
    const ry = y * COS_TILT - rz * SIN_TILT;
    const zz = y * SIN_TILT + rz * COS_TILT;
    return { x: rx, y: ry, z: zz };
  }

  function drawTrackedText(ctx, text, cx, y, tracking) {
    ctx.lineJoin = "round";
    ctx.strokeStyle = "rgba(255, 255, 255, 0.9)";
    ctx.lineWidth = 3;
    const chars = Array.from(text);
    const widths = chars.map((ch) => ctx.measureText(ch).width);
    const total = widths.reduce((sum, w) => sum + w, 0) + tracking * Math.max(0, chars.length - 1);
    let x = cx - total / 2;
    ctx.textAlign = "left";
    for (let i = 0; i < chars.length; i++) {
      ctx.strokeText(chars[i], x, y);
      ctx.fillText(chars[i], x, y);
      x += widths[i] + tracking;
    }
    ctx.textAlign = "center";
  }

  function drawGlobe(tSec, glowEdge) {
    if (glowEdge < -0.1) return;

    const dpr = state.dpr;
    const cw = globeCanvas.width / dpr;
    const ch = globeCanvas.height / dpr;
    if (cw <= 0 || ch <= 0) return;

    const introAlpha = reducedMotion ? 1 : easeOutCubic(tSec / 1.1);
    const scrollAlpha = 0.45 + 0.55 * clamp(glowEdge / 0.7);
    const masterAlpha = introAlpha * scrollAlpha;

    globeCtx.save();
    globeCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
    globeCtx.clearRect(0, 0, cw, ch);
    if (masterAlpha <= 0.002) {
      globeCtx.restore();
      return;
    }
    globeCtx.globalAlpha = masterAlpha;

    let scale, cx, cy, R;
    if (state.isPort) {
      scale = (1.25 * state.vw) / 800;
      const ox = state.vw - 1440 * scale;
      const oy = 16 - 130 * scale;
      cx = ox + 1166 * scale;
      cy = oy + 530 * scale;
      R = 400 * scale;
    } else {
      scale = state.uv;
      const ox = state.vw - 1440 * scale;
      const oy = Math.min(0, (state.heroHeight - 900 * scale) / 2);
      cx = ox + 1166 * scale;
      cy = oy + 530 * scale;
      R = 400 * scale;
    }

    const viewLonDeg = reducedMotion ? START_LON : START_LON - tSec * 2.4;
    const viewLonRad = viewLonDeg * DEG;
    const cosV = Math.cos(viewLonRad);
    const sinV = Math.sin(viewLonRad);

    // 1. Haze & outer cobalt-periwinkle rim glow
    const hazeGrad = globeCtx.createRadialGradient(
      cx - 0.05 * R,
      cy + 0.08 * R,
      0.9 * R,
      cx - 0.05 * R,
      cy + 0.08 * R,
      1.5 * R
    );
    hazeGrad.addColorStop(0, "rgba(47, 99, 255, 0.55)");
    hazeGrad.addColorStop(0.12, "rgba(90, 128, 255, 0.32)");
    hazeGrad.addColorStop(0.4, "rgba(169, 188, 255, 0.16)");
    hazeGrad.addColorStop(1, "rgba(238, 242, 255, 0)");
    globeCtx.fillStyle = hazeGrad;
    globeCtx.fillRect(0, 0, cw, ch);

    // 2. Sphere body
    const bodyGrad = globeCtx.createRadialGradient(
      cx + 0.3 * R,
      cy - 0.42 * R,
      0.05 * R,
      cx + 0.1 * R,
      cy - 0.15 * R,
      1.25 * R
    );
    bodyGrad.addColorStop(0, "#ffffff");
    bodyGrad.addColorStop(0.55, "#f6f8ff");
    bodyGrad.addColorStop(0.85, "#e8eeff");
    bodyGrad.addColorStop(1, "#d5dfff");
    globeCtx.beginPath();
    globeCtx.arc(cx, cy, R, 0, Math.PI * 2);
    globeCtx.fillStyle = bodyGrad;
    globeCtx.fill();

    // 3. Inner shading + 4. Clipped land dots
    globeCtx.save();
    globeCtx.beginPath();
    globeCtx.arc(cx, cy, R, 0, Math.PI * 2);
    globeCtx.clip();

    const innerLimb = globeCtx.createRadialGradient(cx, cy, 0.8 * R, cx, cy, R);
    innerLimb.addColorStop(0, "rgba(47, 99, 255, 0)");
    innerLimb.addColorStop(0.75, "rgba(47, 99, 255, 0.10)");
    innerLimb.addColorStop(1, "rgba(47, 99, 255, 0.42)");
    globeCtx.fillStyle = innerLimb;
    globeCtx.fillRect(cx - R, cy - R, R * 2, R * 2);

    const blShade = globeCtx.createLinearGradient(
      cx - 0.8 * R,
      cy + 0.8 * R,
      cx + 0.2 * R,
      cy - 0.2 * R
    );
    blShade.addColorStop(0, "rgba(47, 99, 255, 0.30)");
    blShade.addColorStop(1, "rgba(47, 99, 255, 0)");
    globeCtx.fillStyle = blShade;
    globeCtx.fillRect(cx - R, cy - R, R * 2, R * 2);

    for (let b = 0; b < 5; b++) {
      bucketsX[b].length = 0;
      bucketsY[b].length = 0;
      bucketsR[b].length = 0;
    }

    const baseDotR = Math.max(0.9, 1.75 * scale);
    for (let i = 0; i < dotCount; i++) {
      const x = dotX[i];
      const y = dotY[i];
      const z = dotZ[i];
      const rx = x * cosV - z * sinV;
      const rz = z * cosV + x * sinV;
      const zz = y * SIN_TILT + rz * COS_TILT;
      if (zz <= 0.02) continue;
      const ry = y * COS_TILT - rz * SIN_TILT;
      const bucket = Math.min(4, Math.floor(zz * 5.5));
      bucketsX[bucket].push(cx + R * rx);
      bucketsY[bucket].push(cy - R * ry);
      bucketsR[bucket].push(baseDotR * (0.5 + 0.5 * Math.sqrt(zz)));
    }

    globeCtx.fillStyle = "#111111";
    for (let b = 0; b < 5; b++) {
      const xs = bucketsX[b];
      const ys = bucketsY[b];
      const rs = bucketsR[b];
      const len = xs.length;
      if (!len) continue;
      globeCtx.globalAlpha = masterAlpha * (0.22 + b * 0.19);
      globeCtx.beginPath();
      for (let j = 0; j < len; j++) {
        globeCtx.moveTo(xs[j] + rs[j], ys[j]);
        globeCtx.arc(xs[j], ys[j], rs[j], 0, Math.PI * 2);
      }
      globeCtx.fill();
    }
    globeCtx.restore();

    // 5. Rim & white highlight arc
    globeCtx.globalAlpha = masterAlpha;
    globeCtx.lineWidth = Math.max(1, 1.4 * scale);
    globeCtx.strokeStyle = "rgba(47, 99, 255, 0.38)";
    globeCtx.beginPath();
    globeCtx.arc(cx, cy, R, 0, Math.PI * 2);
    globeCtx.stroke();

    globeCtx.strokeStyle = "rgba(255, 255, 255, 0.9)";
    globeCtx.beginPath();
    globeCtx.arc(cx, cy, R - 0.8, -2.4, -0.3);
    globeCtx.stroke();

    // 6. Raised cobalt arcs
    globeCtx.strokeStyle = "#2f63ff";
    globeCtx.lineWidth = Math.max(1, 1.15 * scale);
    globeCtx.lineCap = "round";
    for (let i = 0; i < globeArcs.length; i++) {
      const prog = reducedMotion ? 1 : easeOutCubic((tSec - (1.0 + i * 0.18)) / 1.1);
      if (prog <= 0) continue;
      const pts = globeArcs[i];
      const maxIdx = Math.floor(prog * (pts.length - 1));
      if (maxIdx < 1) continue;
      globeCtx.globalAlpha = masterAlpha * 0.8;
      globeCtx.beginPath();
      let drawing = false;
      for (let j = 0; j <= maxIdx; j++) {
        const p = projectPoint(pts[j].x, pts[j].y, pts[j].z, cosV, sinV);
        const visible = p.z > 0 || p.x * p.x + p.y * p.y > 1;
        if (visible) {
          const sx = cx + R * p.x;
          const sy = cy - R * p.y;
          if (!drawing) {
            globeCtx.moveTo(sx, sy);
            drawing = true;
          } else {
            globeCtx.lineTo(sx, sy);
          }
        } else {
          drawing = false;
        }
      }
      globeCtx.stroke();
    }

    // 7. City pins & mono labels
    const pinR = Math.max(3, 4.6 * scale);
    const labelSize = state.isPort ? Math.max(9.5, 12.5 * scale) : 12.5 * scale;
    globeCtx.font = `500 ${labelSize.toFixed(1)}px "JetBrains Mono", ui-monospace, monospace`;
    globeCtx.textAlign = "center";
    globeCtx.textBaseline = "alphabetic";
    for (let i = 0; i < cities.length; i++) {
      const c = cities[i];
      const p = projectPoint(c.v.x, c.v.y, c.v.z, cosV, sinV);
      if (p.z <= 0) continue;
      const enter = reducedMotion ? 1 : clamp((tSec - (0.8 + i * 0.16)) / 0.6);
      const a = clamp(p.z * 5) * enter;
      if (a <= 0.01) continue;
      const sx = cx + R * p.x;
      const sy = cy - R * p.y;

      globeCtx.globalAlpha = masterAlpha * a;
      globeCtx.beginPath();
      globeCtx.arc(sx, sy, pinR, 0, Math.PI * 2);
      globeCtx.fillStyle = "#2f63ff";
      globeCtx.fill();
      globeCtx.lineWidth = 1.5;
      globeCtx.strokeStyle = "#ffffff";
      globeCtx.stroke();

      globeCtx.fillStyle = "#111111";
      drawTrackedText(globeCtx, c.name, sx, sy - (pinR + 0.55 * labelSize), labelSize * 0.05);
    }

    globeCtx.restore();
  }

  // =========================================================================
  // 7. PROJECTS VIEW 3D AI APP STAGE CANVAS (Runs on Projects View only)
  // =========================================================================
  const stageCanvas = document.getElementById("stage-canvas");
  const stageCtx = stageCanvas.getContext("2d");
  const projectsStage = document.getElementById("projects-stage");
  let stageEnterTs = 0;
  let stageMouseX = 0;
  let stageMouseY = 0;

  if (projectsStage) {
    projectsStage.addEventListener("pointermove", (e) => {
      if (reducedMotion) return;
      const rect = projectsStage.getBoundingClientRect();
      stageMouseX = ((e.clientX - rect.left) / Math.max(1, rect.width) - 0.5) * 2;
      stageMouseY = ((e.clientY - rect.top) / Math.max(1, rect.height) - 0.5) * 2;
    });
    projectsStage.addEventListener("pointerleave", () => {
      stageMouseX = 0;
      stageMouseY = 0;
    });
  }

  function resizeStageCanvas() {
    if (!projectsStage) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const rect = projectsStage.getBoundingClientRect();
    const w = Math.max(1, Math.round(rect.width));
    const h = Math.max(1, Math.round(rect.height));
    if (stageCanvas.width !== Math.round(w * dpr) || stageCanvas.height !== Math.round(h * dpr)) {
      stageCanvas.width = Math.round(w * dpr);
      stageCanvas.height = Math.round(h * dpr);
    }
  }

  function roundRect(ctx, x, y, w, h, r) {
    const rr = Math.min(r, w / 2, h / 2);
    ctx.beginPath();
    ctx.moveTo(x + rr, y);
    ctx.arcTo(x + w, y, x + w, y + h, rr);
    ctx.arcTo(x + w, y + h, x, y + h, rr);
    ctx.arcTo(x, y + h, x, y, rr);
    ctx.arcTo(x, y, x + w, y, rr);
    ctx.closePath();
  }

  function drawProjectsStage(now) {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const cw = stageCanvas.width / dpr;
    const ch = stageCanvas.height / dpr;
    if (cw <= 0 || ch <= 0) return;

    const elapsed = reducedMotion ? 1.5 : Math.max(0, (now - stageEnterTs) / 1000);
    const assemble1 = smoothstep(0.0, 0.55, elapsed);
    const assemble2 = smoothstep(0.15, 0.72, elapsed);
    const assemble3 = smoothstep(0.3, 0.9, elapsed);

    const ctx = stageCtx;
    ctx.save();
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const bandH = 26;
    const edgeY = ch - bandH;
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, cw, edgeY + 1);
    ctx.fillStyle = "#111111";
    ctx.fillRect(0, edgeY, cw, bandH + 2);

    const isNarrow = cw <= 720;
    const s = isNarrow ? Math.min(cw / 420, ch / 340) : Math.min(cw / 1280, ch / 420);
    const px = stageMouseX * (isNarrow ? 0 : 10);
    const py = stageMouseY * (isNarrow ? 0 : 5);

    ctx.save();
    ctx.translate(cw * 0.5 + px, edgeY + 2);

    const dockW = (isNarrow ? 250 : 450) * s;
    const dockH = (isNarrow ? 18 : 24) * s;
    ctx.fillStyle = "#111111";
    roundRect(ctx, -dockW * 0.5, -dockH, dockW, dockH + 6, 8 * s);
    ctx.fill();

    ctx.fillStyle = "#c8d0de";
    roundRect(ctx, -dockW * 0.46, -dockH - 6 * s, dockW * 0.92, 7 * s, 3 * s);
    ctx.fill();

    const devW = (isNarrow ? 218 : 396) * s;
    const devH = (isNarrow ? 128 : 216) * s;
    const devTopY = -dockH - 6 * s - devH + py * 0.3;

    ctx.fillStyle = "#cdd5e2";
    roundRect(ctx, -devW * 0.5, devTopY, devW, devH, 16 * s);
    ctx.fill();

    const pad = 7 * s;
    ctx.fillStyle = "#111111";
    roundRect(ctx, -devW * 0.5 + pad, devTopY + pad, devW - pad * 2, devH - pad * 2, 11 * s);
    ctx.fill();

    const scrX = -devW * 0.5 + pad + 4 * s;
    const scrY = devTopY + pad + 4 * s;
    const scrW = devW - (pad + 4 * s) * 2;
    const scrH = devH - (pad + 4 * s) * 2;

    const scrGrad = ctx.createLinearGradient(scrX, scrY, scrX + scrW, scrY + scrH);
    scrGrad.addColorStop(0, "#151a26");
    scrGrad.addColorStop(1, "#0d1220");
    ctx.fillStyle = scrGrad;
    roundRect(ctx, scrX, scrY, scrW, scrH, 8 * s);
    ctx.fill();

    ctx.save();
    roundRect(ctx, scrX, scrY, scrW, scrH, 8 * s);
    ctx.clip();

    ctx.strokeStyle = "rgba(169, 188, 255, 0.08)";
    ctx.lineWidth = 1;
    const step = Math.max(12, 24 * s);
    for (let gx = scrX + step; gx < scrX + scrW; gx += step) {
      ctx.beginPath(); ctx.moveTo(gx, scrY); ctx.lineTo(gx, scrY + scrH); ctx.stroke();
    }
    for (let gy = scrY + step; gy < scrY + scrH; gy += step) {
      ctx.beginPath(); ctx.moveTo(scrX, gy); ctx.lineTo(scrX + scrW, gy); ctx.stroke();
    }

    const sideW = scrW * 0.26;
    ctx.save();
    ctx.translate(0, lerp(-36 * s, 0, assemble1));
    ctx.globalAlpha = assemble1;
    ctx.fillStyle = "#1c2436";
    roundRect(ctx, scrX + 10 * s, scrY + 10 * s, sideW, scrH - 20 * s, 6 * s);
    ctx.fill();
    ctx.fillStyle = "#2f63ff";
    roundRect(ctx, scrX + 17 * s, scrY + 19 * s, sideW - 14 * s, 19 * s, 4 * s);
    ctx.fill();
    ctx.fillStyle = "rgba(255,255,255,0.14)";
    for (let r = 0; r < 3; r++) {
      roundRect(ctx, scrX + 17 * s, scrY + (48 + r * 21) * s, (sideW - 14 * s) * (r === 1 ? 0.72 : 0.9), 9 * s, 3 * s);
      ctx.fill();
    }
    ctx.restore();

    const mainX = scrX + sideW + 18 * s;
    const mainW = scrW - sideW - 28 * s;
    const mainY = scrY + 10 * s;
    const mainH = scrH - 20 * s;
    ctx.save();
    ctx.translate(0, lerp(-44 * s, 0, assemble2));
    ctx.globalAlpha = assemble2;
    ctx.fillStyle = "#171f30";
    roundRect(ctx, mainX, mainY, mainW, mainH, 6 * s);
    ctx.fill();

    ctx.strokeStyle = "#2f63ff";
    ctx.lineWidth = Math.max(1.5, 2.3 * s);
    ctx.beginPath();
    const waveCy = mainY + mainH * 0.46;
    const phase = reducedMotion ? 0 : now * 0.0016;
    for (let i = 0; i <= 32; i++) {
      const f = i / 32;
      const wx = mainX + 14 * s + f * (mainW - 28 * s);
      const amp = Math.sin(f * Math.PI) * (mainH * 0.2);
      const wy = waveCy + Math.sin(f * Math.PI * 3.2 + phase) * amp;
      if (i === 0) ctx.moveTo(wx, wy);
      else ctx.lineTo(wx, wy);
    }
    ctx.stroke();

    const nodeX = mainX + mainW * 0.58;
    const nodeY = waveCy + Math.sin(0.58 * Math.PI * 3.2 + phase) * (Math.sin(0.58 * Math.PI) * mainH * 0.2);
    ctx.fillStyle = "rgba(47, 99, 255, 0.36)";
    ctx.beginPath(); ctx.arc(nodeX, nodeY, 11 * s, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#ffffff";
    ctx.beginPath(); ctx.arc(nodeX, nodeY, 3.8 * s, 0, Math.PI * 2); ctx.fill();

    ctx.fillStyle = "rgba(255,255,255,0.08)";
    roundRect(ctx, mainX + 14 * s, mainY + mainH - 26 * s, mainW - 28 * s, 15 * s, 7.5 * s);
    ctx.fill();
    ctx.fillStyle = "#2f63ff";
    ctx.beginPath(); ctx.arc(mainX + mainW - 23 * s, mainY + mainH - 18.5 * s, 4 * s, 0, Math.PI * 2); ctx.fill();
    ctx.restore();

    ctx.restore();

    const cardW = (isNarrow ? 64 : 110) * s;
    const cardH = (isNarrow ? 84 : 142) * s;
    const cardX = devW * 0.5 - cardW * 0.42 + px * 0.45;
    const cardY = -dockH - 6 * s - cardH + lerp(-52 * s, 0, assemble3) + py * 0.5;

    ctx.save();
    ctx.globalAlpha = assemble3;
    ctx.fillStyle = "#c5cede";
    roundRect(ctx, cardX, cardY, cardW, cardH, 12 * s);
    ctx.fill();
    ctx.fillStyle = "#2f63ff";
    roundRect(ctx, cardX + 4 * s, cardY + 4 * s, cardW - 8 * s, cardH - 8 * s, 9 * s);
    ctx.fill();

    const emCx = cardX + cardW * 0.5;
    const emCy = cardY + cardH * 0.42;
    ctx.strokeStyle = "rgba(255,255,255,0.9)";
    ctx.lineWidth = Math.max(1.2, 1.8 * s);
    ctx.beginPath(); ctx.arc(emCx, emCy, 13 * s, 0, Math.PI * 2); ctx.stroke();
    ctx.fillStyle = "#ffffff";
    ctx.beginPath(); ctx.arc(emCx, emCy, 3.8 * s, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "rgba(255,255,255,0.75)";
    roundRect(ctx, cardX + 16 * s, cardY + cardH * 0.68, cardW - 32 * s, 4.5 * s, 2 * s); ctx.fill();
    ctx.fillStyle = "rgba(255,255,255,0.38)";
    roundRect(ctx, cardX + 22 * s, cardY + cardH * 0.77, cardW - 44 * s, 4 * s, 2 * s); ctx.fill();
    ctx.restore();

    ctx.restore();
    ctx.restore();
  }

  // =========================================================================
  // 8. FOUR-VIEW CLIENT ROUTER (01 首页 / 02 文章 / 03 项目 / 04 关于我)
  // =========================================================================
  const VALID_VIEWS = ["home", "writing", "article", "projects", "project", "about"];
  const routeBar = document.getElementById("route-bar");
  const navTabs = Array.from(document.querySelectorAll(".topnav .nav-tab"));
  const pageViews = {
    home: document.getElementById("view-home"),
    writing: document.getElementById("view-writing"),
    article: document.getElementById("view-article"),
    projects: document.getElementById("view-projects"),
    project: document.getElementById("view-project"),
    about: document.getElementById("view-about"),
  };

  let currentView = "home";
  let hasInitialAnimated = false;

  function findArticleBySlug(slug) {
    return getSortedArticles().find(
      (a) => a.id === slug || `slot-${a.index}` === slug
    );
  }

  function findAppBySlug(slug) {
    return (CONTENT.apps || []).find(
      (a) => a.id === slug || `project-${a.index}` === slug
    );
  }

  function parseHashRoute() {
    const raw = (window.location.hash || "").replace(/^#/, "");
    const lower = raw.toLowerCase();
    if (lower.startsWith("article/")) {
      const slug = raw.slice("article/".length);
      return findArticleBySlug(slug) ? "article" : "writing";
    }
    if (lower.startsWith("project/")) {
      const slug = raw.slice("project/".length);
      return findAppBySlug(slug) ? "project" : "projects";
    }
    if (lower === "apps") return "projects";
    if (lower === "top" || lower === "") return "home";
    return VALID_VIEWS.includes(lower) ? lower : "home";
  }

  function hydrateRouteFromHash() {
    const raw = (window.location.hash || "").replace(/^#/, "");
    const lower = raw.toLowerCase();
    if (lower.startsWith("article/")) {
      const art = findArticleBySlug(raw.slice("article/".length));
      if (art) {
        articleReturnView = "writing";
        renderArticlePage(art);
        switchView("article", false);
        document.title = `${art.title} · 马廷昊-持续进化的AIPM`;
        updateReadProgress();
        return;
      }
    }
    if (lower.startsWith("project/")) {
      const app = findAppBySlug(raw.slice("project/".length));
      if (app && (app.hasDetailPage || app.detail)) {
        projectReturnView = "projects";
        renderProjectPage(app);
        switchView("project", false);
        document.title = `${app.title || app.code} · 马廷昊-持续进化的AIPM`;
        updateReadProgress();
        return;
      }
    }
    switchView(parseHashRoute(), false);
  }

  function triggerRouteBar() {
    if (!routeBar || reducedMotion) return;
    routeBar.classList.remove("is-running");
    void routeBar.offsetWidth;
    routeBar.classList.add("is-running");
  }

  function playViewEnterEffects(view) {
    if (reducedMotion) return;
    if (view === "writing") {
      const ph = document.getElementById("writing-ph");
      if (ph) {
        ph.classList.remove("is-animating");
        void ph.offsetWidth;
        ph.classList.add("is-animating");
      }
      document.querySelectorAll("#writing-heading .ln").forEach((ln, idx) => {
        playGlitch(ln, 80 + idx * 95);
      });
    } else if (view === "projects") {
      stageEnterTs = performance.now();
      resizeStageCanvas();
    } else if (view === "about") {
      const aboutTitle = document.querySelector("#about-heading span");
      if (aboutTitle) playGlitch(aboutTitle, 60);
    }
  }

  function switchView(targetView, updateHash = true) {
    const next = VALID_VIEWS.includes(targetView) ? targetView : "home";
    const changed = next !== currentView || !hasInitialAnimated;
    currentView = next;

    if (modalBackdrop.classList.contains("is-open")) hideModal();

    VALID_VIEWS.forEach((v) => {
      const el = pageViews[v];
      if (!el) return;
      const isNow = v === next;
      el.hidden = !isNow;
      el.classList.toggle("is-active", isNow);
      el.classList.toggle("is-subview", v !== "home");
    });

    if (next !== "home") {
      hzEl.style.display = "none";
    }
    if (next !== "project" && window.AutoClipWorkbench && typeof window.AutoClipWorkbench.unmount === "function") {
      window.AutoClipWorkbench.unmount();
    }
    document.body.classList.toggle("is-reading", next === "article" || next === "project");

    // Highlight matching top tab (article detail keeps 02 文章, project detail keeps 03 项目)
    const activeTabKey = next === "article" ? "writing" : next === "project" ? "projects" : next;
    navTabs.forEach((tab) => {
      const isNow = tab.dataset.route === activeTabKey;
      tab.classList.toggle("is-active", isNow);
      if (isNow) tab.setAttribute("aria-current", "page");
      else tab.removeAttribute("aria-current");
    });

    const titleMap = {
      home: "马廷昊-持续进化的AIPM",
      writing: "文章 · 马廷昊-持续进化的AIPM",
      article: activeArticle ? `${activeArticle.title} · 马廷昊-持续进化的AIPM` : "文章 · 马廷昊-持续进化的AIPM",
      projects: "项目 · 马廷昊-持续进化的AIPM",
      project: activeProject ? `${activeProject.title || activeProject.code} · 马廷昊-持续进化的AIPM` : "项目 · 马廷昊-持续进化的AIPM",
      about: "关于我 · 马廷昊-持续进化的AIPM",
    };
    document.title = titleMap[next] || "马廷昊-持续进化的AIPM";

    if (updateHash && next !== "article" && next !== "project" && window.location.hash !== `#${next}`) {
      if (window.history && window.history.pushState) {
        window.history.pushState({ view: next }, "", `#${next}`);
      } else {
        window.location.hash = `#${next}`;
      }
    }

    window.scrollTo(0, 0);
    updateReadProgress();

    if (hasInitialAnimated && changed) {
      triggerRouteBar();
      playViewEnterEffects(next);
    }

    if (next === "home") {
      requestAnimationFrame(() => {
        updateHomeLayout();
        updateHeroAndGlow(0);
      });
    } else if (next === "projects") {
      requestAnimationFrame(resizeStageCanvas);
    }
  }

  document.addEventListener("click", (e) => {
    const trigger = e.target.closest("[data-route]");
    if (!trigger) return;
    e.preventDefault();
    switchView(trigger.dataset.route, true);
  });

  window.addEventListener("hashchange", hydrateRouteFromHash);
  window.addEventListener("popstate", hydrateRouteFromHash);

  // =========================================================================
  // 9. INITIAL ENTRANCE TIMELINE
  // =========================================================================
  function runInitialEntrance() {
    const allEnt = Array.from(document.querySelectorAll(".ent"));
    if (reducedMotion) {
      allEnt.forEach((el) => el.classList.remove("ent"));
      state.headlineEntranceDone = true;
      hasInitialAnimated = true;
      return;
    }

    const anims = [];
    anims.push(playFadeUp(document.querySelector(".topbar-logo"), 8, 600, 0));
    anims.push(playFadeUp(document.querySelector(".topnav"), 8, 600, 60));
    anims.push(playFadeUp(document.querySelector(".topbar-mail"), 8, 600, 120));

    if (currentView === "home") {
      anims.push(playFadeUp(heroTopMeta, 8, 650, 140));
      anims.push(playFadeUp(document.querySelector(".over"), 10, 650, 180));

      let finishedLines = 0;
      heroLines.forEach((ln, idx) => {
        anims.push(
          playGlitch(ln, 260 + idx * 140, () => {
            finishedLines++;
            if (finishedLines >= heroLines.length) {
              state.headlineEntranceDone = true;
            }
          })
        );
      });

      anims.push(playFadeUp(document.getElementById("hero-lede"), 14, 780, 660));
      anims.push(playFadeUp(heroBotMeta, 12, 750, 820));
    } else {
      allEnt.forEach((el) => el.classList.remove("ent"));
      state.headlineEntranceDone = true;
      playViewEnterEffects(currentView);
    }

    hasInitialAnimated = true;

    window.setTimeout(() => {
      anims.forEach((a) => {
        if (a && a.playState !== "finished") {
          try {
            a.finish();
          } catch (_) {}
        }
      });
      document.querySelectorAll(".ent").forEach((el) => el.classList.remove("ent"));
      root.classList.add("anim-done");
      state.headlineEntranceDone = true;
    }, 3500);
  }

  // =========================================================================
  // 10. MAIN ANIMATION LOOP
  // =========================================================================
  let startTime = null;

  function renderLoop(now) {
    if (startTime === null) startTime = now;
    if (currentView === "home") {
      const tSec = Math.max(0, (now - startTime) / 1000);
      const scrollY = window.scrollY || 0;
      const glowEdge = updateHeroAndGlow(scrollY);
      drawGlobe(tSec, glowEdge);
    } else if (currentView === "projects") {
      drawProjectsStage(now);
    }
    requestAnimationFrame(renderLoop);
  }

  // Bootstrap
  renderPrinciples();
  renderHomePreviews();
  renderWritingFilters();
  renderArticles();
  renderApps();
  renderAbout();

  hydrateRouteFromHash();
  updateHomeLayout();
  resizeStageCanvas();
  runInitialEntrance();
  requestAnimationFrame(renderLoop);

  let resizeRaf = 0;
  window.addEventListener(
    "resize",
    () => {
      if (resizeRaf) cancelAnimationFrame(resizeRaf);
      resizeRaf = requestAnimationFrame(() => {
        updateHomeLayout();
        if (currentView === "home") updateHeroAndGlow(window.scrollY || 0);
        if (currentView === "projects") resizeStageCanvas();
      });
    },
    { passive: true }
  );
})();
