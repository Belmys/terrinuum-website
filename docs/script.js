/* Terrinuum V3: local-only interactive scientific website. */
(() => {
  "use strict";
  const doc = document;
  const root = doc.documentElement;
  const $ = (selector, scope = doc) => scope.querySelector(selector);
  const $$ = (selector, scope = doc) => Array.from(scope.querySelectorAll(selector));
  const storage = {
    get(key) { try { return window.localStorage.getItem(key); } catch { return null; } },
    set(key, value) { try { window.localStorage.setItem(key, value); } catch { /* Optional preference only. */ } },
  };
  const language = doc.body.dataset.language || "en";
  // Preserve bookmarks from the original bilingual site's explicit language query.
  const requestedLanguage = new URLSearchParams(location.search).get("lang");
  if (["fr", "en", "ar"].includes(requestedLanguage) && requestedLanguage !== language) {
    const languageLink = $$("[data-lang-link]").find((link) => link.dataset.langLink === requestedLanguage);
    if (languageLink) {
      const destination = new URL(languageLink.href);
      destination.hash = location.hash;
      location.replace(destination.href);
      return;
    }
  }
  storage.set("terrinuum-language", language);

  // Theme preferences are kept only in the visitor's browser.
  const themeToggle = $("[data-theme-toggle]");
  const scheme = window.matchMedia("(prefers-color-scheme: dark)");
  function applyTheme(theme, persist = false) {
    const next = theme === "dark" ? "dark" : "light";
    root.dataset.theme = next;
    themeToggle.setAttribute("aria-pressed", String(next === "dark"));
    const label = next === "dark" ? themeToggle.dataset.labelLight : themeToggle.dataset.labelDark;
    themeToggle.setAttribute("aria-label", label);
    themeToggle.title = label;
    $('meta[name="theme-color"]').content = next === "dark" ? "#102b1f" : "#dfeadd";
    if (persist) storage.set("terrinuum-theme", next);
  }
  const storedTheme = storage.get("terrinuum-theme");
  applyTheme(storedTheme || (scheme.matches ? "dark" : "light"));
  themeToggle.addEventListener("click", () => applyTheme(root.dataset.theme === "dark" ? "light" : "dark", true));
  scheme.addEventListener?.("change", (event) => {
    if (!storage.get("terrinuum-theme")) applyTheme(event.matches ? "dark" : "light");
  });

  // Native language links also work without JavaScript and are crawlable.
  const languageMenu = $("[data-language-menu]");
  $$("[data-lang-link]").forEach((link) => {
    link.addEventListener("click", () => {
      if (location.hash) {
        const destination = new URL(link.href);
        destination.hash = location.hash;
        link.href = destination.href;
      }
    });
  });

  // Keyboard-accessible responsive navigation.
  const menuButton = $("[data-mobile-toggle]");
  const mobileNav = $("[data-mobile-nav]");
  function setMenu(open, focusButton = false) {
    menuButton.setAttribute("aria-expanded", String(open));
    menuButton.setAttribute("aria-label", open ? menuButton.dataset.labelClose : menuButton.dataset.labelOpen);
    mobileNav.hidden = !open;
    if (open) languageMenu.open = false;
    else if (focusButton) menuButton.focus();
  }
  menuButton.addEventListener("click", () => setMenu(menuButton.getAttribute("aria-expanded") !== "true"));
  $$("a", mobileNav).forEach((link) => link.addEventListener("click", () => setMenu(false)));
  languageMenu.addEventListener("toggle", () => { if (languageMenu.open) setMenu(false); });
  doc.addEventListener("click", (event) => {
    if (languageMenu.open && !languageMenu.contains(event.target)) languageMenu.open = false;
    if (!mobileNav.hidden && !mobileNav.contains(event.target) && !menuButton.contains(event.target)) setMenu(false);
  });
  doc.addEventListener("keydown", (event) => {
    if (event.key !== "Escape") return;
    if (languageMenu.open) { languageMenu.open = false; $("summary", languageMenu).focus(); }
    else if (!mobileNav.hidden) setMenu(false, true);
  });
  window.addEventListener("resize", () => { if (window.innerWidth > 1280) setMenu(false); }, { passive: true });

  // Mark the current section without moving keyboard focus or changing URLs.
  const navLinks = $$(".desktop-nav a");
  const sectionLinks = navLinks.map((link) => [link, doc.getElementById(link.hash.slice(1))]);
  let scrollFrame = 0;
  function updateNavigation() {
    const headerHeight = $("[data-header]").getBoundingClientRect().height;
    let active = null;
    for (const [link, section] of sectionLinks) {
      if (section && section.getBoundingClientRect().top <= headerHeight + 100) active = link;
    }
    navLinks.forEach((link) => {
      if (link === active) link.setAttribute("aria-current", "location");
      else link.removeAttribute("aria-current");
    });
    scrollFrame = 0;
  }
  window.addEventListener("scroll", () => { if (!scrollFrame) scrollFrame = requestAnimationFrame(updateNavigation); }, { passive: true });
  updateNavigation();

  // Five scientific scales: focus and arrow-key behaviour follow the ARIA tabs pattern.
  const tabList = $("[data-scale-tabs]");
  const scaleTabs = $$("[data-scale-tab]");
  const scalePanels = $$("[data-scale-panel]");
  const motionButton = $("[data-motion-toggle]");
  const motionLabel = $("[data-motion-label]");
  const tourButton = $("[data-tour-toggle]");
  const tourLabel = $("[data-tour-label]");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  let tourTimer = null;
  let activeScale = 0;

  function stopTour() {
    if (tourTimer !== null) window.clearInterval(tourTimer);
    tourTimer = null;
    tourButton.setAttribute("aria-pressed", "false");
    tourLabel.textContent = tourButton.dataset.play;
  }
  function setMotion(on, persist = false) {
    root.dataset.motion = on ? "on" : "off";
    motionButton.setAttribute("aria-pressed", String(!on));
    motionLabel.textContent = on ? motionButton.dataset.pause : motionButton.dataset.resume;
    if (!on) stopTour();
    if (persist) storage.set("terrinuum-motion", on ? "on" : "off");
  }
  const motionPreference = storage.get("terrinuum-motion");
  setMotion(!reducedMotion.matches && motionPreference !== "off");
  motionButton.hidden = false;
  motionButton.addEventListener("click", () => setMotion(root.dataset.motion !== "on", true));
  reducedMotion.addEventListener?.("change", (event) => setMotion(!event.matches && storage.get("terrinuum-motion") !== "off"));
  function selectScale(id, focus = false) {
    activeScale = scaleTabs.findIndex((tab) => tab.dataset.scaleTab === id);
    for (const tab of scaleTabs) {
      const selected = tab.dataset.scaleTab === id;
      tab.setAttribute("aria-selected", String(selected));
      tab.tabIndex = selected ? 0 : -1;
      if (selected && focus) tab.focus();
    }
    for (const panel of scalePanels) {
      panel.hidden = panel.dataset.scalePanel !== id;
      panel.tabIndex = panel.hidden ? -1 : 0;
    }
  }
  tabList.hidden = false;
  $("[data-wave-stage]").hidden = false;
  $("[data-wave-toolbar]").hidden = false;
  selectScale(scaleTabs[0].dataset.scaleTab);
  tourButton.addEventListener("click", () => {
    if (tourTimer !== null) { stopTour(); return; }
    if (activeScale === scaleTabs.length - 1) selectScale(scaleTabs[0].dataset.scaleTab);
    tourButton.setAttribute("aria-pressed", "true");
    tourLabel.textContent = tourButton.dataset.pause;
    tourTimer = window.setInterval(() => {
      if (activeScale >= scaleTabs.length - 1) { stopTour(); return; }
      selectScale(scaleTabs[activeScale + 1].dataset.scaleTab);
    }, 4900);
  });
  // Do not advance the journey in a hidden tab or while reading other sections.
  doc.addEventListener("visibilitychange", () => { if (doc.hidden) stopTour(); });
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver((entries) => {
      if (!entries.some((entry) => entry.isIntersecting)) stopTour();
    }, { threshold: 0.06 });
    observer.observe($(".living-stage"));
  }
  scaleTabs.forEach((tab, index) => {
    tab.addEventListener("click", () => { stopTour(); selectScale(tab.dataset.scaleTab); });
    tab.addEventListener("keydown", (event) => {
      const forward = root.dir === "rtl" ? -1 : 1;
      let next = index;
      if (event.key === "ArrowRight") next = (index + forward + scaleTabs.length) % scaleTabs.length;
      else if (event.key === "ArrowLeft") next = (index - forward + scaleTabs.length) % scaleTabs.length;
      else if (event.key === "ArrowDown") next = (index + 1) % scaleTabs.length;
      else if (event.key === "ArrowUp") next = (index + scaleTabs.length - 1) % scaleTabs.length;
      else if (event.key === "Home") next = 0;
      else if (event.key === "End") next = scaleTabs.length - 1;
      else return;
      event.preventDefault();
      stopTour();
      selectScale(scaleTabs[next].dataset.scaleTab, true);
    });
  });

  // The gallery searches translated descriptions locally and filters one curated collection.
  const toolbar = $("[data-gallery-toolbar]");
  const gallerySearch = $("[data-gallery-search]");
  const filters = $$("[data-filter]");
  const cards = $$("[data-poster-id]");
  const galleryCount = $("[data-gallery-count]");
  const galleryEmpty = $("[data-gallery-empty]");
  const normalize = (value) => value.normalize("NFKD").replace(/\p{M}/gu, "").toLocaleLowerCase().trim();
  let category = "all";
  toolbar.hidden = false;
  function updateGallery() {
    const query = normalize(gallerySearch.value);
    let count = 0;
    for (const card of cards) {
      const matchesCategory = category === "all" || card.dataset.category === category;
      const matchesQuery = normalize(card.dataset.search).includes(query);
      card.hidden = !(matchesCategory && matchesQuery);
      if (!card.hidden) count += 1;
    }
    filters.forEach((button) => button.setAttribute("aria-pressed", String(button.dataset.filter === category)));
    const label = count === 1 ? galleryCount.dataset.countOne : galleryCount.dataset.countMany;
    const number = new Intl.NumberFormat(root.lang).format(count);
    galleryCount.textContent = label.replace("{n}", number);
    galleryEmpty.hidden = count !== 0;
  }
  function resetGallery() {
    category = "all";
    gallerySearch.value = "";
    updateGallery();
  }
  filters.forEach((button) => button.addEventListener("click", () => {
    category = button.dataset.filter;
    updateGallery();
  }));
  gallerySearch.addEventListener("input", updateGallery);
  $("[data-reset-gallery]").addEventListener("click", () => {
    resetGallery();
    filters[0].focus();
  });
  updateGallery();

  // Accessible full-resolution poster viewer and original downloads.
  const dialog = $("[data-poster-dialog]");
  const canUseDialog = typeof dialog.showModal === "function";
  const dialogImage = $("[data-dialog-image]", dialog);
  const dialogMedia = $("[data-dialog-media]", dialog);
  const dialogTitle = $("[data-dialog-title]", dialog);
  const dialogCategory = $("[data-dialog-category]", dialog);
  const dialogDetail = $("[data-dialog-detail]", dialog);
  const dialogDownload = $("[data-dialog-download]", dialog);
  const dialogDirect = $("[data-dialog-direct]", dialog);
  const zoomButton = $("[data-dialog-zoom]", dialog);
  const prevButton = $("[data-dialog-prev]", dialog);
  const nextButton = $("[data-dialog-next]", dialog);
  const closeButton = $("[data-dialog-close]", dialog);
  const dialogCount = $("[data-dialog-count]", dialog);
  const zoomLabel = $("[data-zoom-label]", dialog);
  let activePoster = null;
  let previousFocus = null;

  function setZoom(zoomed) {
    dialogMedia.classList.toggle("is-zoomed", zoomed);
    zoomButton.setAttribute("aria-pressed", String(zoomed));
    zoomLabel.textContent = zoomed ? zoomButton.dataset.labelFit : zoomButton.dataset.labelZoom;
    dialogMedia.scrollTop = 0;
    dialogMedia.scrollLeft = 0;
  }
  function visiblePosters() { return cards.filter((card) => !card.hidden); }
  function showPoster(card, trigger = null) {
    if (!canUseDialog || !card) return false;
    if (card.hidden) resetGallery();
    const original = $("[data-poster-open]", card);
    const originalUrl = original.href;
    activePoster = card;
    const title = $("h3", card).textContent;
    dialogTitle.textContent = title;
    dialogCategory.textContent = card.dataset.categoryLabel;
    dialogImage.alt = title;
    dialogImage.src = originalUrl;
    dialogDownload.href = originalUrl;
    dialogDownload.download = "terrinuum-" + card.dataset.posterId + ".webp";
    dialogDirect.href = originalUrl;
    dialogDetail.replaceChildren($("template[data-poster-detail]", card).content.cloneNode(true));
    setZoom(false);
    const visible = visiblePosters();
    const pos = visible.indexOf(card);
    dialogCount.textContent = (pos + 1) + " / " + visible.length;
    prevButton.disabled = pos <= 0;
    nextButton.disabled = pos >= visible.length - 1;
    if (!dialog.open) {
      previousFocus = trigger || doc.activeElement;
      dialog.showModal();
      doc.body.classList.add("dialog-open");
      closeButton.focus();
    }
    dialog.scrollTop = 0;
    return true;
  }
  function movePoster(delta) {
    const visible = visiblePosters();
    const next = visible.indexOf(activePoster) + delta;
    if (next >= 0 && next < visible.length) showPoster(visible[next]);
  }
  if (canUseDialog) {
    $$("[data-poster-open]").forEach((link) => {
      link.addEventListener("click", (event) => {
        if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || event.button !== 0) return;
        if (showPoster(link.closest("[data-poster-id]"), link)) event.preventDefault();
      });
    });
    $$("[data-open-by-id]").forEach((link) => {
      link.addEventListener("click", (event) => {
        if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
        const card = cards.find((item) => item.dataset.posterId === link.dataset.openById);
        if (showPoster(card, link)) event.preventDefault();
      });
    });
    closeButton.addEventListener("click", () => dialog.close());
    zoomButton.addEventListener("click", () => setZoom(zoomButton.getAttribute("aria-pressed") !== "true"));
    prevButton.addEventListener("click", () => movePoster(-1));
    nextButton.addEventListener("click", () => movePoster(1));
    dialog.addEventListener("click", (event) => { if (event.target === dialog) dialog.close(); });
    dialog.addEventListener("keydown", (event) => {
      if (dialogMedia.classList.contains("is-zoomed") || event.target === dialogMedia) return;
      if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
        event.preventDefault();
        const forward = root.dir === "rtl" ? -1 : 1;
        movePoster(event.key === "ArrowRight" ? forward : -forward);
      }
    });
    dialog.addEventListener("close", () => {
      doc.body.classList.remove("dialog-open");
      dialogImage.removeAttribute("src");
      activePoster = null;
      if (previousFocus && doc.contains(previousFocus)) previousFocus.focus({ preventScroll: true });
      previousFocus = null;
    });
  }

  // Contact: a client-side email draft, not a server form or data collection service.
  const config = globalThis.TERRINUUM_CONFIG || {};
  const rawEmail = String(config.contactEmail || "").trim();
  const publicEmail = /^[^\s@?&#]+@[^\s@?&#]+\.[^\s@?&#]+$/.test(rawEmail) ? rawEmail : "";
  $("[data-email-pending]").hidden = Boolean(publicEmail);
  $("[data-email-ready]").hidden = !publicEmail;
  const emailLink = $("[data-email-link]");
  emailLink.textContent = publicEmail;
  emailLink.href = publicEmail ? "mailto:" + publicEmail : "mailto:";
  const footerEmail = $("[data-footer-email]");
  if (footerEmail) {
    footerEmail.textContent = publicEmail;
    footerEmail.href = publicEmail ? "mailto:" + publicEmail : "mailto:";
    footerEmail.hidden = !publicEmail;
  }

  const form = $("[data-contact-form]");
  const draft = $("[data-draft]");
  const draftText = $("[data-draft-text]");
  const draftStatus = $("[data-draft-status]");
  const mailDraft = $("[data-mail-draft]");
  const mailUnavailable = $("[data-mail-unavailable]");
  form.hidden = false;
  function fieldLabel(id) {
    const label = $("label[for=" + id + "]", form);
    return label.firstChild.textContent.trim();
  }
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    const values = new FormData(form);
    const name = String(values.get("name") || "").trim();
    const visitorEmail = String(values.get("email") || "").trim();
    const organization = String(values.get("organization") || "").trim();
    const topic = String(values.get("topic") || "").trim();
    const message = String(values.get("message") || "").trim();
    const body = [
      form.dataset.greeting, "", message, "",
      fieldLabel("contact-topic") + ": " + topic,
      organization ? fieldLabel("contact-organization") + ": " + organization : "",
      fieldLabel("contact-email") + ": " + visitorEmail, "",
      form.dataset.closing, name,
    ].filter((line, index) => line !== "" || index !== 5).join("\n");
    draftText.value = body;
    draftStatus.textContent = form.dataset.ready;
    draft.hidden = false;
    mailDraft.hidden = !publicEmail;
    mailUnavailable.hidden = Boolean(publicEmail);
    if (publicEmail) {
      mailDraft.href = "mailto:" + publicEmail + "?subject=" + encodeURIComponent(form.dataset.subject + " : " + topic)
        + "&body=" + encodeURIComponent(body);
    }
    draftText.focus();
  });
  $("[data-copy-draft]").addEventListener("click", async () => {
    try {
      if (!navigator.clipboard || !navigator.clipboard.writeText) throw new Error("Clipboard unavailable");
      await navigator.clipboard.writeText(draftText.value);
      draftStatus.textContent = form.dataset.copied;
    } catch {
      draftText.focus();
      draftText.select();
      let copied = false;
      try { copied = doc.execCommand("copy"); } catch { /* Manual option remains available. */ }
      draftStatus.textContent = copied ? form.dataset.copied : form.dataset.copyFailed;
    }
  });
  $("[data-download-draft]").addEventListener("click", () => {
    const blobUrl = URL.createObjectURL(new Blob([draftText.value], { type: "text/plain;charset=utf-8" }));
    const link = doc.createElement("a");
    link.href = blobUrl;
    link.download = "terrinuum-collaboration.txt";
    doc.body.append(link);
    link.click();
    link.remove();
    window.setTimeout(() => URL.revokeObjectURL(blobUrl), 1000);
  });
})();

(() => {
  const s = document.createElement("script");
  s.src = new URL("terrinuum-visuals.js", document.currentScript.src).href;
  document.head.append(s);
})();
