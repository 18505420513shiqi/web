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

  function makeWorkCoverSvg(idx, code) {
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

  function renderHomePreviews() {
    // 2 selected work preview cards on Home
    const workGrid = document.getElementById("home-work-grid");
    if (workGrid && Array.isArray(CONTENT.apps)) {
      workGrid.innerHTML = "";
      CONTENT.apps.slice(0, 2).forEach((app, idx) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "work-card";
        const name = Array.isArray(app.titleLines) ? app.titleLines.join(" · ") : app.code;
        btn.innerHTML = `
          <div class="work-cover">${makeWorkCoverSvg(idx, app.code || `APP 0${idx + 1}`)}</div>
          <div class="work-body">
            <div class="work-meta">
              <span>${escapeHtml(app.platform || "APP")}</span>
              <span>${escapeHtml(app.cta || "即将上线")} ↗</span>
            </div>
            <h3 class="work-name">${escapeHtml(name)}</h3>
            <p class="work-desc">${escapeHtml(app.summary || "")}</p>
          </div>
        `;
        btn.addEventListener("click", () => openApp(app));
        workGrid.appendChild(btn);
      });
    }

    // 3 selected article preview cards on Home
    const wrGrid = document.getElementById("home-writing-grid");
    if (wrGrid && Array.isArray(CONTENT.articles)) {
      wrGrid.innerHTML = "";
      CONTENT.articles.slice(0, 3).forEach((art, idx) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "wp-card";
        btn.innerHTML = `
          <div class="wp-top">
            <span class="wp-idx">${escapeHtml(art.index || String(idx + 1).padStart(2, "0"))}</span>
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
    if (!wrap || !Array.isArray(CONTENT.articles)) return;
    const cats = ["ALL"];
    CONTENT.articles.forEach((a) => {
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
        wrap.querySelectorAll(".filter-chip").forEach((c) => c.classList.remove("is-active"));
        btn.classList.add("is-active");
        renderArticles();
      });
      wrap.appendChild(btn);
    });
  }

  function renderArticles() {
    const list = document.getElementById("articles-list");
    if (!list || !Array.isArray(CONTENT.articles)) return;
    list.innerHTML = "";

    const items =
      activeArticleCategory === "ALL"
        ? CONTENT.articles
        : CONTENT.articles.filter((a) => a.category === activeArticleCategory);

    items.forEach((art, idx) => {
      const li = document.createElement("li");
      li.className = "art-item";
      const isLive = art.status === "published";
      const numStr = art.index || String(idx + 1).padStart(2, "0");

      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "art-btn";
      btn.innerHTML = `
        <span class="art-num">${escapeHtml(numStr)}</span>
        <span class="art-main">
          <span class="art-meta">
            <span>${escapeHtml(art.category || "NOTE")}</span>
            <span class="art-badge ${isLive ? "is-live" : ""}">${isLive ? "已发布" : "预留位"}</span>
            <span>${escapeHtml(art.date || "")}</span>
          </span>
          <span class="art-title">${escapeHtml(art.title)}</span>
          <span class="art-summary">${escapeHtml(art.summary)}</span>
        </span>
        <span class="art-arrow" aria-hidden="true">↗</span>
      `;
      btn.addEventListener("click", () => openArticle(art));
      li.appendChild(btn);
      list.appendChild(li);
    });
  }

  function renderApps() {
    const container = document.getElementById("apps-cards");
    if (!container || !Array.isArray(CONTENT.apps)) return;
    container.innerHTML = "";

    CONTENT.apps.forEach((app) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "app-card";
      const iconSvg = ICON_SVGS[app.icon] || ICON_SVGS.phone;
      const lines = Array.isArray(app.titleLines) ? app.titleLines : [app.code || "APP", app.title || ""];
      btn.innerHTML = `
        <span class="app-icon" aria-hidden="true">${iconSvg}</span>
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
  // 3. MODAL / READER DRAWER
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
    if (lastFocused && typeof lastFocused.focus === "function") lastFocused.focus();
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
          : `<button type="button" class="btn btn-out" id="modal-ok-btn">返回浏览</button>`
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
    if (e.key === "Escape" && modalBackdrop.classList.contains("is-open")) hideModal();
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
  const VALID_VIEWS = ["home", "writing", "projects", "about"];
  const routeBar = document.getElementById("route-bar");
  const navTabs = Array.from(document.querySelectorAll(".topnav .nav-tab"));
  const pageViews = {
    home: document.getElementById("view-home"),
    writing: document.getElementById("view-writing"),
    projects: document.getElementById("view-projects"),
    about: document.getElementById("view-about"),
  };

  let currentView = "home";
  let hasInitialAnimated = false;

  function parseHashRoute() {
    const raw = (window.location.hash || "").replace(/^#/, "").toLowerCase();
    if (raw === "apps") return "projects";
    if (raw === "top" || raw === "") return "home";
    return VALID_VIEWS.includes(raw) ? raw : "home";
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

    navTabs.forEach((tab) => {
      const isNow = tab.dataset.route === next;
      tab.classList.toggle("is-active", isNow);
      if (isNow) tab.setAttribute("aria-current", "page");
      else tab.removeAttribute("aria-current");
    });

    const titleMap = {
      home: "马廷昊-持续进化的AIPM",
      writing: "文章 · 马廷昊-持续进化的AIPM",
      projects: "项目 · 马廷昊-持续进化的AIPM",
      about: "关于我 · 马廷昊-持续进化的AIPM",
    };
    document.title = titleMap[next] || "马廷昊-持续进化的AIPM";

    if (updateHash && window.location.hash !== `#${next}`) {
      if (window.history && window.history.pushState) {
        window.history.pushState({ view: next }, "", `#${next}`);
      } else {
        window.location.hash = `#${next}`;
      }
    }

    window.scrollTo(0, 0);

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

  window.addEventListener("hashchange", () => switchView(parseHashRoute(), false));
  window.addEventListener("popstate", () => switchView(parseHashRoute(), false));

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

  const initialView = parseHashRoute();
  switchView(initialView, false);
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
