(() => {
  "use strict";

  const config = window.BEVAL_SITE || {};
  const apps = Array.isArray(window.BEVAL_APPS) ? window.BEVAL_APPS : [];
  const brandName = config.name || "Beval Games";

  const escapeHtml = (value) => String(value ?? "").replace(/[&<>"']/g, (char) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  }[char]));

  const safeExternalUrl = (value) => {
    if (!value || typeof value !== "string") return "";
    try {
      const url = new URL(value, window.location.href);
      return ["http:", "https:"].includes(url.protocol) ? url.href : "";
    } catch {
      return "";
    }
  };

  const safeRichLinkUrl = (value) => {
    if (typeof value !== "string" || !value.trim()) return "";
    const href = value.trim();
    try {
      const url = new URL(href, window.location.href);
      return ["http:", "https:", "mailto:"].includes(url.protocol) ? url.href : "";
    } catch {
      return "";
    }
  };

  const renderInlineContent = (content) => {
    if (Array.isArray(content)) return content.map(renderInlineContent).join("");
    if (content && typeof content === "object") {
      const text = escapeHtml(content.text ?? "");
      const href = safeRichLinkUrl(content.href);
      const classes = ["rich-text-link", content.accent ? "text-accent" : ""].filter(Boolean).join(" ");

      if (href) {
        const opensNewTab = /^https?:\/\//i.test(String(content.href).trim());
        return `<a class="${classes}" href="${escapeHtml(href)}"${opensNewTab ? ' target="_blank" rel="noopener noreferrer"' : ""}>${text}</a>`;
      }

      return content.accent ? `<span class="text-accent">${text}</span>` : text;
    }
    return escapeHtml(content);
  };

  const appPrivacyUrl = (app) => `privacy.html?app=${encodeURIComponent(app.id)}`;
  const appTermsUrl = (app) => `terms.html?app=${encodeURIComponent(app.id)}`;

  function applyBrandSettings() {
    const root = document.documentElement;
    if (config.accent) root.style.setProperty("--accent", config.accent);
    if (config.accentStrong) root.style.setProperty("--accent-strong", config.accentStrong);
    document.querySelectorAll("[data-brand-name]").forEach((node) => {
      node.textContent = brandName;
    });
  }

  function renderHeader() {
    const host = document.getElementById("site-header");
    if (!host) return;

    const logo = config.logo
      ? `<img class="brand-logo" src="${escapeHtml(config.logo)}" alt="${escapeHtml(brandName)}">`
      : `<span class="brand-symbol" aria-hidden="true"><span></span><span></span><span></span></span><span class="brand-wordmark">${escapeHtml(brandName)}</span>`;

    host.innerHTML = `
      <header class="site-header">
        <div class="header-inner shell">
          <a class="brand" href="index.html" aria-label="${escapeHtml(brandName)} home">${logo}</a>
          <button class="menu-toggle" type="button" aria-label="Open navigation" aria-expanded="false" aria-controls="main-navigation"><span></span><span></span></button>
          <nav class="main-navigation" id="main-navigation" aria-label="Main navigation">
            <a href="index.html#apps" data-nav="home">Apps</a>
            <a href="privacy.html" data-nav="privacy">Privacy Policies</a>
            <a href="terms.html" data-nav="terms">Terms of Service</a>
          </nav>
        </div>
      </header>`;

    const page = document.body.dataset.legalType || document.body.dataset.page;
    const active = page === "privacy" || page === "terms" ? page : "home";
    host.querySelector(`[data-nav="${active}"]`)?.classList.add("is-active");

    const toggle = host.querySelector(".menu-toggle");
    const nav = host.querySelector(".main-navigation");
    toggle?.addEventListener("click", () => {
      const isOpen = toggle.getAttribute("aria-expanded") === "true";
      toggle.setAttribute("aria-expanded", String(!isOpen));
      toggle.setAttribute("aria-label", isOpen ? "Open navigation" : "Close navigation");
      nav.classList.toggle("is-open", !isOpen);
    });
  }

  function renderFooter() {
    const host = document.getElementById("site-footer");
    if (!host) return;
    const year = new Date().getFullYear();
    host.innerHTML = `
      <footer class="site-footer">
        <div class="shell footer-inner">
          <a class="footer-brand" href="index.html"><img class="brand-footer-logo" src="${escapeHtml(config.logo)}" alt="${escapeHtml(brandName)}"></a>
          <div class="footer-links">
            <a href="privacy.html">Privacy Policies</a>
            <a href="terms.html">Terms of Service</a>
          </div>
          <p class="copyright">© ${year} ${escapeHtml(brandName)}. All rights reserved.</p>
        </div>
      </footer>`;
  }

  function renderAppCard(app, index) {
    const image = app.image || "assets/images/app-placeholder.svg";
    const playUrl = safeExternalUrl(app.playUrl);
    const playButton = playUrl
      ? `<a class="button button-primary app-play" href="${escapeHtml(playUrl)}" target="_blank" rel="noopener noreferrer">Google Play <span aria-hidden="true">↗</span></a>`
      : `<span class="button button-disabled app-play" aria-disabled="true">Google Play link not set</span>`;

    return `
      <article class="app-card" data-app-index="${index}">
        <div class="app-image-wrap">
          <img class="app-image" src="${escapeHtml(image)}" alt="${escapeHtml(app.name || "App preview")}" loading="lazy">
          <span class="app-image-index">${String(index + 1).padStart(2, "0")}</span>
        </div>
        <div class="app-card-content">
          <h3>${escapeHtml(app.name || "Untitled app")}</h3>
          <p>${escapeHtml(app.description || "")}</p>
          <div class="app-card-actions">
            ${playButton}
            <div class="app-legal-links">
              <a href="${appPrivacyUrl(app)}">Privacy Policy</a>
              <a href="${appTermsUrl(app)}">Terms</a>
            </div>
          </div>
        </div>
      </article>`;
  }

  function renderHome() {
    const track = document.getElementById("apps-track");
    if (!track) return;

    if (apps.length === 0) {
      track.innerHTML = `<div class="empty-state"><span class="empty-state-icon">＋</span><h3>Your apps will appear here</h3><p>Add your first app in <code>assets/js/data.js</code>.</p></div>`;
      document.getElementById("carousel-controls")?.setAttribute("hidden", "");
      return;
    }

    track.innerHTML = apps.map(renderAppCard).join("");
    const viewport = document.getElementById("apps-viewport");
    const controls = document.getElementById("carousel-controls");
    const dots = document.getElementById("carousel-dots");
    if (!viewport || !controls || !dots) return;

    if (apps.length > 1) {
      controls.hidden = false;
      dots.innerHTML = apps.map((app, index) => `<button class="carousel-dot${index === 0 ? " is-active" : ""}" type="button" data-dot-index="${index}" aria-label="Go to ${escapeHtml(app.name || `app ${index + 1}`)}" aria-current="${index === 0 ? "true" : "false"}"></button>`).join("");
    } else {
      controls.hidden = true;
      dots.innerHTML = "";
    }

    const cards = Array.from(track.querySelectorAll(".app-card"));
    let activeIndex = 0;

    const goTo = (index) => {
      const nextIndex = Math.max(0, Math.min(cards.length - 1, index));
      viewport.scrollTo({ left: (cards[nextIndex]?.offsetLeft || 0) - (cards[0]?.offsetLeft || 0), behavior: "smooth" });
      activeIndex = nextIndex;
      updateDots();
    };

    const updateDots = () => {
      dots.querySelectorAll(".carousel-dot").forEach((dot, index) => {
        const active = index === activeIndex;
        dot.classList.toggle("is-active", active);
        dot.setAttribute("aria-current", String(active));
      });
    };

    document.getElementById("carousel-prev")?.addEventListener("click", () => goTo(activeIndex - 1));
    document.getElementById("carousel-next")?.addEventListener("click", () => goTo(activeIndex + 1));
    dots.addEventListener("click", (event) => {
      const dot = event.target.closest("[data-dot-index]");
      if (dot) goTo(Number(dot.dataset.dotIndex));
    });

    let scrollFrame = null;
    viewport.addEventListener("scroll", () => {
      if (scrollFrame) cancelAnimationFrame(scrollFrame);
      scrollFrame = requestAnimationFrame(() => {
        const position = viewport.scrollLeft;
        let closestIndex = 0;
        let closestDistance = Infinity;
        cards.forEach((card, index) => {
          const distance = Math.abs((card.offsetLeft - (cards[0]?.offsetLeft || 0)) - position);
          if (distance < closestDistance) {
            closestDistance = distance;
            closestIndex = index;
          }
        });
        activeIndex = closestIndex;
        updateDots();
      });
    }, { passive: true });
  }

  function renderAppList(type) {
    if (apps.length === 0) {
      return `<div class="empty-state"><span class="empty-state-icon">＋</span><h2>No apps added yet</h2><p>Add an app in <code>assets/js/data.js</code> to publish its ${type === "privacy" ? "privacy policy" : "terms of service"} page.</p></div>`;
    }

    const title = type === "privacy" ? "Privacy Policies" : "Terms of Service";
    const description = type === "privacy"
      ? "Choose an app to read the privacy policy that applies to it. Each app has its own policy."
      : "Choose an app to read the terms that apply to its use.";

    return `
      <div class="legal-intro-block">
        <span class="eyebrow">${type === "privacy" ? "YOUR PRIVACY MATTERS" : "USING OUR APPS"}</span>
        <h1>${title}</h1>
        <p class="legal-lead">${description}</p>
      </div>
      <div class="legal-app-list">
        ${apps.map((app) => `
          <a class="legal-app-row" href="${type === "privacy" ? appPrivacyUrl(app) : appTermsUrl(app)}">
            <span class="legal-app-avatar"><img src="${escapeHtml(app.image || "assets/images/app-placeholder.svg")}" alt="" loading="lazy"></span>
            <span class="legal-app-info"><strong>${escapeHtml(app.name || "Untitled app")}</strong><span>${escapeHtml(app.description || "")}</span></span>
            <span class="legal-app-arrow" aria-hidden="true">↗</span>
          </a>`).join("")}
      </div>`;
  }

  function renderSection(section, index) {
    const id = section.id || `section-${index + 1}`;
    
    const content = Array.isArray(section.content)
      ? section.content.map((block) => {
          if (block.type === "paragraph") {
            return `<p>${renderInlineContent(block.text ?? "")}</p>`;
          }
        
          if (block.type === "list") {
            const items = Array.isArray(block.items) ? block.items : [];
          
            return items.length
              ? `<ul>${items.map((item) => `<li>${renderInlineContent(item)}</li>`).join("")}</ul>`
              : "";
          }
        
          return "";
        }).join("")
      : [
          ...(Array.isArray(section.paragraphs)
            ? section.paragraphs.map((paragraph) => `<p>${renderInlineContent(paragraph)}</p>`)
            : []),
          ...(Array.isArray(section.items) && section.items.length
            ? [`<ul>${section.items.map((item) => `<li>${renderInlineContent(item)}</li>`).join("")}</ul>`]
            : [])
        ].join("");
      
    return `
      <section class="policy-section" id="${escapeHtml(id)}">
        <h2>${escapeHtml(section.title || `Section ${index + 1}`)}</h2>
        ${content}
      </section>`;
  }

  function renderLegalDetail(type, app) {
    const isPrivacy = type === "privacy";
    const pageTitle = isPrivacy ? "Privacy Policy" : "Terms of Service";
    const policy = app[type] || (isPrivacy ? window.BEVAL_DEFAULTS?.privacy : window.BEVAL_DEFAULTS?.terms) || {};
    const sections = Array.isArray(policy.sections) ? policy.sections : [];
    const breadcrumbs = `
      <div class="breadcrumbs">
        <a href="index.html">Home</a><span>/</span>
        <a href="${isPrivacy ? "privacy.html" : "terms.html"}">${isPrivacy ? "Privacy Policies" : "Terms of Service"}</a><span>/</span>
        <span>${escapeHtml(app.name || "App")}</span>
      </div>`;

    const draftNotice = policy.isDraft === false ? "" : `
      <div class="draft-notice"><span class="draft-notice-icon">!</span><p><strong>Draft notice:</strong> Please verify that this document accurately describes the app, its data practices, integrated SDKs, and applicable requirements before publishing.</p></div>`;

    return `
      ${breadcrumbs}
      <div class="legal-detail-heading">
        <span class="eyebrow">${isPrivacy ? "PRIVACY & DATA" : "LEGAL INFORMATION"}</span>
        <h1>${pageTitle}</h1>
        <p class="legal-app-name">For <strong>${escapeHtml(app.name || "Untitled app")}</strong></p>
        <p class="last-updated">Last updated: ${escapeHtml(policy.updated || "Not specified")}</p>
      </div>
      ${draftNotice}
      <div class="policy-body">
        <p class="policy-intro">${renderInlineContent(policy.intro || "")}</p>
        ${isPrivacy ? `
          <nav class="contents-box" aria-label="Contents">
            <h2>Contents</h2>
            <ol>${sections.map((section, index) => `<li><a href="#${escapeHtml(section.id || `section-${index + 1}`)}">${escapeHtml(section.title || `Section ${index + 1}`)}</a></li>`).join("")}</ol>
          </nav>` : ""}
        <div class="policy-sections">${sections.map(renderSection).join("")}</div>
        <a class="back-to-top" href="#top">Back to top ↑</a>
      </div>`;
  }

  function renderLegalPage() {
    const host = document.getElementById("legal-content");
    if (!host) return;
    const type = document.body.dataset.legalType === "terms" ? "terms" : "privacy";
    const appId = new URLSearchParams(window.location.search).get("app");
    const app = appId ? apps.find((item) => item.id === appId) : null;

    if (appId && !app) {
      host.innerHTML = `
        <div class="not-found">
          <span class="eyebrow">404 — NOT FOUND</span>
          <h1>We couldn't find that app.</h1>
          <p>It may have been renamed or removed from the app list.</p>
          <a class="button button-primary" href="${type === "privacy" ? "privacy.html" : "terms.html"}">View all ${type === "privacy" ? "privacy policies" : "terms"}</a>
        </div>`;
      return;
    }

    host.innerHTML = app ? renderLegalDetail(type, app) : renderAppList(type);
    document.title = app
      ? `${type === "privacy" ? "Privacy Policy" : "Terms of Service"} — ${app.name} | ${brandName}`
      : `${type === "privacy" ? "Privacy Policies" : "Terms of Service"} | ${brandName}`;

    if (window.location.hash) {
      requestAnimationFrame(() => document.getElementById(decodeURIComponent(window.location.hash.slice(1)))?.scrollIntoView());
    }
  }

  applyBrandSettings();
  renderHeader();
  renderFooter();
  if (document.body.dataset.page === "home") renderHome();
  if (document.body.dataset.page === "legal") renderLegalPage();
})();