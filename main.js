(function () {
  "use strict";

  const root = document.documentElement;
  const reducedMotion =
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const isRecMode = new URLSearchParams(window.location.search).get("rec") === "1";

  const CONTENT = window.SITE_CONTENT || { profile: {}, articles: [], apps: [] };

  // Register --hl for smooth hairline scaleX animation where supported
  if (window.CSS && typeof window.CSS.registerProperty === "function") {
    try {
      window.CSS.registerProperty({
        name: "--hl",
        syntax: "<number>",
        inherits: false,
        initialValue: "1",
      });
    } catch (_) {
      // Already registered via CSS @property
    }
  }

  // Utilities
  const clamp = (v, min = 0, max = 1) => (v < min ? min : v > max ? max : v);
  const lerp = (a, b, t) => a + (b - a) * t;
  const smoothstep = (e0, e1, x) => {
    const t = clamp((x - e0) / (e1 - e0));
    return t * t * (3 - 2 * t);
  };
  const easeOutCubic = (t) => 1 - Math.pow(1 - clamp(t), 3);
  const easeInOutQuad = (t) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2);
  const DEG = Math.PI / 180;

  // =========================================================================
  // 1. HYDRATE CONTENT (Articles, Apps, Footer Contacts)
  // =========================================================================
  const ICON_SVGS = {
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

  function hydrateContent() {
    const articlesList = document.getElementById("articles-list");
    if (articlesList && Array.isArray(CONTENT.articles)) {
      articlesList.innerHTML = "";
      CONTENT.articles.forEach((art, idx) => {
        const li = document.createElement("li");
        li.className = "art-item";
        li.dataset.artIndex = String(idx);
        const isLive = art.status === "published";
        const numStr = art.index || String(idx + 1).padStart(2, "0");

        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "art-btn";
        btn.innerHTML = `
          <span class="art-num" data-target="${numStr}">${reducedMotion ? numStr : "00"}</span>
          <span class="art-main">
            <span class="art-meta">
              <span>${escapeHtml(art.category || "NOTE")}</span>
              <span class="art-badge ${isLive ? "is-live" : ""}">${isLive ? "已发布" : "预留位"}</span>
              <span>${escapeHtml(art.date || "")}</span>
            </span>
            <span class="art-title" style="display:block">${escapeHtml(art.title)}</span>
            <span class="art-summary" style="display:block">${escapeHtml(art.summary)}</span>
          </span>
          <span class="art-arrow" aria-hidden="true">↗</span>
        `;
        btn.addEventListener("click", () => openArticle(art));
        li.appendChild(btn);
        articlesList.appendChild(li);
      });
    }

    const appsCards = document.getElementById("apps-cards");
    if (appsCards && Array.isArray(CONTENT.apps)) {
      appsCards.innerHTML = "";
      CONTENT.apps.forEach((app) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "app-card";
        const iconSvg = ICON_SVGS[app.icon] || ICON_SVGS.phone;
        const lines = Array.isArray(app.titleLines) ? app.titleLines : [app.code || "APP", app.title || ""];
        btn.innerHTML = `
          <span class="app-icon" aria-hidden="true">${iconSvg}</span>
          <span class="app-platform">${escapeHtml(app.platform || "APP")}</span>
          <span class="app-title sweep-bright">
            <span>${escapeHtml(lines[0] || "")}</span>
            <span>${escapeHtml(lines[1] || "")}</span>
          </span>
          <span class="app-desc sweep-dim">${escapeHtml(app.summary || "")}</span>
          <span class="app-cta">${escapeHtml(app.cta || "查看详情")} <span aria-hidden="true">→</span></span>
        `;
        btn.addEventListener("click", () => openApp(app));
        appsCards.appendChild(btn);
      });
    }

    const footerContacts = document.getElementById("footer-contacts");
    if (footerContacts && CONTENT.profile && Array.isArray(CONTENT.profile.contact)) {
      footerContacts.innerHTML = "";
      CONTENT.profile.contact.forEach((c) => {
        const li = document.createElement("li");
        if (c.href) {
          const isExternal = /^https?:\/\//.test(c.href);
          const a = document.createElement("a");
          a.href = c.href;
          if (isExternal) {
            a.target = "_blank";
            a.rel = "noopener noreferrer";
          }
          a.textContent = `${c.label} · ${c.value}`;
          li.appendChild(a);
        } else {
          const span = document.createElement("span");
          span.className = "is-muted";
          span.textContent = `${c.label} · ${c.value}`;
          li.appendChild(span);
        }
        footerContacts.appendChild(li);
      });
    }
  }

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  // =========================================================================
  // 2. MODAL / READER DRAWER
  // =========================================================================
  const modalBackdrop = document.getElementById("detail-modal");
  const modalKicker = document.getElementById("modal-kicker");
  const modalTitle = document.getElementById("modal-title");
  const modalMeta = document.getElementById("modal-meta");
  const modalBody = document.getElementById("modal-body");
  const modalFoot = document.getElementById("modal-foot");
  const modalClose = document.getElementById("modal-close");

  let lastFocused = null;

  function showModal({ kicker, title, meta, bodyHtml, footHtml }) {
    lastFocused = document.activeElement;
    modalKicker.textContent = kicker;
    modalTitle.textContent = title;
    modalMeta.textContent = meta;
    modalBody.innerHTML = bodyHtml;
    modalFoot.innerHTML = footHtml;
    modalBackdrop.classList.add("is-open");
    modalBackdrop.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    modalClose.focus();
  }

  function hideModal() {
    modalBackdrop.classList.remove("is-open");
    modalBackdrop.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    if (lastFocused && typeof lastFocused.focus === "function") {
      lastFocused.focus();
    }
  }

  function openArticle(art) {
    if (art.url && art.status === "published") {
      window.open(art.url, "_blank", "noopener,noreferrer");
      return;
    }
    const isLive = art.status === "published";
    const paragraphs = Array.isArray(art.content) && art.content.length ? art.content : [art.summary];
    const bodyHtml = paragraphs.map((p) => `<p>${escapeHtml(p)}</p>`).join("");
    const footHtml = `
      <span class="modal-note">${isLive ? "MATINGHAO.COM · WRITING" : "STATUS · 文章内容筹备中，敬请期待"}</span>
      ${
        art.url
          ? `<a href="${escapeHtml(art.url)}" target="_blank" rel="noopener noreferrer" class="btn btn-fill">前往阅读 ↗</a>`
          : `<button type="button" class="btn btn-out" id="modal-ok-btn">返回浏览</button>`
      }
    `;
    showModal({
      kicker: `WRITING · ${art.index || "01"} · ${art.category || "ARTICLE"}`,
      title: art.title,
      meta: `${art.date || "待发布"} · ${art.readTime || "预留位"}`,
      bodyHtml,
      footHtml,
    });
    const okBtn = document.getElementById("modal-ok-btn");
    if (okBtn) okBtn.addEventListener("click", hideModal);
  }

  function openApp(app) {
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
          : `<button type="button" class="btn btn-out" id="modal-ok-btn">返回项目列表</button>`
      }
    `;
    showModal({
      kicker: `${app.code || "APP"} · ${app.platform || "PROJECT"}`,
      title: lines,
      meta: isLive ? "已上线作品" : "独立 App 项目预留位",
      bodyHtml,
      footHtml,
    });
    const okBtn = document.getElementById("modal-ok-btn");
    if (okBtn) okBtn.addEventListener("click", hideModal);
  }

  modalClose.addEventListener("click", hideModal);
  modalBackdrop.addEventListener("click", (e) => {
    if (e.target === modalBackdrop) hideModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modalBackdrop.classList.contains("is-open")) {
      hideModal();
    }
  });

  // Hydrate before measuring DOM
  hydrateContent();

  // =========================================================================
  // 3. DOM REFERENCES & LAYOUT STATE
  // =========================================================================
  const hwrap = document.getElementById("hwrap");
  const hero = document.getElementById("top");
  const heroCopy = document.getElementById("hero-copy");
  const heroLogo = document.querySelector(".hero .logo");
  const heroNav = document.querySelector(".hero .vnav");
  const heroLines = Array.from(document.querySelectorAll("#hero-hl .ln"));
  const hzEl = document.getElementById("hz");

  const globeCanvas = document.getElementById("globe");
  const globeCtx = globeCanvas.getContext("2d");

  const stageCanvas = document.getElementById("stage-canvas");
  const stageCtx = stageCanvas.getContext("2d");

  const trackEl = document.getElementById("apps");
  const sceneEl = document.getElementById("apps-scene");
  const stripEl = document.getElementById("apps-strip");
  const giantEl = document.getElementById("giant-text");
  const speedEl = document.getElementById("speed-readout");
  const appCards = Array.from(document.querySelectorAll(".app-card"));

  const state = {
    vw: 1440,
    vh: 900,
    dpr: 1,
    isPort: false,
    isLand: false,
    isHp: false,
    isSticky: true,
    uc: 1,
    uv: 1,
    us: 1,
    u: 1,
    heroHeight: 900,
    hwrapHeight: 1485,
    trackTop: 2800,
    A: 1.75,
    B: 2.2,
    stripWidth: 2000,
    giantWidth: 1600,
    finalEdgeRatio: 0.448,
    headlineEntranceDone: reducedMotion,
    stageCurQ: 0,
    lastScrollY: window.scrollY || 0,
    lastTime: performance.now(),
    smoothSpeed: 0,
  };

  function updateLayout() {
    const vw = document.documentElement.clientWidth || window.innerWidth;
    const vh = document.documentElement.clientHeight || window.innerHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const isPort = vw <= vh;
    const isLand = vw > vh && vh < 500;
    const isHp = isPort || isLand || vw < 768;
    const isSticky = !isPort && !isLand;

    state.vw = vw;
    state.vh = vh;
    state.dpr = dpr;
    state.isPort = isPort;
    state.isLand = isLand;
    state.isHp = isHp;
    state.isSticky = isSticky;

    root.classList.toggle("m-port", isPort);
    root.classList.toggle("m-land", isLand);
    root.classList.toggle("m-hp", isHp);
    root.classList.toggle("sticky", isSticky);

    // Four pixel units from KV spec
    const uc = vh < 520 && !isPort ? Math.min(vw / 1440, Math.max(vh / 900, 0.6)) : Math.min(vw / 1440, vh / 900);
    const us = vw / 1440;
    let u;
    if (isLand) {
      u = vh / 430;
    } else if (isHp) {
      u = Math.min(vw / 430, 1.4);
    } else {
      u = Math.min(vw / 1440, vh / 960);
    }

    state.uc = uc;
    state.us = us;
    state.u = u;

    root.style.setProperty("--uc", `${uc}px`);
    root.style.setProperty("--us", `${us}px`);
    root.style.setProperty("--u", `${u}px`);

    // Hero height & wrapper height
    if (isSticky) {
      hero.style.height = "";
      hero.style.minHeight = "";
      hwrap.style.height = `${Math.round(1.65 * vh)}px`;
      state.heroHeight = vh;
      state.hwrapHeight = Math.round(1.65 * vh);
    } else if (isLand) {
      // Short landscape: desktop hero grown to fit copy
      const copyRect = heroCopy.getBoundingClientRect();
      const heroRect = hero.getBoundingClientRect();
      const copyBottom = copyRect.bottom - heroRect.top;
      const h = Math.max(vh, 900 * uc, copyBottom + 28);
      hero.style.height = `${Math.round(h)}px`;
      hero.style.minHeight = `${Math.round(h)}px`;
      state.heroHeight = h;
      const wh = Math.max(1.65 * vh, h + 0.12 * vh);
      hwrap.style.height = `${Math.round(wh)}px`;
      state.hwrapHeight = wh;
    } else {
      // Portrait
      hero.style.height = "";
      hero.style.minHeight = "";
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

    // Resize globe canvas to its container
    const gRect = globeCanvas.parentElement.getBoundingClientRect();
    const gw = Math.max(1, Math.round(gRect.width));
    const gh = Math.max(1, Math.round(gRect.height));
    if (globeCanvas.width !== Math.round(gw * dpr) || globeCanvas.height !== Math.round(gh * dpr)) {
      globeCanvas.width = Math.round(gw * dpr);
      globeCanvas.height = Math.round(gh * dpr);
    }

    // Resize stage canvas
    const sw = Math.max(1, Math.round(vw));
    const sh = Math.max(1, Math.round(sceneEl.offsetHeight || vh));
    if (stageCanvas.width !== Math.round(sw * dpr) || stageCanvas.height !== Math.round(sh * dpr)) {
      stageCanvas.width = Math.round(sw * dpr);
      stageCanvas.height = Math.round(sh * dpr);
    }

    // Section 3 track metrics
    state.finalEdgeRatio = isHp ? 0.36 : 0.448;
    const edgePx = Math.round(sh * state.finalEdgeRatio);
    sceneEl.style.setProperty("--edge-px", `${edgePx}px`);

    state.A = isHp ? 1.45 : 1.75;
    state.stripWidth = stripEl.scrollWidth || 1800;
    state.giantWidth = giantEl.scrollWidth || 1400;
    state.B = ((state.stripWidth + 0.45 * vw) / Math.max(vw, 320)) * 1.1;

    const totalTrackH = Math.round((1 + state.A + state.B) * vh);
    trackEl.style.height = `${totalTrackH}px`;

    // Measure track top relative to document
    const tRect = trackEl.getBoundingClientRect();
    state.trackTop = tRect.top + (window.scrollY || 0);
  }

  // =========================================================================
  // 4. 3D ROTATING DOTTED GLOBE DATA & RENDERER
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
    return {
      x: cosLat * Math.sin(lon),
      y: Math.sin(lat),
      z: cosLat * Math.cos(lon),
    };
  }

  const cities = (CONTENT.profile.globeCities || [
    { name: "BEIJING", lat: 39.9, lon: 116.41 },
    { name: "TOKYO", lat: 35.68, lon: 139.65 },
    { name: "SINGAPORE", lat: 1.35, lon: 103.82 },
    { name: "SAN FRANCISCO", lat: 37.77, lon: -122.42 },
  ]).map((c) => ({
    name: c.name,
    v: toUnitVec(c.lat, c.lon),
  }));

  const arcDefs = CONTENT.profile.globeArcs || [
    [0, 1],
    [0, 2],
    [1, 2],
    [1, 3],
  ];

  // Build 57-point lifted SLERP arcs
  const ARC_STEPS = 56;
  const globeArcs = arcDefs
    .filter(([a, b]) => cities[a] && cities[b])
    .map(([aIdx, bIdx]) => {
      const a = cities[aIdx].v;
      const b = cities[bIdx].v;
      const d = clamp(a.x * b.x + a.y * b.y + a.z * b.z, -1, 1);
      const omega = Math.acos(d);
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
  const START_LON = 118; // East Asia front-and-center on load

  // Pre-allocated bucket arrays to avoid GC churn every frame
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

  function drawGlobe(tSec, glowEdge) {
    if (glowEdge < -0.1) return;

    const dpr = state.dpr;
    const cw = globeCanvas.width / dpr;
    const ch = globeCanvas.height / dpr;
    if (cw <= 0 || ch <= 0) return;

    // Intro fade & scroll dim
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

    // Geometry: desktop cover anchored to right edge vs portrait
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

    // 2. Sphere body lit from upper right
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

    // 3. Inner shading + 4. Land dots, clipped to sphere disc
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

    // Bucket visible land dots by depth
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
        const px = xs[j];
        const py = ys[j];
        const pr = rs[j];
        globeCtx.moveTo(px + pr, py);
        globeCtx.arc(px, py, pr, 0, Math.PI * 2);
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

    // 6. Raised great-circle cobalt route arcs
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

  function drawTrackedText(ctx, text, cx, y, tracking) {
    ctx.lineJoin = "round";
    ctx.strokeStyle = "rgba(255, 255, 255, 0.88)";
    ctx.lineWidth = 3;
    if (!tracking) {
      ctx.strokeText(text, cx, y);
      ctx.fillText(text, cx, y);
      return;
    }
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

  // =========================================================================
  // 5. HORIZON GLOW TRANSITION & HERO GLITCH-OUT
  // =========================================================================
  function updateHeroAndGlow(scrollY) {
    const vh = state.vh || 1;
    const vw = state.vw || 1;
    const e = (state.hwrapHeight - scrollY) / vh - 0.47;

    // Decelerated edge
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

    // Sticky hero visibility cutoff once fully covered
    if (state.isSticky) {
      hero.style.visibility = e < -0.06 ? "hidden" : "visible";
    } else {
      hero.style.visibility = "visible";
    }

    // Copy fade + rise & stepped headline cobalt-ghost glitch-out
    const k = clamp((0.95 - e) / 0.42);
    if (heroCopy) {
      heroCopy.style.opacity = (1 - k).toFixed(4);
      heroCopy.style.transform = k > 0 ? `translateY(${(-5 * k).toFixed(3)}vh)` : "";
    }

    const navFade = 1 - clamp((0.85 - e) / 0.4);
    if (heroLogo) heroLogo.style.opacity = navFade.toFixed(4);
    if (heroNav) heroNav.style.opacity = navFade.toFixed(4);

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

  // =========================================================================
  // 6. SECTION 3: SCROLL-SCRUBBED 3D AI APP STAGE CANVAS
  // =========================================================================
  function drawStageCanvas(q) {
    const dpr = state.dpr;
    const cw = stageCanvas.width / dpr;
    const ch = stageCanvas.height / dpr;
    if (cw <= 0 || ch <= 0) return;

    const ctx = stageCtx;
    ctx.save();
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    // Rising black band: 82.9% -> finalEdgeRatio (44.8% desktop, 36% mobile) during q 0.56 -> 0.94
    const pull = smoothstep(0.56, 0.94, q);
    const startEdge = state.isHp ? 0.78 : 0.829;
    const edgeRatio = lerp(startEdge, state.finalEdgeRatio, pull);
    const edgeY = ch * edgeRatio;

    // Keep scene background stop synchronized
    sceneEl.style.setProperty("--band-bg-stop", `${(edgeRatio * 100).toFixed(2)}%`);

    // Pure white sky + #111111 ground band
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, cw, edgeY + 1);
    ctx.fillStyle = "#111111";
    ctx.fillRect(0, edgeY, cw, ch - edgeY + 2);

    // Centerpiece scale & position (pulls back cleanly as band rises)
    const isHp = state.isHp;
    const baseUnit = isHp ? Math.min(cw / 420, ch / 640) : Math.min(cw / 1440, ch / 900);
    const zoom = lerp(isHp ? 1.12 : 1.24, 1.0, pull);
    const rigScale = baseUnit * zoom;

    const rigX = isHp ? cw * 0.5 : cw * lerp(0.5, 0.43, pull);
    const rigBaseY = edgeY;

    // Assembly progress (q 0 -> 0.56)
    const assemble1 = smoothstep(0.0, 0.34, q);
    const assemble2 = smoothstep(0.14, 0.48, q);
    const assemble3 = smoothstep(0.28, 0.58, q);
    const clampLeave = smoothstep(0.52, 0.82, q);

    ctx.save();
    ctx.translate(rigX, rigBaseY);

    // Subtle ground contact seam highlight on the #111 band
    const dockW = (isHp ? 248 : 480) * rigScale;
    const dockH = (isHp ? 20 : 28) * rigScale;

    // 1. Overhead gantry / alignment arm descending then retracting top-left (like KV's spreader!)
    if (clampLeave < 0.99) {
      const armOffsetX = -clampLeave * (isHp ? 190 : 380) * rigScale;
      const armOffsetY = -clampLeave * (isHp ? 220 : 340) * rigScale;
      const armY = -(isHp ? 155 : 275) * rigScale + lerp(-35, 0, assemble2) * rigScale + armOffsetY;

      ctx.save();
      ctx.translate(armOffsetX, 0);
      ctx.strokeStyle = "#1a202c";
      ctx.lineWidth = Math.max(1.5, 2.2 * rigScale);

      // Diagonal robotic arm boom entering from top-left
      ctx.beginPath();
      ctx.moveTo(-dockW * 1.15, armY - 190 * rigScale);
      ctx.lineTo(-dockW * 0.24, armY);
      ctx.lineTo(dockW * 0.24, armY);
      ctx.stroke();

      // Cobalt precision joint & vertical drop lines
      ctx.fillStyle = "#2f63ff";
      ctx.beginPath();
      ctx.arc(-dockW * 0.24, armY, 5 * rigScale, 0, Math.PI * 2);
      ctx.fill();

      ctx.strokeStyle = "rgba(47, 99, 255, 0.42)";
      ctx.setLineDash([4 * rigScale, 4 * rigScale]);
      ctx.lineWidth = Math.max(1, 1.2 * rigScale);
      ctx.beginPath();
      ctx.moveTo(-dockW * 0.2, armY + 6 * rigScale);
      ctx.lineTo(-dockW * 0.2, armY + 58 * rigScale);
      ctx.moveTo(dockW * 0.2, armY + 6 * rigScale);
      ctx.lineTo(dockW * 0.2, armY + 58 * rigScale);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.restore();
    }

    // 2. Grounded obsidian hardware pedestal flush on #111 band
    ctx.fillStyle = "#111111";
    roundRect(ctx, -dockW * 0.5, -dockH, dockW, dockH + 4, 8 * rigScale);
    ctx.fill();

    // Brushed metallic plinth trim (darker than #e9e9e9 so giant letters stay behind)
    ctx.fillStyle = "#c8d0de";
    roundRect(ctx, -dockW * 0.46, -dockH - 6 * rigScale, dockW * 0.92, 7 * rigScale, 3 * rigScale);
    ctx.fill();

    // 3. Main Architectural Flagship Device Chassis (dark obsidian + silver aluminum shell)
    const devW = (isHp ? 216 : 420) * rigScale;
    const devH = (isHp ? 128 : 226) * rigScale;
    const devTopY = -dockH - 6 * rigScale - devH;

    // Outer silver aluminum rim (#cdd5e2 < #e9e9e9!)
    ctx.fillStyle = "#cdd5e2";
    roundRect(ctx, -devW * 0.5, devTopY, devW, devH, 16 * rigScale);
    ctx.fill();

    // Dark obsidian screen bezel (#111111)
    const pad = 7 * rigScale;
    ctx.fillStyle = "#111111";
    roundRect(ctx, -devW * 0.5 + pad, devTopY + pad, devW - pad * 2, devH - pad * 2, 11 * rigScale);
    ctx.fill();

    // Subtle deep cobalt screen glow inside chassis
    const scrX = -devW * 0.5 + pad + 4 * rigScale;
    const scrY = devTopY + pad + 4 * rigScale;
    const scrW = devW - (pad + 4 * rigScale) * 2;
    const scrH = devH - (pad + 4 * rigScale) * 2;
    const scrGrad = ctx.createLinearGradient(scrX, scrY, scrX + scrW, scrY + scrH);
    scrGrad.addColorStop(0, "#151a26");
    scrGrad.addColorStop(1, "#0d1220");
    ctx.fillStyle = scrGrad;
    roundRect(ctx, scrX, scrY, scrW, scrH, 8 * rigScale);
    ctx.fill();

    // Fine coordinate grid inside device screen
    ctx.save();
    roundRect(ctx, scrX, scrY, scrW, scrH, 8 * rigScale);
    ctx.clip();

    ctx.strokeStyle = "rgba(169, 188, 255, 0.08)";
    ctx.lineWidth = 1;
    const gStep = Math.max(12, 26 * rigScale);
    for (let gx = scrX + gStep; gx < scrX + scrW; gx += gStep) {
      ctx.beginPath();
      ctx.moveTo(gx, scrY);
      ctx.lineTo(gx, scrY + scrH);
      ctx.stroke();
    }
    for (let gy = scrY + gStep; gy < scrY + scrH; gy += gStep) {
      ctx.beginPath();
      ctx.moveTo(scrX, gy);
      ctx.lineTo(scrX + scrW, gy);
      ctx.stroke();
    }

    // Layer A: App Navigation Sidebar descending into left side of screen
    const a1Y = lerp(-48 * rigScale, 0, assemble1);
    ctx.save();
    ctx.translate(0, a1Y);
    ctx.globalAlpha = lerp(0.45, 1, smoothstep(0.0, 0.25, q));
    const sideW = scrW * 0.26;
    ctx.fillStyle = "#1c2436";
    roundRect(ctx, scrX + 10 * rigScale, scrY + 10 * rigScale, sideW, scrH - 20 * rigScale, 6 * rigScale);
    ctx.fill();
    // Cobalt active app tile inside sidebar
    ctx.fillStyle = "#2f63ff";
    roundRect(ctx, scrX + 18 * rigScale, scrY + 20 * rigScale, sideW - 16 * rigScale, 20 * rigScale, 4 * rigScale);
    ctx.fill();
    // Secondary neutral rows
    ctx.fillStyle = "rgba(255,255,255,0.14)";
    for (let r = 0; r < 3; r++) {
      roundRect(
        ctx,
        scrX + 18 * rigScale,
        scrY + (50 + r * 22) * rigScale,
        (sideW - 16 * rigScale) * (r === 1 ? 0.72 : 0.9),
        10 * rigScale,
        3 * rigScale
      );
      ctx.fill();
    }
    ctx.restore();

    // Layer B: Core AI Canvas & Cobalt Signal Wave assembling into right workspace
    const a2Y = lerp(-76 * rigScale, 0, assemble2);
    ctx.save();
    ctx.translate(0, a2Y);
    ctx.globalAlpha = lerp(0.35, 1, smoothstep(0.08, 0.34, q));
    const mainX = scrX + sideW + 20 * rigScale;
    const mainW = scrW - sideW - 30 * rigScale;
    const mainY = scrY + 10 * rigScale;
    const mainH = scrH - 20 * rigScale;

    ctx.fillStyle = "#171f30";
    roundRect(ctx, mainX, mainY, mainW, mainH, 6 * rigScale);
    ctx.fill();

    // Radiant cobalt prompt waveform curve
    ctx.strokeStyle = "#2f63ff";
    ctx.lineWidth = Math.max(1.6, 2.5 * rigScale);
    ctx.beginPath();
    const waveCy = mainY + mainH * 0.48;
    const wavePts = 28;
    for (let i = 0; i <= wavePts; i++) {
      const f = i / wavePts;
      const wx = mainX + 16 * rigScale + f * (mainW - 32 * rigScale);
      const amp = Math.sin(f * Math.PI) * (mainH * 0.22);
      const wy = waveCy + Math.sin(f * Math.PI * 3.5 + q * 4.5) * amp;
      if (i === 0) ctx.moveTo(wx, wy);
      else ctx.lineTo(wx, wy);
    }
    ctx.stroke();

    // Luminous glowing node on wave
    const nodeX = mainX + mainW * 0.56;
    const nodeY = waveCy - mainH * 0.06;
    ctx.fillStyle = "rgba(47, 99, 255, 0.35)";
    ctx.beginPath();
    ctx.arc(nodeX, nodeY, 12 * rigScale, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#ffffff";
    ctx.beginPath();
    ctx.arc(nodeX, nodeY, 4 * rigScale, 0, Math.PI * 2);
    ctx.fill();

    // Bottom prompt bar inside screen
    ctx.fillStyle = "rgba(255,255,255,0.08)";
    roundRect(ctx, mainX + 14 * rigScale, mainY + mainH - 28 * rigScale, mainW - 28 * rigScale, 16 * rigScale, 8 * rigScale);
    ctx.fill();
    ctx.fillStyle = "#2f63ff";
    ctx.beginPath();
    ctx.arc(mainX + mainW - 24 * rigScale, mainY + mainH - 20 * rigScale, 4.5 * rigScale, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    ctx.restore(); // end screen clip

    // 4. Layer C: Floating Cobalt App Module Companion Card (slotting neatly on the right edge)
    const cardW = (isHp ? 64 : 114) * rigScale;
    const cardH = (isHp ? 84 : 148) * rigScale;
    const cardX = devW * 0.5 - cardW * 0.42;
    const cardTargetY = -dockH - 6 * rigScale - cardH;
    const cardY = cardTargetY + lerp(-110 * rigScale, 0, assemble3);

    ctx.save();
    ctx.globalAlpha = lerp(0.25, 1, smoothstep(0.2, 0.48, q));
    // Silver body (#c5cede < #e9e9e9)
    ctx.fillStyle = "#c5cede";
    roundRect(ctx, cardX, cardY, cardW, cardH, 12 * rigScale);
    ctx.fill();
    // Cobalt face
    ctx.fillStyle = "#2f63ff";
    roundRect(ctx, cardX + 4 * rigScale, cardY + 4 * rigScale, cardW - 8 * rigScale, cardH - 8 * rigScale, 9 * rigScale);
    ctx.fill();
    // Minimal white app emblem inside companion phone
    ctx.strokeStyle = "rgba(255,255,255,0.9)";
    ctx.lineWidth = Math.max(1.2, 1.8 * rigScale);
    const emCx = cardX + cardW * 0.5;
    const emCy = cardY + cardH * 0.42;
    ctx.beginPath();
    ctx.arc(emCx, emCy, 14 * rigScale, 0, Math.PI * 2);
    ctx.stroke();
    ctx.fillStyle = "#ffffff";
    ctx.beginPath();
    ctx.arc(emCx, emCy, 4 * rigScale, 0, Math.PI * 2);
    ctx.fill();
    // Tiny bars below emblem
    ctx.fillStyle = "rgba(255,255,255,0.75)";
    roundRect(ctx, cardX + 16 * rigScale, cardY + cardH * 0.68, cardW - 32 * rigScale, 4.5 * rigScale, 2 * rigScale);
    ctx.fill();
    ctx.fillStyle = "rgba(255,255,255,0.38)";
    roundRect(ctx, cardX + 22 * rigScale, cardY + cardH * 0.77, cardW - 44 * rigScale, 4 * rigScale, 2 * rigScale);
    ctx.fill();
    ctx.restore();

    ctx.restore(); // end rig translate
    ctx.restore(); // end dpr transform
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

  // =========================================================================
  // 7. SECTION 3 SCROLL MAPPING (Strip, Giant Letters, Sweep, Speed Readout)
  // =========================================================================
  function updateAppsScene(scrollY, dtSec) {
    const vh = state.vh || 1;
    const vw = state.vw || 1;
    const relY = scrollY - state.trackTop;

    const targetQ = clamp(relY / (state.A * vh));
    if (reducedMotion || isRecMode) {
      state.stageCurQ = targetQ;
    } else {
      state.stageCurQ += (targetQ - state.stageCurQ) * 0.22;
      if (Math.abs(targetQ - state.stageCurQ) < 0.0005) state.stageCurQ = targetQ;
    }

    // Only redraw stage canvas if section is reasonably near viewport
    if (relY > -vh * 1.5 && relY < (state.A + state.B + 2) * vh) {
      drawStageCanvas(state.stageCurQ);
    }

    // Settled flag (--ph = 1 once device has pulled back onto the dark band)
    const settled = targetQ >= 0.92 ? 1 : 0;
    sceneEl.style.setProperty("--ph", String(settled));

    // Phase B: horizontal strip & giant letters
    const r = clamp((relY - state.A * vh) / Math.max(1, state.B * vh));
    const stripX = vw - r * (state.stripWidth + 0.45 * vw);
    const giantX = vw - r * (state.giantWidth + vw);

    stripEl.style.transform = `translate3d(${stripX.toFixed(1)}px, 0, 0)`;
    giantEl.style.transform = `translate3d(${giantX.toFixed(1)}px, 0, 0)`;

    // Card cobalt-to-white sweep reveal
    for (let i = 0; i < appCards.length; i++) {
      const card = appCards[i];
      const cardLeft = card.getBoundingClientRect().left;
      const s = clamp((0.98 - cardLeft / vw) / 0.3, -0.4, 1.6) * 100;
      card.style.setProperty("--s", `${s.toFixed(1)}%`);
    }

    // Smoothed scroll velocity readout (NN KM/H)
    if (!isRecMode) {
      const dy = Math.abs(scrollY - state.lastScrollY);
      const instant = dtSec > 0 ? Math.min(99, dy / dtSec / 32) : 0;
      state.smoothSpeed += (instant - state.smoothSpeed) * 0.1;
      const displayNum = String(Math.min(99, Math.round(state.smoothSpeed))).padStart(2, "0");
      if (speedEl) {
        speedEl.textContent = `${displayNum} KM/H`;
      }
    }
  }

  // =========================================================================
  // 8. GLITCH DOUBLE-EXPOSURE REVEAL & ENTRANCE TIMELINE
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
      opacity: 0.8,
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

  function playGlitch(el, delayMs, onDone) {
    if (!el) return null;
    if (reducedMotion || typeof el.animate !== "function") {
      el.classList.remove("ent");
      if (onDone) onDone();
      return null;
    }
    const anim = el.animate(GLITCH_KEYFRAMES, {
      duration: 900,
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
        easing: "cubic-bezier(0.2, 0.7, 0.2, 1)",
        fill: "backwards",
      }
    );
    anim.onfinish = () => {
      el.classList.remove("ent");
    };
    return anim;
  }

  function runHeroEntrance() {
    if (reducedMotion) {
      document.querySelectorAll(".ent").forEach((el) => el.classList.remove("ent"));
      state.headlineEntranceDone = true;
      return;
    }

    const navLinks = Array.from(document.querySelectorAll(".vnav a"));
    const overline = document.querySelector(".over");
    const lede = document.getElementById("hero-lede");
    const btns = document.getElementById("hero-btns");
    const heroAnims = [];

    heroAnims.push(playFadeUp(heroLogo, 8, 700, 0));
    navLinks.forEach((link, idx) => heroAnims.push(playFadeUp(link, 8, 700, 70 + idx * 70)));
    heroAnims.push(playFadeUp(overline, 10, 700, 150));

    let finishedLines = 0;
    heroLines.forEach((ln, idx) => {
      heroAnims.push(
        playGlitch(ln, 260 + idx * 130, () => {
          finishedLines++;
          if (finishedLines >= heroLines.length) {
            state.headlineEntranceDone = true;
          }
        })
      );
    });

    heroAnims.push(playFadeUp(lede, 14, 800, 900));
    heroAnims.push(playFadeUp(btns, 14, 800, 1040));

    // 4s failsafe guarantees nothing ever stays invisible or clipped
    window.setTimeout(() => {
      heroAnims.forEach((a) => {
        if (a && a.playState !== "finished") {
          try {
            a.finish();
          } catch (_) {}
        }
      });
      document.querySelectorAll(".ent").forEach((el) => el.classList.remove("ent"));
      root.classList.add("anim-done");
      state.headlineEntranceDone = true;
    }, 4000);
  }

  // =========================================================================
  // 9. SECTION 2 INTERSECTION OBSERVERS (Artwork, Pinned Headline, Articles)
  // =========================================================================
  function setupSection2Observers() {
    const ph = document.getElementById("writing-ph");
    const intro = document.getElementById("writing-intro");
    const bigLines = Array.from(document.querySelectorAll("#writing-heading .ln"));
    const artItems = Array.from(document.querySelectorAll(".art-item"));

    if (reducedMotion || !("IntersectionObserver" in window)) {
      if (ph) ph.classList.add("is-in");
      artItems.forEach((li) => {
        const num = li.querySelector(".art-num");
        if (num && num.dataset.target) num.textContent = num.dataset.target;
        li.style.setProperty("--hl", "1");
      });
      return;
    }

    // Prepare pre-reveal states
    if (intro) intro.style.opacity = "0";
    bigLines.forEach((ln) => (ln.style.opacity = "0"));
    artItems.forEach((li) => {
      li.style.opacity = "0";
      li.style.setProperty("--hl", "0");
    });

    const ioOpts = { threshold: 0, rootMargin: "0px 0px -10% 0px" };

    const revealPh = () => {
      if (!ph || ph.classList.contains("is-in")) return;
      ph.classList.add("is-in");
      if (intro) {
        intro.style.opacity = "";
        playFadeUp(intro, 14, 900, 250);
      }
    };

    const revealHeading = () => {
      if (!heading || heading.dataset.revealed === "1") return;
      heading.dataset.revealed = "1";
      bigLines.forEach((ln, idx) => {
        ln.style.opacity = "";
        playGlitch(ln, idx * 130);
      });
    };

    const revealArticleItem = (li) => {
      if (!li || li.dataset.revealed === "1") return;
      li.dataset.revealed = "1";
      li.style.opacity = "";
      playFadeUp(li, 12, 700, 0);

      li.classList.add("hl-anim");
      requestAnimationFrame(() => {
        li.style.setProperty("--hl", "1");
      });

      const numEl = li.querySelector(".art-num");
      if (numEl) {
        const targetStr = numEl.dataset.target || "01";
        const targetInt = parseInt(targetStr, 10);
        playGlitch(numEl, 60);
        if (!Number.isNaN(targetInt)) {
          const startTs = performance.now() + 60;
          const dur = 850;
          const tickCount = (now) => {
            const p = clamp((now - startTs) / dur);
            const val = Math.round(easeOutCubic(p) * targetInt);
            numEl.textContent = String(val).padStart(2, "0");
            if (p < 1) requestAnimationFrame(tickCount);
            else numEl.textContent = targetStr;
          };
          requestAnimationFrame(tickCount);
        } else {
          numEl.textContent = targetStr;
        }
      }
    };

    // Artwork box + Intro reveal
    if (ph) {
      const phObserver = new IntersectionObserver((entries, obs) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting && entry.boundingClientRect.top > window.innerHeight) return;
          obs.unobserve(entry.target);
          revealPh();
        });
      }, ioOpts);
      phObserver.observe(ph);
      if (ph.getBoundingClientRect().top < window.innerHeight * 0.95) {
        phObserver.unobserve(ph);
        revealPh();
      }
    }

    // Pinned 4-line headline glitch reveal
    const heading = document.getElementById("writing-heading");
    if (heading && bigLines.length) {
      const headObserver = new IntersectionObserver((entries, obs) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting && entry.boundingClientRect.top > window.innerHeight) return;
          obs.unobserve(entry.target);
          revealHeading();
        });
      }, ioOpts);
      headObserver.observe(heading);
      if (heading.getBoundingClientRect().top < window.innerHeight * 0.95) {
        headObserver.unobserve(heading);
        revealHeading();
      }
    }

    // Each article row: fade up + glitch/count index + draw hairline
    const itemObserver = new IntersectionObserver((entries, obs) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting && entry.boundingClientRect.top > window.innerHeight) return;
        obs.unobserve(entry.target);
        revealArticleItem(entry.target);
      });
    }, ioOpts);

    artItems.forEach((li) => {
      itemObserver.observe(li);
      if (li.getBoundingClientRect().top < window.innerHeight * 0.95) {
        itemObserver.unobserve(li);
        revealArticleItem(li);
      }
    });
  }

  // =========================================================================
  // 10. MAIN ANIMATION LOOP & RECORDER MODE
  // =========================================================================
  let startTime = null;

  function renderFrame(now) {
    if (startTime === null) startTime = now;
    const tSec = Math.max(0, (now - startTime) / 1000);
    const dtSec = Math.max(0.001, (now - state.lastTime) / 1000);
    const scrollY = window.scrollY || 0;

    const glowEdge = updateHeroAndGlow(scrollY);
    drawGlobe(tSec, glowEdge);
    updateAppsScene(scrollY, dtSec);

    state.lastScrollY = scrollY;
    state.lastTime = now;

    if (!isRecMode) {
      requestAnimationFrame(renderFrame);
    }
  }

  // Deterministic recorder hook (?rec=1)
  if (isRecMode) {
    window.__recTime = function (_video, t) {
      const progress = clamp((t - 0.44) / (10.56 - 0.44));
      const eased = easeInOutQuad(progress);
      const maxScroll = state.trackTop + (state.A + state.B) * state.vh;
      const targetY = state.trackTop + eased * (maxScroll - state.trackTop);
      const prevY = window.scrollY || 0;
      window.scrollTo(0, targetY);
      const dy = Math.abs(targetY - prevY);
      const spd = String(Math.min(99, Math.round((dy * 60) / 32))).padStart(2, "0");
      if (speedEl) speedEl.textContent = `${spd} KM/H`;
      const glowEdge = updateHeroAndGlow(targetY);
      drawGlobe(t, glowEdge);
      updateAppsScene(targetY, 1 / 60);
      return state.stageCurQ * 4.0;
    };
  }

  // =========================================================================
  // 11. BOOTSTRAP & RESIZE HANDLERS
  // =========================================================================
  let resizeRaf = 0;
  function scheduleLayout() {
    if (resizeRaf) cancelAnimationFrame(resizeRaf);
    resizeRaf = requestAnimationFrame((now) => {
      updateLayout();
      const scrollY = window.scrollY || 0;
      const e = updateHeroAndGlow(scrollY);
      const tSec = startTime === null ? 0 : Math.max(0, (now - startTime) / 1000);
      drawGlobe(tSec, e);
      updateAppsScene(scrollY, 1 / 60);
    });
  }

  updateLayout();
  setupSection2Observers();
  runHeroEntrance();
  requestAnimationFrame(renderFrame);

  // Support direct hash landing after dynamic heights settle
  if (window.location.hash) {
    const hashTarget = document.querySelector(window.location.hash);
    if (hashTarget) {
      requestAnimationFrame(() => {
        updateLayout();
        hashTarget.scrollIntoView({ behavior: "instant" });
      });
    }
  }

  window.addEventListener("resize", scheduleLayout, { passive: true });
  window.addEventListener("orientationchange", scheduleLayout, { passive: true });
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(scheduleLayout);
  }
})();
