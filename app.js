/* Crisp inline SVG flags (consistent across macOS/Windows/Linux, zero external images). */
window.flagSvg = function (code) {
  switch (code) {
    case "JP":
      return '<svg class="flag-svg" viewBox="0 0 18 12" aria-hidden="true"><rect width="18" height="12" fill="#ffffff"/><circle cx="9" cy="6" r="3.4" fill="#bc002d"/></svg>';
    case "US":
      return '<svg class="flag-svg" viewBox="0 0 18 12" aria-hidden="true"><rect width="18" height="12" fill="#b22234"/><rect y="1.7" width="18" height="1.7" fill="#fff"/><rect y="5.1" width="18" height="1.7" fill="#fff"/><rect y="8.5" width="18" height="1.7" fill="#fff"/><rect width="7.8" height="6.8" fill="#3c3b6e"/></svg>';
    case "GB":
      return '<svg class="flag-svg" viewBox="0 0 18 12" aria-hidden="true"><rect width="18" height="12" fill="#012169"/><path d="M0 0l18 12M18 0L0 12" stroke="#fff" stroke-width="2.2"/><path d="M0 0l18 12M18 0L0 12" stroke="#c8102e" stroke-width="1"/><path d="M9 0v12M0 6h18" stroke="#fff" stroke-width="3.2"/><path d="M9 0v12M0 6h18" stroke="#c8102e" stroke-width="1.8"/></svg>';
    case "EU":
      return '<svg class="flag-svg" viewBox="0 0 18 12" aria-hidden="true"><rect width="18" height="12" fill="#003399"/><circle cx="9" cy="6" r="3.2" fill="none" stroke="#ffcc00" stroke-width="1.1" stroke-dasharray="0.9 1.6"/></svg>';
    case "CN":
      return '<svg class="flag-svg" viewBox="0 0 18 12" aria-hidden="true"><rect width="18" height="12" fill="#de2910"/><polygon points="4,2 4.6,3.8 6.5,3.8 5,4.9 5.5,6.7 4,5.6 2.5,6.7 3,4.9 1.5,3.8 3.4,3.8" fill="#ffde00"/></svg>';
    case "KR":
      return '<svg class="flag-svg" viewBox="0 0 18 12" aria-hidden="true"><rect width="18" height="12" fill="#ffffff"/><circle cx="9" cy="6" r="2.8" fill="#cd2e3a"/><path d="M6.2 6a2.8 2.8 0 0 0 5.6 0 1.4 1.4 0 0 0-2.8 0 1.4 1.4 0 0 1-2.8 0z" fill="#0047a0"/></svg>';
    case "AU":
      return '<svg class="flag-svg" viewBox="0 0 18 12" aria-hidden="true"><rect width="18" height="12" fill="#012169"/><rect width="8.5" height="6" fill="#012169"/><path d="M0 0l8.5 6M8.5 0L0 6" stroke="#fff" stroke-width="1.2"/><path d="M4.25 0v6M0 3h8.5" stroke="#c8102e" stroke-width="1.2"/><circle cx="13.5" cy="4" r="0.9" fill="#fff"/><circle cx="15" cy="7.5" r="0.8" fill="#fff"/><circle cx="12.5" cy="8.8" r="0.9" fill="#fff"/></svg>';
    case "DE":
      return '<svg class="flag-svg" viewBox="0 0 18 12" aria-hidden="true"><rect width="18" height="4" fill="#111111"/><rect y="4" width="18" height="4" fill="#dd0000"/><rect y="8" width="18" height="4" fill="#ffce00"/></svg>';
    case "CH":
      return '<svg class="flag-svg" viewBox="0 0 18 12" aria-hidden="true"><rect width="18" height="12" fill="#d52b1e"/><rect x="7.6" y="2.6" width="2.8" height="6.8" fill="#fff"/><rect x="5.6" y="4.6" width="6.8" height="2.8" fill="#fff"/></svg>';
    default:
      return "";
  }
};

(function () {
  const I18N = {
    ja: {
      navIndex: "制作物",
      navProfile: "プロフィール・研究",
      heroTitle: "調べもの・研究のために作った道具。",
      heroLede: "外交史料の公開速報、世界40機関の横断検索MCP、PDF研究ワークベンチ、LLM比較データセットなど、GitHubで公開している制作物をまとめています。",
      catTitle: "制作物目録",
      groupMain: "公文書・国際政治・研究ツール",
      groupOther: "その他のツール・市場検証",
      catAll: "すべて",
      catArchives: "公文書・史料",
      catAi: "AI・研究",
      catMacro: "市場",
      catTools: "ユーティリティ",
      clearFilter: "解除",
      regionPrefix: "対象国で絞り込み中：",
      thNo: "No.",
      thWork: "制作物",
      thCountries: "対象国・地域",
      thSummary: "内容",
      thLinks: "リンク",
      footerNote: "公開ソフトウェア・データセット目録",
      dOverview: "概要",
      dWhy: "背景・設計",
      dScope: "収録範囲",
      dStack: "技術構成",
      dMeta: "情報",
      dOpenRepo: "GitHub ↗",
      dOpenLive: "公開サイト ↗",
      dRegion: "対象国・地域",
      dYear: "年",
      dStatus: "状態",
      dCategory: "分類",
      noMatch: "条件に一致する制作物はありません。",
    },
    en: {
      navIndex: "Works",
      navProfile: "Profile & Research",
      heroTitle: "Tools & datasets I've built.",
      heroLede: "An index of tools and datasets on GitHub covering diplomatic archive trackers, a 40-institution MCP server, a local PDF workbench, and multilingual LLM benchmarks.",
      catTitle: "Index of Works",
      groupMain: "Archives, Geopolitics & Research",
      groupOther: "Other Tools & Markets",
      catAll: "All",
      catArchives: "Archives",
      catAi: "AI & Research",
      catMacro: "Markets",
      catTools: "Utilities",
      clearFilter: "Clear",
      regionPrefix: "Filtered by region: ",
      thNo: "No.",
      thWork: "Work",
      thCountries: "Coverage",
      thSummary: "What it does",
      thLinks: "Links",
      footerNote: "Public software & datasets index",
      dOverview: "Overview",
      dWhy: "Why it exists",
      dScope: "Scope",
      dStack: "Stack",
      dMeta: "Details",
      dOpenRepo: "GitHub ↗",
      dOpenLive: "Live site ↗",
      dRegion: "Coverage",
      dYear: "Year",
      dStatus: "Status",
      dCategory: "Category",
      noMatch: "No works match this filter.",
    },
  };

  const REGION_NAME = {
    ja: { US: "米国", GB: "英国", JP: "日本", EU: "欧州", CN: "中国", KR: "韓国", AU: "豪州", DE: "独", CH: "瑞" },
    en: { US: "US", GB: "UK", JP: "Japan", EU: "Europe", CN: "China", KR: "Korea", AU: "Australia", DE: "Germany", CH: "Switzerland" },
  };

  const REGION_SHORT = {
    ja: { US: "米", GB: "英", JP: "日", EU: "欧", CN: "中", KR: "韓", AU: "豪", DE: "独", CH: "瑞" },
    en: { US: "US", GB: "UK", JP: "JP", EU: "EU", CN: "CN", KR: "KR", AU: "AU", DE: "DE", CH: "CH" },
  };

  const CAT_LABEL = {
    ja: { archives: "公文書・史料", ai: "AI・研究", macro: "市場", tools: "ユーティリティ" },
    en: { archives: "Archives", ai: "AI & Research", macro: "Markets", tools: "Utilities" },
  };

  const state = {
    lang: localStorage.getItem("pf_lang") === "en" ? "en" : "ja",
    category: "all",
    region: null,
  };

  function tr() { return I18N[state.lang]; }
  function esc(val) {
    return String(val ?? "").replace(/[&<>"']/g, (c) => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
    }[c]));
  }
  function safeHref(url) {
    return /^https?:\/\//i.test(String(url || "").trim()) ? esc(url) : "#";
  }

  function renderCountryStrip() {
    const strip = document.getElementById("heroCountries");
    const order = ["JP", "US", "GB", "KR", "AU", "DE", "CH", "EU", "CN"];
    strip.innerHTML = order.map((code) => `
      <button type="button" class="country-chip ${state.region === code ? "active" : ""}" data-region="${code}">
        ${window.flagSvg(code)}<span>${esc(REGION_NAME[state.lang][code])}</span>
      </button>
    `).join("");
    strip.querySelectorAll(".country-chip").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (window.setGlobeRegion) window.setGlobeRegion(btn.dataset.region);
      });
    });
  }

  function renderFlags(regions) {
    return (regions || []).map((code) => `
      <span class="flag-pair" title="${esc(REGION_NAME[state.lang][code] || code)}">
        ${window.flagSvg(code)}<span>${esc(REGION_SHORT[state.lang][code] || code)}</span>
      </span>
    `).join("");
  }

  function applyLang() {
    const t = tr();
    document.documentElement.lang = state.lang;
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const k = el.dataset.i18n;
      if (t[k] !== undefined) el.textContent = t[k];
    });
    document.querySelectorAll(".lang-btn").forEach((b) => {
      b.classList.toggle("active", b.dataset.lang === state.lang);
    });
    renderCountryStrip();
    renderCatalogue();
  }

  function renderCatalogue() {
    const t = tr();
    const container = document.getElementById("catalogueGroups");
    const regionBar = document.getElementById("activeRegionBar");

    if (state.region) {
      regionBar.hidden = false;
      document.getElementById("activeRegionLabel").innerHTML =
        `${esc(t.regionPrefix)}${window.flagSvg(state.region)} ${esc(REGION_NAME[state.lang][state.region] || state.region)}`;
    } else {
      regionBar.hidden = true;
    }

    const filtered = (window.WORKS || []).filter((w) => {
      if (state.category !== "all" && w.category !== state.category) return false;
      if (state.region && !(w.regions || []).includes(state.region)) return false;
      return true;
    });

    const titleEl = document.querySelector(".section-title");
    if (titleEl) {
      titleEl.textContent = state.lang === "ja"
        ? `制作物目録（${filtered.length}件）`
        : `Index of Works (${filtered.length})`;
    }

    if (filtered.length === 0) {
      container.innerHTML = `<div style="padding:28px 8px;color:var(--muted);">${esc(t.noMatch)}</div>`;
      return;
    }

    const groups = [
      { key: "main", label: t.groupMain, items: filtered.filter((w) => w.group === "main") },
      { key: "other", label: t.groupOther, items: filtered.filter((w) => w.group === "other") },
    ].filter((g) => g.items.length > 0);

    const headHtml = `
      <div class="ledger-head" aria-hidden="true">
        <span>${esc(t.thNo)}</span>
        <span>${esc(t.thWork)}</span>
        <span>${esc(t.thCountries)}</span>
        <span>${esc(t.thSummary)}</span>
        <span style="text-align:right;">${esc(t.thLinks)}</span>
      </div>`;

    container.innerHTML = groups.map((g) => `
      <div class="group-block">
        <h3 class="group-title">
          <span>${esc(g.label)}</span>
          <span class="group-count">${g.items.length}${state.lang === "ja" ? "件" : ""}</span>
        </h3>
        ${headHtml}
        <div class="catalogue-ledger" role="list">
          ${g.items.map((w) => `
            <article class="work-row" role="listitem" data-id="${esc(w.id)}" tabindex="0">
              <span class="call-no">${esc(w.callNo.replace("CAT. ", ""))}</span>
              <div class="work-title-group">
                <h3 class="work-title">${esc(state.lang === "ja" ? w.titleJa : w.titleEn)}</h3>
                <span class="work-slug">${esc(w.id)}</span>
              </div>
              <div class="work-flags">${renderFlags(w.regions)}</div>
              <p class="work-desc">${esc(state.lang === "ja" ? w.oneLinerJa : w.oneLinerEn)}</p>
              <div class="work-links" onclick="event.stopPropagation()">
                ${w.live ? `<a href="${safeHref(w.live)}" target="_blank" rel="noopener noreferrer">Live</a>` : ""}
                <a href="${safeHref(w.repo)}" target="_blank" rel="noopener noreferrer">GitHub</a>
              </div>
            </article>
          `).join("")}
        </div>
      </div>
    `).join("");

    container.querySelectorAll(".work-row").forEach((row) => {
      const open = () => openDrawer(row.dataset.id);
      row.addEventListener("click", open);
      row.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") { e.preventDefault(); open(); }
      });
    });
  }

  function openDrawer(id) {
    const w = (window.WORKS || []).find((item) => item.id === id);
    if (!w) return;
    const t = tr();
    document.getElementById("drawerCallNo").textContent = `${w.callNo} / ${CAT_LABEL[state.lang][w.category] || w.category}`;
    document.getElementById("drawerBody").innerHTML = `
      <h2 id="drawerTitle" class="drawer-title">${esc(state.lang === "ja" ? w.titleJa : w.titleEn)}</h2>
      <p class="drawer-subtitle">${esc(w.id)}</p>
      ${w.preview ? `<img class="drawer-preview" src="${esc(w.preview)}" alt="${esc(state.lang === "ja" ? w.titleJa : w.titleEn)} preview" loading="lazy">` : ""}
      <div class="drawer-actions">
        ${w.live ? `<a class="btn-solid" href="${safeHref(w.live)}" target="_blank" rel="noopener noreferrer">${esc(t.dOpenLive)}</a>` : ""}
        ${w.digitization ? `<a class="btn-ghost" href="${safeHref(w.digitization)}" target="_blank" rel="noopener noreferrer">${state.lang === "ja" ? "電子化状況" : "Digitization"} ↗</a>` : ""}
        <a class="btn-ghost" href="${safeHref(w.repo)}" target="_blank" rel="noopener noreferrer">${esc(t.dOpenRepo)}</a>
      </div>
      <div class="drawer-section">
        <h4>${esc(t.dRegion)}</h4>
        <div class="work-flags" style="font-size:13px;">
          ${(w.regions || []).map((c) => `<span class="flag-pair">${window.flagSvg(c)}<span>${esc(REGION_NAME[state.lang][c] || c)}</span></span>`).join("")}
        </div>
      </div>
      <div class="drawer-section">
        <h4>${esc(t.dOverview)}</h4>
        <p>${esc(state.lang === "ja" ? w.oneLinerJa : w.oneLinerEn)}</p>
      </div>
      <div class="drawer-section">
        <h4>${esc(t.dWhy)}</h4>
        <p>${esc(state.lang === "ja" ? w.problemJa : w.problemEn)}</p>
      </div>
      <div class="drawer-section">
        <h4>${esc(t.dScope)}</h4>
        <p>${esc(state.lang === "ja" ? w.scopeJa : w.scopeEn)}</p>
      </div>
      <div class="drawer-section">
        <h4>${esc(t.dStack)}</h4>
        <div class="stack-list">${w.stack.map((s) => `<span class="stack-tag">${esc(s)}</span>`).join("")}</div>
      </div>
      <div class="drawer-section">
        <h4>${esc(t.dMeta)}</h4>
        <dl class="kv-table">
          <dt>${esc(t.dCategory)}</dt><dd>${esc(CAT_LABEL[state.lang][w.category] || w.category)}</dd>
          <dt>${esc(t.dStatus)}</dt><dd>${esc(state.lang === "ja" ? w.statusJa : w.statusEn)}</dd>
          <dt>${esc(t.dYear)}</dt><dd>${esc(w.year)}</dd>
        </dl>
      </div>
    `;
    document.getElementById("drawerBackdrop").hidden = false;
  }

  function closeDrawer() {
    document.getElementById("drawerBackdrop").hidden = true;
  }

  function openProfileDrawer() {
    const p = window.PROFILE;
    if (!p) return;
    const data = p[state.lang] || p.ja;
    document.getElementById("profileHandle").textContent = p.handle || "ACHIINA";
    document.getElementById("profileBody").innerHTML = `
      <h2 id="profileHeading" class="drawer-title">${esc(data.heading)}</h2>
      <p class="drawer-subtitle">${esc(data.role)}</p>
      <div class="drawer-section">
        <p>${esc(data.bio)}</p>
      </div>
      <div class="drawer-section">
        <h4>${esc(data.researchTitle)}</h4>
        <ul class="profile-list">
          ${(data.researchItems || []).map((item) => `<li>${esc(item)}</li>`).join("")}
        </ul>
      </div>
      <div class="drawer-section">
        <h4>${esc(data.notesTitle)}</h4>
        <p>${esc(data.notes)}</p>
      </div>
      <div class="drawer-section">
        <h4>${esc(data.linksTitle)}</h4>
        <div class="drawer-actions" style="margin:8px 0 0;">
          ${(data.links || []).map((l) => `<a class="btn-ghost" href="${safeHref(l.url)}" target="_blank" rel="noopener noreferrer">${esc(l.label)} ↗</a>`).join("")}
        </div>
      </div>
    `;
    const backdrop = document.getElementById("profileBackdrop");
    backdrop.hidden = false;
    requestAnimationFrame(() => {
      requestAnimationFrame(() => backdrop.classList.add("open"));
    });
  }

  function closeProfileDrawer() {
    const backdrop = document.getElementById("profileBackdrop");
    if (backdrop.hidden) return;
    backdrop.classList.remove("open");
    setTimeout(() => {
      if (!backdrop.classList.contains("open")) backdrop.hidden = true;
    }, 320);
  }

  window.onGlobeRegionChange = function (regionId) {
    state.region = regionId;
    renderCountryStrip();
    renderCatalogue();
  };

  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.lang = btn.dataset.lang;
      localStorage.setItem("pf_lang", state.lang);
      applyLang();
    });
  });

  document.querySelectorAll(".filter-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".filter-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      state.category = btn.dataset.cat;
      renderCatalogue();
    });
  });

  document.getElementById("clearRegionBtn").addEventListener("click", () => {
    state.region = null;
    if (window.clearGlobeRegion) window.clearGlobeRegion();
    renderCountryStrip();
    renderCatalogue();
  });

  document.getElementById("drawerClose").addEventListener("click", closeDrawer);
  const profileBtn = document.getElementById("openProfileBtn");
  if (profileBtn) profileBtn.addEventListener("click", openProfileDrawer);
  const profileBookmark = document.getElementById("profileBookmark");
  if (profileBookmark) profileBookmark.addEventListener("click", openProfileDrawer);
  const profileClose = document.getElementById("profileClose");
  if (profileClose) profileClose.addEventListener("click", closeProfileDrawer);
  const profileBackdrop = document.getElementById("profileBackdrop");
  if (profileBackdrop) profileBackdrop.addEventListener("click", (e) => {
    if (e.target.id === "profileBackdrop") closeProfileDrawer();
  });
  document.getElementById("drawerBackdrop").addEventListener("click", (e) => {
    if (e.target.id === "drawerBackdrop") closeDrawer();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeDrawer();
      closeProfileDrawer();
    }
  });

  applyLang();
})();
