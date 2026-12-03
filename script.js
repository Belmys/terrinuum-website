const SITE_CONFIG = {
  contactEmail: "",
};

const translations = {
  fr: {
    skipLink: "Aller au contenu",
    navExpertise: "Expertise",
    navMethod: "Méthode",
    navResearch: "Recherche",
    navAbout: "À propos",
    navContact: "Contact",
    openMenu: "Ouvrir le menu",
    themeLight: "Clair",
    themeDark: "Sombre",
    heroEyebrow: "ÉCOPHYSIOLOGIE · MODÉLISATION · DATA SCIENCE",
    heroTitleLead: "Comprendre le vivant.",
    heroTitleAccent: "Modéliser ses réponses.",
    heroIntro: "Terrinuum transforme des observations biologiques complexes en modèles explicites, analyses robustes et connaissances actionnables.",
    heroPrimary: "Explorer l’expertise",
    heroSecondary: "Discuter d’une collaboration",
    fieldLabel: "CHAMP DE RÉPONSE · DÉPLACER LE POINTEUR",
    processLabel: "DE L’OBSERVATION À LA PRÉDICTION",
    processMeasure: "Mesurer",
    processFormalize: "Formaliser",
    processEstimate: "Estimer",
    processPredict: "Prédire",
    expertiseIndex: "01 · EXPERTISE",
    expertiseTitle: "Relier mécanismes, données et décisions",
    expertiseIntro: "Une approche intégrée pour étudier les réponses des plantes, éprouver les hypothèses et produire des outils scientifiques durables.",
    expertiseMechanisticTitle: "Modélisation mécaniste",
    expertiseMechanisticText: "Formalisation des processus biologiques, modèles dynamiques, systèmes d’équations et analyse des interactions entre échelles.",
    expertiseDataTitle: "Statistiques et data science",
    expertiseDataText: "Inférence, calibration, quantification des incertitudes, validation et pipelines reproductibles pour données expérimentales.",
    expertiseExperimentTitle: "Stratégie expérimentale",
    expertiseExperimentText: "Alignement entre question scientifique, protocole, variables observables et capacité du modèle à discriminer les hypothèses.",
    expertiseSoftwareTitle: "Logiciels scientifiques",
    expertiseSoftwareText: "Conception d’outils transparents, testables et maintenables, de l’exploration des données à la simulation et la visualisation.",
    methodIndex: "02 · MÉTHODE",
    methodTitle: "La rigueur avant la complexité",
    methodIntro: "Chaque projet commence par une question précise et se termine par un résultat interprétable, documenté et réutilisable.",
    methodFrameTitle: "Cadrer",
    methodFrameText: "Définir la question, les hypothèses, les échelles pertinentes et les critères de réussite.",
    methodBuildTitle: "Construire",
    methodBuildText: "Choisir le niveau de mécanisme utile et expliciter les hypothèses dans une structure testable.",
    methodTestTitle: "Éprouver",
    methodTestText: "Confronter le modèle aux données, analyser la sensibilité et caractériser l’incertitude.",
    methodTransferTitle: "Transmettre",
    methodTransferText: "Livrer des résultats lisibles, du code documenté et une autonomie durable pour les équipes.",
    researchIndex: "03 · RECHERCHE",
    researchTitle: "Interroger les réponses des plantes dans un environnement changeant",
    researchIntro: "Terrinuum développe des cadres quantitatifs pour relier processus physiologiques, variabilité environnementale et dynamiques observées.",
    researchPhysTitle: "Écophysiologie quantitative",
    researchPhysText: "Représenter les mécanismes et leurs compromis pour interpréter les trajectoires biologiques.",
    researchModelTitle: "Modèles multi-échelles",
    researchModelText: "Relier les niveaux d’organisation sans perdre la traçabilité des hypothèses.",
    researchUncertaintyTitle: "Incertitude et identifiabilité",
    researchUncertaintyText: "Distinguer ce que les données permettent d’apprendre de ce qui reste indéterminé.",
    researchReproTitle: "Science reproductible",
    researchReproText: "Structurer analyses, simulations et visualisations pour rendre les résultats vérifiables.",
    aboutIndex: "04 · À PROPOS",
    aboutTitle: "Une pratique de recherche conçue pour durer",
    aboutTextOne: "Terrinuum associe écophysiologie végétale, modélisation mathématique mécaniste, statistiques et développement logiciel dans une même démarche scientifique.",
    aboutTextTwo: "L’objectif n’est pas de produire le modèle le plus complexe, mais celui qui répond clairement à la question, respecte les données disponibles et reste compréhensible par les personnes qui l’utiliseront.",
    principleOne: "Hypothèses explicites",
    principleTwo: "Méthodes reproductibles",
    principleThree: "Code maintenable",
    principleFour: "Interprétation biologique",
    contactIndex: "05 · CONTACT",
    contactTitle: "Une question scientifique à formaliser ?",
    contactText: "Présentez le contexte, les données disponibles et la décision que votre analyse doit éclairer. Nous identifierons ensemble la prochaine étape utile.",
    contactPending: "Adresse de contact à connecter avant publication.",
    contactButton: "Écrire à Terrinuum",
    footerTagline: "Science des plantes · Modèles · Données",
    footerRights: "Tous droits réservés",
  },
  en: {
    skipLink: "Skip to content",
    navExpertise: "Expertise",
    navMethod: "Method",
    navResearch: "Research",
    navAbout: "About",
    navContact: "Contact",
    openMenu: "Open menu",
    themeLight: "Light",
    themeDark: "Dark",
    heroEyebrow: "PLANT ECOPHYSIOLOGY · MODELLING · DATA SCIENCE",
    heroTitleLead: "Understand living systems.",
    heroTitleAccent: "Model their responses.",
    heroIntro: "Terrinuum turns complex biological observations into explicit models, robust analyses and decision-ready knowledge.",
    heroPrimary: "Explore the expertise",
    heroSecondary: "Discuss a collaboration",
    fieldLabel: "RESPONSE FIELD · MOVE THE POINTER",
    processLabel: "FROM OBSERVATION TO PREDICTION",
    processMeasure: "Measure",
    processFormalize: "Formalise",
    processEstimate: "Estimate",
    processPredict: "Predict",
    expertiseIndex: "01 · EXPERTISE",
    expertiseTitle: "Connecting mechanisms, data and decisions",
    expertiseIntro: "An integrated approach to investigate plant responses, test hypotheses and build durable scientific tools.",
    expertiseMechanisticTitle: "Mechanistic modelling",
    expertiseMechanisticText: "Formalising biological processes through dynamic models, equation systems and cross-scale interaction analysis.",
    expertiseDataTitle: "Statistics and data science",
    expertiseDataText: "Inference, calibration, uncertainty quantification, validation and reproducible pipelines for experimental data.",
    expertiseExperimentTitle: "Experimental strategy",
    expertiseExperimentText: "Aligning the scientific question, protocol, observables and the model’s ability to distinguish competing hypotheses.",
    expertiseSoftwareTitle: "Scientific software",
    expertiseSoftwareText: "Designing transparent, testable and maintainable tools from data exploration to simulation and visualisation.",
    methodIndex: "02 · METHOD",
    methodTitle: "Rigour before complexity",
    methodIntro: "Every project begins with a precise question and ends with an interpretable, documented and reusable result.",
    methodFrameTitle: "Frame",
    methodFrameText: "Define the question, hypotheses, relevant scales and success criteria.",
    methodBuildTitle: "Build",
    methodBuildText: "Choose the useful level of mechanism and express assumptions in a testable structure.",
    methodTestTitle: "Challenge",
    methodTestText: "Confront the model with data, analyse sensitivity and characterise uncertainty.",
    methodTransferTitle: "Transfer",
    methodTransferText: "Deliver readable results, documented code and lasting autonomy for the team.",
    researchIndex: "03 · RESEARCH",
    researchTitle: "Investigating plant responses in a changing environment",
    researchIntro: "Terrinuum develops quantitative frameworks linking physiological processes, environmental variability and observed dynamics.",
    researchPhysTitle: "Quantitative ecophysiology",
    researchPhysText: "Representing mechanisms and trade-offs to interpret biological trajectories.",
    researchModelTitle: "Multi-scale models",
    researchModelText: "Connecting levels of organisation while retaining a traceable chain of assumptions.",
    researchUncertaintyTitle: "Uncertainty and identifiability",
    researchUncertaintyText: "Separating what the data can reveal from what remains undetermined.",
    researchReproTitle: "Reproducible science",
    researchReproText: "Structuring analyses, simulations and visualisations so results can be verified.",
    aboutIndex: "04 · ABOUT",
    aboutTitle: "A research practice built to last",
    aboutTextOne: "Terrinuum brings together plant ecophysiology, mechanistic mathematical modelling, statistics and software development within one scientific practice.",
    aboutTextTwo: "The aim is not to produce the most complex model, but the model that answers the question clearly, respects the available data and remains understandable to the people who will use it.",
    principleOne: "Explicit assumptions",
    principleTwo: "Reproducible methods",
    principleThree: "Maintainable code",
    principleFour: "Biological interpretation",
    contactIndex: "05 · CONTACT",
    contactTitle: "A scientific question to formalise?",
    contactText: "Describe the context, available data and the decision your analysis needs to inform. Together, we can identify the next useful step.",
    contactPending: "Contact address to be connected before publication.",
    contactButton: "Write to Terrinuum",
    footerTagline: "Plant science · Models · Data",
    footerRights: "All rights reserved",
  },
};

const root = document.documentElement;
const languageButton = document.querySelector("[data-language]");
const themeButton = document.querySelector("[data-theme-toggle]");
const menuButton = document.querySelector("[data-menu-toggle]");
const mobileMenu = document.querySelector("[data-mobile-menu]");
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

function setLanguage(language) {
  const lang = translations[language] ? language : "fr";
  const dictionary = translations[lang];
  root.lang = lang;
  document.querySelectorAll("[data-i18n]").forEach((element) => {
    const key = element.dataset.i18n;
    if (dictionary[key]) element.textContent = dictionary[key];
  });
  document.querySelector("[data-language-current]").textContent = lang.toUpperCase();
  document.querySelector("[data-language-next]").textContent = lang === "fr" ? "EN" : "FR";
  languageButton.setAttribute("aria-label", lang === "fr" ? "Switch to English" : "Passer en français");
  themeButton.setAttribute("aria-label", root.dataset.theme === "dark" ? dictionary.themeLight : dictionary.themeDark);
  document.title = lang === "fr"
    ? "Terrinuum | Écophysiologie, modélisation et data science"
    : "Terrinuum | Plant ecophysiology, modelling and data science";
  localStorage.setItem("terrinuum-language", lang);
  const url = new URL(window.location.href);
  if (lang === "en") url.searchParams.set("lang", "en");
  else url.searchParams.delete("lang");
  history.replaceState({}, "", url);
  updateThemeLabel();
}

function updateThemeLabel() {
  const lang = root.lang || "fr";
  const dark = root.dataset.theme === "dark";
  document.querySelector("[data-theme-label]").textContent = dark ? translations[lang].themeDark : translations[lang].themeLight;
  themeButton.setAttribute("aria-label", dark ? translations[lang].themeLight : translations[lang].themeDark);
  document.querySelector('meta[name="theme-color"]').setAttribute("content", dark ? "#111a15" : "#f3f0e6");
}

function setTheme(theme) {
  root.dataset.theme = theme;
  localStorage.setItem("terrinuum-theme", theme);
  updateThemeLabel();
}

function closeMenu() {
  menuButton.setAttribute("aria-expanded", "false");
  mobileMenu.hidden = true;
  document.body.classList.remove("menu-open");
}

languageButton.addEventListener("click", () => setLanguage(root.lang === "fr" ? "en" : "fr"));
themeButton.addEventListener("click", () => setTheme(root.dataset.theme === "dark" ? "light" : "dark"));
menuButton.addEventListener("click", () => {
  const isOpen = menuButton.getAttribute("aria-expanded") === "true";
  menuButton.setAttribute("aria-expanded", String(!isOpen));
  mobileMenu.hidden = isOpen;
  document.body.classList.toggle("menu-open", !isOpen);
});
mobileMenu.querySelectorAll("a").forEach((link) => link.addEventListener("click", closeMenu));
window.addEventListener("resize", () => {
  if (window.innerWidth > 960) closeMenu();
});

const requestedLanguage = new URL(window.location.href).searchParams.get("lang");
const storedLanguage = localStorage.getItem("terrinuum-language");
setLanguage(requestedLanguage || storedLanguage || "fr");

const storedTheme = localStorage.getItem("terrinuum-theme");
const preferredTheme = window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
setTheme(storedTheme || preferredTheme);

document.querySelector("[data-year]").textContent = new Date().getFullYear();

const contactLink = document.querySelector("[data-contact-link]");
const contactPlaceholder = document.querySelector("[data-contact-placeholder]");
if (SITE_CONFIG.contactEmail) {
  contactLink.href = `mailto:${SITE_CONFIG.contactEmail}`;
  contactLink.hidden = false;
  contactPlaceholder.hidden = true;
}

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);
document.querySelectorAll(".reveal").forEach((element) => revealObserver.observe(element));

const header = document.querySelector("[data-header]");
const sections = [...document.querySelectorAll("main section[id]")];
const navLinks = [...document.querySelectorAll(".desktop-nav a")];

function updateScrollState() {
  header.classList.toggle("is-scrolled", window.scrollY > 20);
  const marker = window.scrollY + 160;
  let active = "";
  sections.forEach((section) => {
    if (section.offsetTop <= marker) active = section.id;
  });
  navLinks.forEach((link) => {
    const matches = link.getAttribute("href") === `#${active}`;
    if (matches) link.setAttribute("aria-current", "true");
    else link.removeAttribute("aria-current");
  });
}

window.addEventListener("scroll", updateScrollState, { passive: true });
updateScrollState();

function createResponseField(canvas) {
  const context = canvas.getContext("2d");
  const pointer = { x: 0.72, y: 0.48, targetX: 0.72, targetY: 0.48 };
  let width = 0;
  let height = 0;
  let start = performance.now();
  let frame;

  function resize() {
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    const rect = canvas.getBoundingClientRect();
    width = rect.width;
    height = rect.height;
    canvas.width = Math.round(width * ratio);
    canvas.height = Math.round(height * ratio);
    context.setTransform(ratio, 0, 0, ratio, 0, 0);
  }

  function draw(now) {
    const elapsed = (now - start) / 1000;
    pointer.x += (pointer.targetX - pointer.x) * 0.035;
    pointer.y += (pointer.targetY - pointer.y) * 0.035;
    context.clearRect(0, 0, width, height);

    const styles = getComputedStyle(root);
    const lineColor = styles.getPropertyValue("--line-strong").trim();
    const accent = styles.getPropertyValue("--accent").trim();
    const spacing = 18;
    const rows = Math.ceil(height / spacing) + 2;

    for (let row = 0; row < rows; row += 1) {
      const baseY = row * spacing;
      context.beginPath();
      for (let x = -10; x <= width + 10; x += 8) {
        const dx = x - pointer.x * width;
        const dy = baseY - pointer.y * height;
        const radius = Math.sqrt(dx * dx + dy * dy);
        const influence = Math.max(0, 1 - radius / Math.min(width * 0.42, 470));
        const wave = Math.sin(dx * 0.026 - elapsed * 0.9 + row * 0.2) * 26 * influence * influence;
        const envelope = Math.sin((x / Math.max(width, 1)) * Math.PI) * 3;
        const y = baseY + wave + envelope * influence;
        if (x === -10) context.moveTo(x, y);
        else context.lineTo(x, y);
      }
      context.strokeStyle = lineColor;
      context.lineWidth = 0.85;
      context.stroke();

      if (row % 4 === 0) {
        const x = pointer.x * width + Math.cos(row * 1.7) * 115;
        const dx = x - pointer.x * width;
        const influence = Math.max(0, 1 - Math.abs(dx) / 260);
        if (influence > 0.2) {
          context.beginPath();
          context.arc(x, baseY + Math.sin(dx * 0.026 - elapsed * 0.9 + row * 0.2) * 26, 1.7, 0, Math.PI * 2);
          context.fillStyle = accent;
          context.fill();
        }
      }
    }

    const fieldTime = document.querySelector("[data-field-time]");
    if (fieldTime) fieldTime.textContent = `t = ${elapsed.toFixed(1).padStart(5, "0")} s`;
    if (!prefersReducedMotion.matches) frame = requestAnimationFrame(draw);
  }

  canvas.addEventListener("pointermove", (event) => {
    const rect = canvas.getBoundingClientRect();
    pointer.targetX = (event.clientX - rect.left) / rect.width;
    pointer.targetY = (event.clientY - rect.top) / rect.height;
  });
  canvas.addEventListener("pointerleave", () => {
    pointer.targetX = 0.72;
    pointer.targetY = 0.48;
  });
  window.addEventListener("resize", resize);
  prefersReducedMotion.addEventListener("change", () => {
    cancelAnimationFrame(frame);
    start = performance.now();
    draw(start);
  });
  resize();
  draw(start);
}

const responseCanvas = document.querySelector("[data-response-field]");
if (responseCanvas) createResponseField(responseCanvas);
