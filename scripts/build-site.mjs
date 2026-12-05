import { mkdir, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import path from "node:path";
import { locales } from "../content/v3.mjs";
import { posters, literature } from "../content/catalogue.mjs";
import "../docs/site-config.js";

const root = fileURLToPath(new URL("../", import.meta.url));
const publicRoot = path.join(root, "docs");
const routes = { en: "", fr: "fr/", ar: "ar/" };
const config = globalThis.TERRINUUM_CONFIG;
const base = new URL(config.siteUrl);
if (base.protocol !== "https:" || base.search || base.hash) throw new Error("siteUrl must be an HTTPS website URL without query or fragment.");
if (!base.pathname.endsWith("/")) base.pathname += "/";
const siteUrl = base.href;
const email = String(config.contactEmail || "").trim();
if (email && !/^[^\s@?&#]+@[^\s@?&#]+\.[^\s@?&#]+$/.test(email)) throw new Error("Invalid public contactEmail in site-config.js.");
const linkedin = new URL(config.linkedinUrl);
if (linkedin.protocol !== "https:" || linkedin.hostname !== "www.linkedin.com") throw new Error("Invalid LinkedIn URL.");

const e = (value) => String(value ?? "").replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;").replaceAll("'", "&#39;");
const json = (value) => JSON.stringify(value).replaceAll("<", "\\u003c");
const url = (name = "") => new URL(name, siteUrl).href;
const pages = ["expertise", "applications", "food-science", "resources", "about"];
const scaleIds = ["soil", "plant", "plot", "landscape", "ecosystem"];

const icons = {
  soil: '<path d="M6 16c6-4 12-4 18 0s12 4 18 0M6 25c6-4 12-4 18 0s12 4 18 0M6 34c6-4 12-4 18 0s12 4 18 0"/><circle cx="12" cy="10" r="1.7"/><circle cx="31" cy="21" r="1.7"/><circle cx="19" cy="39" r="1.7"/>',
  plant: '<path d="M24 41V18M24 27C9 28 7 19 8 10c11 0 16 7 16 17ZM24 22C23 10 30 5 40 5c1 13-5 18-16 17ZM12 41h24"/>',
  plot: '<path d="M6 38 19 10h10l13 28H6ZM15 38l9-28 9 28M12 26h24M9 32h30"/>',
  landscape: '<path d="M4 35 21 11l9 13 5-7 9 18H4ZM16 18l5 5 4-4M8 41h32"/><circle cx="36" cy="9" r="3"/>',
  ecosystem: '<path d="m12 8-8 12h5L3 32h7v9h4v-9h7l-6-12h5L12 8ZM32 5l-9 14h5l-7 12h9v10h4V31h9l-7-12h5L32 5Z"/>',
  understand: '<path d="M24 40V23M24 30C10 31 6 22 7 12c11 1 16 7 17 18ZM24 24c-1-11 6-18 17-18 0 13-6 20-17 18"/><path d="M5 42h38"/>',
  map: '<path d="M4 14 17 8l14 6 13-6v28l-13 6-14-6-13 6V14ZM17 8v28M31 14v28"/><circle cx="24" cy="24" r="5"/>',
  predict: '<path d="M6 8v34h36M12 32l10-11 8 5 10-14"/><circle cx="12" cy="32" r="2"/><circle cx="22" cy="21" r="2"/><circle cx="30" cy="26" r="2"/><circle cx="40" cy="12" r="2"/>',
  irrigation: '<path d="M24 5C18 15 9 25 9 33a15 15 0 0 0 30 0C39 25 30 15 24 5Z"/><path d="M15 33a9 9 0 0 0 9 9"/>',
  phenology: '<rect x="6" y="9" width="36" height="34" rx="4"/><path d="M6 18h36M15 5v8M33 5v8M13 34l8-8 6 3 8-9"/>',
  canopy: '<path d="M8 39C9 19 23 6 43 6c1 21-11 35-30 33l-5 5M9 39 36 13M21 27l-1-12M29 21l10 2"/>',
  stress: '<path d="M13 6a5 5 0 0 1 10 0v23a10 10 0 1 1-10 0V6ZM18 17v19"/><circle cx="18" cy="36" r="3"/><circle cx="36" cy="13" r="6"/><path d="M36 2v3M36 21v3M25 13h3M44 13h3M28 5l2 2M42 19l2 2M44 5l-2 2M28 21l2-2"/>',
  frame: '<circle cx="24" cy="24" r="17"/><circle cx="24" cy="24" r="9"/><circle cx="24" cy="24" r="2"/>',
  observe: '<path d="M3 24s8-13 21-13 21 13 21 13-8 13-21 13S3 24 3 24Z"/><circle cx="24" cy="24" r="6"/>',
  model: '<path d="M8 10h32v28H8zM8 19h32M16 26h5m6 0h5m-16 6h5m6 0h5"/><circle cx="13" cy="14.5" r="1"/>',
  validate: '<path d="M24 4 40 10v13c0 10-6 17-16 21C14 40 8 33 8 23V10l16-6Z"/><path d="m16 24 6 6 12-13"/>',
  globe: '<circle cx="24" cy="24" r="19"/><ellipse cx="24" cy="24" rx="8" ry="19"/><path d="M5 24h38M9 13h30M9 35h30"/>',
  sun: '<circle cx="24" cy="24" r="9"/><path d="M24 3v6M24 39v6M3 24h6M39 24h6M9 9l5 5M34 34l5 5M9 39l5-5M34 14l5-5"/>',
  moon: '<path d="M37 32A18 18 0 0 1 16 7a19 19 0 1 0 25 25l-4 0Z"/>',
  search: '<circle cx="20" cy="20" r="12"/><path d="m29 29 12 12"/>',
  close: '<path d="m13 13 22 22M13 35l22-22"/>',
  menu: '<path d="M8 14h32M8 24h32M8 34h32"/>',
  expand: '<path d="M18 7H7v11M30 7h11v11M7 30v11h11M41 30v11H30"/>',
  download: '<path d="M24 5v25m-9-9 9 9 9-9M7 32v10h34V32"/>',
  mail: '<rect x="5" y="9" width="38" height="30" rx="4"/><path d="m6 12 18 15 18-15"/>',
  check: '<path d="m10 25 9 9 19-21"/>',
  plus: '<path d="M24 10v28M10 24h28"/>',
  food: '<path d="M19 4v12L8 35a6 6 0 0 0 5 9h22a6 6 0 0 0 5-9L29 16V4M17 4h14M12 30h24"/><path d="M19 36h1m8 3h1"/>',
  network: '<circle cx="24" cy="11" r="5"/><circle cx="10" cy="33" r="5"/><circle cx="38" cy="33" r="5"/><circle cx="24" cy="33" r="4"/><path d="m21 16-9 12m15-12 9 12m-12-12v13m-9 4h5m8 0h5"/>',
  microbe: '<ellipse cx="24" cy="24" rx="12" ry="15" transform="rotate(33 24 24)"/><path d="M15 11 9 5m24 9 6-6m-1 16 8 1m-15 13 3 7m-18-9-6 5M10 24H3"/><circle cx="23" cy="18" r="2"/><circle cx="28" cy="26" r="2"/><circle cx="20" cy="31" r="1.5"/>',
  "soil-mapping": '<path d="M5 15 24 6l19 9-19 9L5 15ZM5 24l19 9 19-9M5 33l19 9 19-9"/><path d="m16 13 10 5m-3-7 10 5"/>',
  "crop-classification": '<rect x="6" y="6" width="36" height="36" rx="3"/><path d="M18 6v36M30 6v36M6 18h36M6 30h36"/><path d="m9 15 6-6m6 18 6-6m6 18 6-6"/>',
  linkedin: '<rect x="5" y="5" width="38" height="38" rx="5"/><circle cx="15" cy="16" r="2" fill="currentColor"/><path d="M15 23v12m9-12v12m0-8c0-6 10-6 10 1v7"/>',
  play: '<path d="m16 9 23 15-23 15V9Z"/>',
  pause: '<path d="M16 10v28M32 10v28" stroke-width="5"/>',
  motion: '<path d="M3 29c10-23 18-23 26 0s13 7 16-9"/>',
};

const icon = (name, extra = "") => `<svg class="icon ${extra}" viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${icons[name] || ""}</svg>`;
const heading = (kicker, title, intro, id) => `<header class="section-heading">
  <p class="eyebrow">${e(kicker)}</p>
  <h2 id="${id}">${e(title)}</h2>
  ${intro ? `<p class="section-intro">${e(intro)}</p>` : ""}
</header>`;

function render(lang) {
  const t = locales[lang], prefix = lang === "en" ? "" : "../";
  const asset = (p) => prefix + "assets/" + p;
  const file = (p) => prefix + p;
  const localHref = (target) => prefix + routes[target] + "index.html";
  const navLinks = () => pages.map((id) => `<a href="#${id}">${e(t.nav[id])}</a>`).join("");
  const languages = () => Object.entries(locales).map(([key, value]) =>
    `<a href="${e(localHref(key))}" lang="${key}" dir="${value.dir}" hreflang="${key}" data-lang-link="${key}"${key === lang ? ' aria-current="page"' : ""}><span>${e(value.name)}</span><span class="language-code" dir="ltr">${e(value.code)}</span></a>`
  ).join("");
  const canonical = url(routes[lang]);
  const alternateLinks = Object.keys(locales).map((code) => `<link rel="alternate" hreflang="${code}" href="${e(url(routes[code]))}">`).join("\n  ");
  const otherLocales = Object.entries(locales).filter(([code]) => code !== lang).map(([, value]) => `<meta property="og:locale:alternate" content="${e(value.locale)}">`).join("\n  ");
  const structured = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Terrinuum",
    url: canonical,
    description: t.meta.description,
    inLanguage: lang,
    publisher: { "@type": "Organization", name: "Terrinuum", url: siteUrl, logo: url("assets/brand/terrinuum-logo.webp"), sameAs: [linkedin.href], ...(email ? { email } : {}) },
  };
  const scaleTabs = t.continuum.scales.map((scale, i) => `<button type="button" class="scale-tab scale-${scaleIds[i]}" id="scale-tab-${scaleIds[i]}" data-scale-tab="${scaleIds[i]}" role="tab" aria-controls="scale-panel-${scaleIds[i]}" aria-selected="${i === 0}" tabindex="${i === 0 ? "0" : "-1"}"><span class="scale-node">${icon(scaleIds[i])}</span><span class="scale-label">${e(scale.name)}</span></button>`).join("");
  const scalePanels = t.continuum.scales.map((scale, i) => `<article class="scale-panel scale-${scaleIds[i]}" id="scale-panel-${scaleIds[i]}" data-scale-panel="${scaleIds[i]}" role="tabpanel" aria-labelledby="scale-tab-${scaleIds[i]}">
    <div class="scale-visual">${icon(scaleIds[i], "scale-big")}<p>${e(scale.name)}</p></div>
    <div class="scale-description">
      <h3>${e(scale.subtitle)}</h3>
      <p>${e(scale.description)}</p>
      <dl class="scale-facts"><div><dt>${e(t.continuum.observations)}</dt><dd>${e(scale.observations)}</dd></div><div><dt>${e(t.continuum.question)}</dt><dd>${e(scale.question)}</dd></div></dl>
    </div>
  </article>`).join("");
  const domainCards = t.domains.items.map((item) => `<article class="domain-card domain-${item.id}">
    <div class="domain-icon">${icon(item.icon)}</div><h3>${e(item.title)}</h3><p>${e(item.description)}</p>
    <div class="domain-tags">${item.tags.map((tag) => `<span>${e(tag)}</span>`).join("")}</div>
    <a class="text-link" href="${e(item.href)}">${e(t.domains.explore)}<span class="sr-only">: ${e(item.title)}</span></a>
  </article>`).join("");
  const appReferences = {"soil-mapping":"mcbratney", "crop-classification":"belgiu"};
  const applicationCards = t.applications.items.map((item) => `<article id="app-${e(item.id)}" class="application-card application-${item.id}">
    <span class="application-icon">${icon(item.id)}</span>
    <div><h3>${e(item.title)}</h3><p>${e(item.description)}</p>
      ${appReferences[item.id] ? `<a class="text-link" href="https://doi.org/${e(literature[appReferences[item.id]].doi)}" target="_blank" rel="noopener noreferrer">${e(t.applicationReading)}</a>` : `<a class="text-link" href="#poster-${item.id}" data-open-by-id="${item.id}">${e(t.applications.link)}</a>`}
    </div>
  </article>`).join("");
  const methodIcons = ["observe", "predict", "model", "validate", "plant"];
  const methodSteps = t.approach.steps.map((step, i) => `<li class="method-step"><span class="method-icon" data-step="${i+1}">${icon(methodIcons[i])}</span><h3>${e(step.title)}</h3><p>${e(step.description)}</p></li>`).join("");
  const foodMethods = t.food.methods.map((item) => `<article class="food-method"><span class="food-icon">${icon(item.icon)}</span><h3>${e(item.title)}</h3><p>${e(item.description)}</p></article>`).join("");
  const foodApps = t.food.applications.map((item) => `<article class="food-app"><span class="application-icon">${icon(item.icon)}</span><div><h3>${e(item.title)}</h3><p>${e(item.description)}</p><a class="reading-link" href="https://doi.org/${e(literature[item.reference].doi)}" target="_blank" rel="noopener noreferrer" dir="ltr">${e(literature[item.reference].author)}</a></div></article>`).join("");
  const wavePath = "M 0 92 C 40 92 60 78 100 78 C 174 78 226 44 300 44 S 426 94 500 94 S 626 44 700 44 S 826 78 900 78 C 940 78 960 92 1000 92";
  const waveTrack = `<svg class="wave-track" viewBox="0 0 1000 160" preserveAspectRatio="none" aria-hidden="true"><path class="wave-shadow" d="${wavePath}"/><path class="wave-line" d="${wavePath}"/><path class="wave-signal" pathLength="100" d="${wavePath}"/></svg>`;
  const filters = Object.entries(t.resources.filters).map(([key, label]) => `<button type="button" class="filter" data-filter="${key}" aria-pressed="${key === "all"}">${e(label)}</button>`).join("");
  const references = (ids, detailed = false) => `<ul class="reference-list ${detailed ? "reference-list-detailed" : ""}">${ids.map((id) => {
    const item = literature[id];
    return `<li><a href="https://doi.org/${e(item.doi)}" target="_blank" rel="noopener noreferrer"><span dir="ltr">${e(item.author)}</span><span class="reference-journal" dir="ltr">${e(item.journal)}</span></a>${detailed ? `<p class="reference-title" lang="en" dir="ltr">${e(item.title)}</p><p>${e(t.resources.literature[id])}</p>` : ""}</li>`;
  }).join("")}</ul>`;
  const posterCards = posters.map((poster) => {
    const item = t.resources.posters[poster.id];
    const source = asset("posters/" + poster.id + ".webp");
    const thumb = asset("thumbs/" + poster.id + ".webp");
    return `<article id="poster-${poster.id}" class="poster-card" data-poster-id="${poster.id}" data-category="${poster.category}" data-category-label="${e(t.resources.filters[poster.category])}" data-search="${e([item.title, item.summary, item.detail, t.resources.filters[poster.category], poster.id].join(" "))}">
      <a class="poster-preview" href="${e(source)}" data-poster-open aria-label="${e(t.ui.galleryOpen + ": " + item.title)}">
        <img src="${e(thumb)}" alt="${e(item.title)}" width="${poster.thumbWidth}" height="${poster.thumbHeight}" loading="lazy" decoding="async">
        <span class="poster-expand">${icon("expand")}</span>
      </a>
      <div class="poster-info">
        <div class="poster-meta"><span class="chip chip-${poster.category}">${e(t.resources.filters[poster.category])}</span><span>${e(t.ui.originalLanguage)}</span></div>
        <h3>${e(item.title)}</h3>
        <p>${e(item.summary)}</p>
        <div class="poster-actions"><a class="button button-small button-secondary" href="${e(source)}" data-poster-open>${e(t.ui.galleryOpen)}</a><a class="icon-button download-icon" href="${e(source)}" download="terrinuum-${poster.id}.webp" aria-label="${e(t.ui.galleryDownload + ": " + item.title)}" title="${e(t.ui.galleryDownload)}">${icon("download")}</a></div>
      </div>
      <template data-poster-detail><p>${e(item.detail)}</p>${poster.references.length ? `<h3 class="dialog-reading-title">${e(t.ui.citations)}</h3>${references(poster.references)}` : ""}</template>
    </article>`;
  }).join("");
  const formTopics = t.contact.topics.map((topic) => `<option value="${e(topic)}">${e(topic)}</option>`).join("");
  const emailMarkup = `<p class="email-pending" data-email-pending${email ? " hidden" : ""}>${e(t.contact.emailPending)}</p>
    <div class="email-block" data-email-ready${email ? "" : " hidden"}><span class="email-symbol">${icon("mail")}</span><div><span>${e(t.contact.emailLabel)}</span><a href="mailto:${e(email)}" data-email-link dir="ltr">${e(email)}</a></div></div>`;
  const privacyUrl = "https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement";

  return `<!doctype html>
<html lang="${lang}" dir="${t.dir}" data-theme="light" data-motion="on">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="description" content="${e(t.meta.description)}">
  <meta name="theme-color" content="#dfeadd">
  <meta name="referrer" content="strict-origin-when-cross-origin">
  <meta name="color-scheme" content="light dark">
  <title>${e(t.meta.title)}</title>
  <link rel="canonical" href="${e(canonical)}">
  ${alternateLinks}
  <link rel="alternate" hreflang="x-default" href="${e(siteUrl)}">
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="Terrinuum">
  <meta property="og:title" content="${e(t.meta.title)}">
  <meta property="og:description" content="${e(t.meta.description)}">
  <meta property="og:url" content="${e(canonical)}">
  <meta property="og:locale" content="${e(t.locale)}">
  ${otherLocales}
  <meta property="og:image" content="${e(url("assets/brand/social-card.jpg"))}">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${e(t.meta.title)}">
  <meta name="twitter:description" content="${e(t.meta.description)}">
  <meta name="twitter:image" content="${e(url("assets/brand/social-card.jpg"))}">
  <link rel="icon" type="image/png" href="${asset("brand/favicon.png")}">
  <link rel="stylesheet" href="${file("styles.css")}">
  <script type="application/ld+json">${json(structured)}</script>
  <script src="${file("site-config.js")}" defer></script>
  <script src="${file("script.js")}" defer></script>
</head>
<body data-language="${lang}" id="top">
  <a class="skip-link" href="#main">${e(t.ui.skip)}</a>
  <header class="site-header" data-header>
    <div class="header-inner">
      <a class="brand" href="#top" aria-label="Terrinuum · ${e(t.nav.home)}"><span class="brand-mark"><img src="${asset("brand/terrinuum-mark.webp")}" width="256" height="256" alt=""></span><span class="brand-text"><span class="wordmark" dir="ltr">TERRINUUM</span><span class="brand-tagline">${e(t.footer.tagline)}</span></span></a>
      <nav class="desktop-nav" aria-label="${e(t.ui.navigation)}">${navLinks()}</nav>
      <div class="header-tools">
        <details class="language-menu" data-language-menu>
          <summary aria-label="${e(t.ui.language)}">${icon("globe")}<span dir="ltr">${e(t.code)}</span><span class="chevron" aria-hidden="true"></span></summary>
          <div class="language-options">${languages()}</div>
        </details>
        <button class="icon-button theme-toggle" type="button" data-theme-toggle data-label-dark="${e(t.ui.dark)}" data-label-light="${e(t.ui.light)}" aria-label="${e(t.ui.dark)}" title="${e(t.ui.dark)}" aria-pressed="false">${icon("moon", "theme-moon")}${icon("sun", "theme-sun")}</button>
        <a class="button header-contact" href="#contact">${e(t.nav.contact)}</a>
        <button class="icon-button mobile-toggle" type="button" data-mobile-toggle data-label-open="${e(t.ui.openMenu)}" data-label-close="${e(t.ui.closeMenu)}" aria-label="${e(t.ui.openMenu)}" aria-controls="mobile-nav" aria-expanded="false">${icon("menu", "menu-open-icon")}${icon("close", "menu-close-icon")}</button>
      </div>
    </div>
    <nav id="mobile-nav" class="mobile-nav" data-mobile-nav aria-label="${e(t.ui.navigation)}" hidden>${navLinks()}<a href="#contact">${e(t.nav.contact)}</a></nav>
  </header>

  <main id="main">
    <section class="hero" aria-labelledby="hero-title">
      <picture class="hero-image">
        <source media="(max-width: 680px)" srcset="${asset("imagery/living-landscape-small.webp")}">
        <img src="${asset("imagery/living-landscape.webp")}" width="1774" height="887" alt="${e(t.hero.photoAlt)}" fetchpriority="high" decoding="async">
      </picture>
      <div class="hero-shade"></div>
      <svg class="hero-flow" viewBox="0 0 1200 340" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><g fill="none">
        <path d="M-120 285C120 20 290 360 490 150S830 10 965 141 1170 250 1320 35"/>
        <path d="M-120 310C120 45 290 385 490 175S830 35 965 166 1170 275 1320 60"/>
        <path d="M-120 335C120 70 290 410 490 200S830 60 965 191 1170 300 1320 85"/>
        <path d="M-120 360C120 95 290 435 490 225S830 85 965 216 1170 325 1320 110"/>
        <path class="hero-flow-signal" pathLength="100" d="M-120 310C120 45 290 385 490 175S830 35 965 166 1170 275 1320 60"/>
      </g></svg>
      <div class="shell hero-inner">
        <div class="hero-content">
          <p class="eyebrow hero-eyebrow"><span class="eyebrow-line"></span>${e(t.hero.kicker)}</p>
          <h1 id="hero-title"><span>${e(t.hero.title[0])}</span><span class="hero-accent">${e(t.hero.title[1])}</span></h1>
          <p class="hero-intro">${e(t.hero.intro)}</p>
          <div class="hero-actions"><a class="button button-accent" href="#continuum">${e(t.hero.action)}</a><a class="button button-outline-light" href="#contact">${e(t.hero.secondary)}</a></div>
        </div>
        <div class="hero-bottom"><p class="hero-tagline"><span class="brand-stripes" aria-hidden="true"><i></i><i></i><i></i></span>${e(t.hero.tagline)}</p><div class="hero-meta"><button type="button" class="motion-toggle" data-motion-toggle data-pause="${e(t.flow.pauseMotion)}" data-resume="${e(t.flow.resumeMotion)}" aria-pressed="false" hidden>${icon("motion")}<span data-motion-label>${e(t.flow.pauseMotion)}</span></button><span class="hero-caption">${e(t.hero.caption)}</span></div></div>
      </div>
    </section>

    <section class="section continuum-section" id="continuum" aria-labelledby="continuum-title">
      <div class="shell">
        ${heading(t.flow.kicker, t.flow.title, t.flow.intro, "continuum-title")}
        <div class="living-stage">
          <div class="wave-toolbar" data-wave-toolbar hidden><p class="interaction-hint" data-scale-hint>${e(t.flow.hint)}</p><button type="button" class="button tour-button" data-tour-toggle data-play="${e(t.flow.play)}" data-pause="${e(t.flow.pause)}" aria-pressed="false">${icon("play", "tour-play")}${icon("pause", "tour-pause")}<span data-tour-label>${e(t.flow.play)}</span></button></div>
          <div class="wave-stage" data-wave-stage hidden>
            ${waveTrack}
            <div class="scale-tabs" data-scale-tabs role="tablist" aria-label="${e(t.continuum.title)}" hidden>${scaleTabs}</div>
          </div>
          <div class="scale-panels">${scalePanels}</div>
          <p class="wave-caption">${e(t.flow.caption)}</p>
        </div>
        <div class="food-bridge"><span>${icon("food")}</span><p>${e(t.flow.bridge)}</p><a class="button button-secondary" href="#food-science">${e(t.flow.foodLink)}</a></div>
      </div>
    </section>

    <section id="expertise" class="section expertise-section" aria-labelledby="expertise-title">
      <div class="shell">
        <div class="expertise-opening">
          ${heading(t.domains.kicker, t.domains.title, t.domains.intro, "expertise-title")}
          <figure class="expertise-photo"><img src="${asset("imagery/plant-soil.webp")}" width="1180" height="787" loading="lazy" decoding="async" alt="${e(t.domains.imageAlt)}"></figure>
        </div>
        <div class="domain-grid">${domainCards}</div>
      </div>
    </section>

    <section id="applications" class="section application-section" aria-labelledby="applications-title">
      <div class="shell">
        ${heading(t.applications.kicker, t.applications.title, t.applications.intro, "applications-title")}
        <div class="application-grid">${applicationCards}</div>
      </div>
    </section>

    <section id="food-science" class="section food-section" aria-labelledby="food-title">
      <div class="shell">
        <div class="food-feature">
          <div class="food-feature-copy">${heading(t.food.kicker, t.food.title, t.food.intro, "food-title")}<div class="research-tools"><span>RStudio</span><span>Python</span></div></div>
          <figure class="food-photo"><img src="${asset("imagery/food-research.webp")}" width="1180" height="787" loading="lazy" decoding="async" alt="${e(t.food.imageAlt)}"><figcaption>${e(t.food.imageCaption)}</figcaption></figure>
        </div>
        <h3 class="subsection-title">${e(t.food.methodsTitle)}</h3>
        <div class="food-method-grid">${foodMethods}</div>
        <h3 class="subsection-title food-app-title">${e(t.food.applicationsTitle)}</h3>
        <div class="food-app-grid">${foodApps}</div>
        <p class="food-note"><span class="resource-note-symbol" aria-hidden="true">i</span><span>${e(t.food.caveat)}</span></p>
      </div>
    </section>

    <section id="approach" class="section method-section" aria-labelledby="approach-title">
      <div class="method-pattern" aria-hidden="true"></div>
      <div class="shell">
        ${heading(t.approach.kicker, t.approach.title, t.approach.intro, "approach-title")}
        <div class="method-track">${waveTrack}<ol class="method-grid">${methodSteps}</ol></div>
        <div class="method-promise"><span class="brand-stripes" aria-hidden="true"><i></i><i></i><i></i></span><p>${e(t.approach.promise)}</p></div>
      </div>
    </section>

    <section id="resources" class="section resource-section" aria-labelledby="resources-title">
      <div class="shell">
        ${heading(t.resources.kicker, t.resources.title, t.resources.intro, "resources-title")}
        <div class="gallery-toolbar" data-gallery-toolbar hidden>
          <div class="gallery-filters" aria-label="${e(t.ui.browse)}">${filters}</div>
          <label class="search-field">${icon("search")}<span class="sr-only">${e(t.ui.search)}</span><input type="search" data-gallery-search placeholder="${e(t.ui.searchPlaceholder)}" autocomplete="off"></label>
        </div>
        <p class="gallery-count" data-gallery-count data-count-one="${e(t.ui.countOne)}" data-count-many="${e(t.ui.countMany)}" aria-live="polite">${e(t.ui.countMany.replace("{n}", posters.length))}</p>
        <div class="poster-grid" data-poster-grid>${posterCards}</div>
        <div class="gallery-empty" data-gallery-empty hidden><p>${e(t.ui.empty)}</p><button type="button" class="button button-secondary" data-reset-gallery>${e(t.ui.reset)}</button></div>
        <p class="resource-note"><span class="resource-note-symbol" aria-hidden="true">i</span><span>${e(t.resources.note)}</span></p>
        <details class="literature">
          <summary><span><span class="eyebrow">${e(t.resources.kicker)}</span><strong>${e(t.resources.literatureTitle)}</strong></span><span class="detail-plus">${icon("plus")}</span></summary>
          <div class="literature-body"><p>${e(t.resources.literatureIntro)}</p>${references(Object.keys(literature), true)}</div>
        </details>
      </div>
    </section>

    <section id="about" class="section about-section" aria-labelledby="about-title">
      <div class="shell about-layout">
        <figure class="founder-figure"><img src="${asset("brand/founders-story.webp")}" alt="${e(t.about.teamAlt)}" width="1024" height="1536" loading="lazy" decoding="async"><figcaption>${e(t.about.teamCaption)}</figcaption></figure>
        <div class="about-content">
          ${heading(t.about.kicker, t.about.title, t.about.intro, "about-title")}
          <div class="name-origins"><div><strong lang="en" dir="ltr">${e(t.about.terr)}</strong><p>${e(t.about.terrMeaning)}</p></div><span class="origin-plus" aria-hidden="true">+</span><div><strong lang="en" dir="ltr">${e(t.about.inuum)}</strong><p>${e(t.about.inuumMeaning)}</p></div></div>
          <h3>${e(t.about.audienceTitle)}</h3>
          <ul class="audience-list">${t.about.audience.map((name) => `<li>${icon("check")}<span>${e(name)}</span></li>`).join("")}</ul>
          <p class="about-statement">${e(t.about.statement)}</p>
          <a class="button button-secondary linkedin-button" href="${e(linkedin.href)}" target="_blank" rel="noopener noreferrer">${icon("linkedin")}${e(t.contact.linkedinFollow)}</a>
          <img class="about-logo" src="${asset("brand/terrinuum-logo.webp")}" alt="${e(t.about.logoAlt)}" width="1536" height="1024" loading="lazy" decoding="async">
        </div>
      </div>
    </section>

    <section id="contact" class="section contact-section" aria-labelledby="contact-title">
      <div class="shell contact-layout">
        <div class="contact-intro">
          ${heading(t.contact.kicker, t.contact.title, t.contact.intro, "contact-title")}
          ${emailMarkup}
          <a class="button button-outline-light linkedin-button" href="${e(linkedin.href)}" target="_blank" rel="noopener noreferrer">${icon("linkedin")}${e(t.contact.linkedin)}</a>
          <p class="contact-brand-line"><span class="brand-stripes" aria-hidden="true"><i></i><i></i><i></i></span>${e(t.hero.tagline)}</p>
        </div>
        <div class="contact-form-card">
          <h3>${e(t.contact.formTitle)}</h3>
          <p class="form-note" id="contact-note">${e(t.contact.formDescription)}</p>
          <form data-contact-form data-subject="${e(t.contact.subject)}" data-greeting="${e(t.contact.greeting)}" data-closing="${e(t.contact.closing)}" data-ready="${e(t.contact.ready)}" data-copied="${e(t.contact.copied)}" data-copy-failed="${e(t.contact.copyFailed)}" aria-describedby="contact-note" hidden>
            <div class="field-row">
              <label for="contact-name">${e(t.contact.name)}<input id="contact-name" name="name" type="text" autocomplete="name" maxlength="100" required></label>
              <label for="contact-email">${e(t.contact.email)}<input id="contact-email" name="email" type="email" autocomplete="email" dir="ltr" maxlength="180" required></label>
            </div>
            <label for="contact-organization">${e(t.contact.organization)}<input id="contact-organization" name="organization" type="text" autocomplete="organization" maxlength="160"></label>
            <label for="contact-topic">${e(t.contact.topic)}<select id="contact-topic" name="topic">${formTopics}</select></label>
            <label for="contact-message">${e(t.contact.message)}<textarea id="contact-message" name="message" rows="4" maxlength="4000" required placeholder="${e(t.contact.messagePlaceholder)}"></textarea></label>
            <button class="button button-primary form-submit" type="submit">${e(t.contact.prepare)}</button>
            <div class="draft" data-draft hidden>
              <p class="draft-status" role="status" aria-live="polite" data-draft-status></p>
              <label for="draft-text">${e(t.contact.draftLabel)}<textarea id="draft-text" rows="6" readonly data-draft-text></textarea></label>
              <div class="draft-actions"><button type="button" class="button button-secondary" data-copy-draft>${e(t.contact.copy)}</button><button type="button" class="button button-secondary" data-download-draft>${e(t.contact.download)}</button><a class="button button-primary" data-mail-draft href="mailto:${e(email)}" hidden>${e(t.contact.mail)}</a></div>
              <p class="draft-note" data-mail-unavailable${email ? " hidden" : ""}>${e(t.contact.mailUnavailable)}</p>
            </div>
          </form>
          ${email ? "" : `<noscript><p>${e(t.contact.emailPending)}</p></noscript>`}
        </div>
      </div>
    </section>
  </main>

  <footer class="site-footer">
    <div class="shell">
      <div class="footer-grid">
        <div class="footer-brand-group"><a class="brand footer-brand" href="#top"><span class="brand-mark"><img src="${asset("brand/terrinuum-mark.webp")}" width="256" height="256" alt=""></span><span class="brand-text"><span class="wordmark" dir="ltr">TERRINUUM</span><span class="brand-tagline">${e(t.footer.tagline)}</span></span></a><p>${e(t.hero.tagline)}</p><span class="brand-stripes" aria-hidden="true"><i></i><i></i><i></i></span><div class="footer-connect"><a href="mailto:${e(email)}" data-footer-email dir="ltr"${email ? "" : " hidden"}>${e(email)}</a><a href="${e(linkedin.href)}" target="_blank" rel="noopener noreferrer">${icon("linkedin")}LinkedIn</a></div></div>
        <div><h2>${e(t.footer.navigation)}</h2><nav class="footer-nav" aria-label="${e(t.footer.navigation)}"><a href="#continuum">${e(t.nav.continuum)}</a>${navLinks()}<a href="#approach">${e(t.nav.approach)}</a><a href="#contact">${e(t.nav.contact)}</a></nav></div>
        <div><h2>${e(t.footer.languages)}</h2><nav class="footer-languages" aria-label="${e(t.ui.language)}">${languages()}</nav></div>
      </div>
      <details class="privacy-details" id="privacy"><summary>${e(t.footer.privacy)}${icon("plus")}</summary><div><p>${e(t.footer.privacyText)}</p><p>${e(t.footer.editorial)}</p><a href="${privacyUrl}" target="_blank" rel="noopener noreferrer">${e(t.footer.hostingPrivacy)}</a></div></details>
      <div class="footer-bottom"><span>© ${new Date().getFullYear()} Terrinuum. ${e(t.footer.rights)}</span><a href="#top">${e(t.footer.backTop)}</a></div>
    </div>
  </footer>

  <dialog class="poster-dialog" data-poster-dialog aria-labelledby="dialog-title">
    <div class="dialog-shell">
      <header class="dialog-header"><div><p class="eyebrow" data-dialog-category></p><h2 id="dialog-title" data-dialog-title></h2></div><button type="button" class="icon-button dialog-close" data-dialog-close aria-label="${e(t.ui.galleryClose)}" title="${e(t.ui.galleryClose)}">${icon("close")}</button></header>
      <div class="dialog-body">
        <div class="dialog-media" data-dialog-media tabindex="0" role="region" aria-label="${e(t.ui.originalLanguage)}"><img data-dialog-image src="data:image/gif;base64,R0lGODlhAQABAAD/ACwAAAAAAQABAAACADs=" alt=""></div>
        <aside class="dialog-details"><p class="dialog-original"><span>${e(t.ui.originalLanguage)}</span><span>${e(t.ui.originalFormat)}</span></p><div data-dialog-detail></div>
          <div class="dialog-actions"><button class="button button-secondary" type="button" data-dialog-zoom data-label-zoom="${e(t.ui.galleryZoom)}" data-label-fit="${e(t.ui.galleryFit)}" aria-pressed="false">${icon("expand")}<span data-zoom-label>${e(t.ui.galleryZoom)}</span></button><a class="button button-primary" data-dialog-download download>${icon("download")}${e(t.ui.galleryDownload)}</a><a class="text-link" data-dialog-direct target="_blank" rel="noopener noreferrer">${e(t.ui.directImage)}</a></div>
          <div class="dialog-pagination"><button class="button button-secondary" type="button" data-dialog-prev>${e(t.ui.galleryPrevious)}</button><span data-dialog-count aria-live="polite" dir="ltr"></span><button class="button button-secondary" type="button" data-dialog-next>${e(t.ui.galleryNext)}</button></div>
        </aside>
      </div>
    </div>
  </dialog>
</body>
</html>
`;
}

for (const lang of Object.keys(locales)) {
  const directory = path.join(publicRoot, routes[lang]);
  await mkdir(directory, { recursive: true });
  await writeFile(path.join(directory, "index.html"), render(lang), "utf8");
}
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${Object.keys(locales).map((lang) => `  <url><loc>${e(url(routes[lang]))}</loc>
    ${Object.keys(locales).map((code) => `<xhtml:link rel="alternate" hreflang="${code}" href="${e(url(routes[code]))}"/>`).join("\n    ")}
    <xhtml:link rel="alternate" hreflang="x-default" href="${e(siteUrl)}"/>
  </url>`).join("\n")}
</urlset>
`;
await writeFile(path.join(publicRoot, "sitemap.xml"), sitemap, "utf8");
await writeFile(path.join(publicRoot, "robots.txt"), `User-agent: *\nAllow: /\nSitemap: ${url("sitemap.xml")}\n`, "utf8");
await writeFile(path.join(publicRoot, ".nojekyll"), "", "utf8");
await writeFile(path.join(publicRoot, "404.html"), `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex"><title>404 | Terrinuum</title><link rel="stylesheet" href="${e(url("styles.css"))}"></head><body class="not-found"><main><img src="${e(url("assets/brand/terrinuum-mark.webp"))}" width="96" height="96" alt="Terrinuum"><h1>404</h1><p>Page not found · Page introuvable</p><div>${Object.entries(locales).map(([code, item]) => `<a class="button button-secondary" lang="${code}" dir="${item.dir}" href="${e(url(routes[code]))}">${e(item.name)}</a>`).join("")}</div></main></body></html>`, "utf8");
// Preserve the old /en/ URL as an alias, not a fourth language edition.
await mkdir(path.join(publicRoot, "en"), { recursive: true });
await writeFile(path.join(publicRoot, "en", "index.html"), `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex,follow"><link rel="canonical" href="${e(siteUrl)}"><meta http-equiv="refresh" content="0;url=../index.html"><title>Terrinuum</title></head><body><a href="../index.html">Terrinuum · English homepage</a></body></html>`, "utf8");
console.log("Built 3 complete language editions in docs/, English default, sitemap, robots.txt and 404 page.");
