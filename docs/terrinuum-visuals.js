/* Terrinuum V3: optional visual extension. No dependencies or external requests.
 * Place this file in docs/. Load it once from the end of docs/script.js:
 * (() => { const s = document.createElement("script"); s.src = new URL("terrinuum-visuals.js", document.currentScript.src).href; document.head.append(s); })();
 * Photos already in the published repository: docs/assets/imagery/photographs/01-soil.jpg,
 * 02-plant.jpg, 03-plot.jpg, 04-landscape.jpg, 05-ecosystem.jpg.
 * Source labels identify consultation references, not verified photographers or licenses.
 * Concise captions link to a collapsible image-credits section in the footer.
 */
(() => {
  "use strict";
  const doc = document;
  const current = doc.currentScript;
  const hero = doc.querySelector(".hero");
  const content = hero?.querySelector(".hero-content");
  const stage = doc.querySelector(".living-stage");
  if (!current?.src || !hero || !content || !stage || hero.querySelector(".tv-orbit")) return;

  // Resolve local files relative to the script, in EN, FR and AR and on file://.
  const base = new URL(".", current.src);
  const language = doc.documentElement.lang.toLowerCase().split("-")[0];
  const labels = {
    en: {
      title: "Earth observation in motion", simulation: "Conceptual optical field of view and illustrative map; not live satellite data.", terrain: "Illustrative landscape", photo: "Image source", observation: "Surface observation", mapping: "Illustrative mapping",
      creditsTitle: "Image credits",
      creditsNotice: "The links below identify consultation sources, not verified photographer credits or licenses. Photographer and reuse rights have not been verified. Confirm authorization before public reuse. The photographs are cropped to fit the display; the original image files are unchanged.",
      scaleNames: { soil: "Soil", plant: "Plant", plot: "Plot", landscape: "Landscape", ecosystem: "Ecosystem" },
    },
    fr: {
      title: "L’observation de la Terre en mouvement", simulation: "Champ de visée optique et carte illustratifs : aucune donnée satellitaire en direct.", terrain: "Paysage illustratif", photo: "Source de l’image", observation: "Observation de surface", mapping: "Cartographie illustrative",
      creditsTitle: "Crédits photographiques",
      creditsNotice: "Les liens ci-dessous identifient les sources de consultation, et non des crédits d’auteur ou des licences vérifiés. Les auteurs et droits de réutilisation ne sont pas vérifiés. Confirmez les autorisations avant toute réutilisation publique. Les photographies sont recadrées à l’affichage ; les fichiers originaux restent inchangés.",
      scaleNames: { soil: "Sol", plant: "Plante", plot: "Parcelle", landscape: "Paysage", ecosystem: "Écosystème" },
    },
    ar: {
      title: "رصد الأرض أثناء الحركة", simulation: "مجال رؤية بصري وخريطة توضيحيان، وليسا بيانات أقمار صناعية مباشرة.", terrain: "مشهد طبيعي توضيحي", photo: "مصدر الصورة", observation: "رصد السطح", mapping: "خرائط توضيحية",
      creditsTitle: "مصادر الصور وحقوقها",
      creditsNotice: "تحدد الروابط أدناه المراجع التي عُرضت فيها الصور، ولا تمثل إثباتًا لهوية المصور أو الترخيص. لم يتم التحقق من حقوق إعادة الاستخدام أو هوية المصورين. يجب التأكد من الإذن قبل إعادة الاستخدام العلني. تُقتص الصور عند العرض، بينما تبقى الملفات الأصلية دون تغيير.",
      scaleNames: { soil: "التربة", plant: "النبات", plot: "القطعة الزراعية", landscape: "المشهد الطبيعي", ecosystem: "النظام البيئي" },
    },
  }[language] || null;
  if (!labels) return;

  // The owner supplied these image references. Verify reuse rights before publication.
  // Source labels must not be mistaken for photographer credits or open licenses.
  const photos = {
    soil: {
      file: "01-soil.jpg", sourceLabel: "Infobae / SisINTA",
      source: "https://www.infobae.com/revista-chacra/2025/07/02/lanzan-un-mapa-digital-que-revela-los-secretos-de-los-suelos-argentinos/?outputType=amp-type",
      alt: { en: "Exposed soil profile with a measuring rod and labelled horizons", fr: "Profil de sol avec une échelle de mesure et des horizons identifiés", ar: "قطاع تربة مع مقياس للقياس وآفاق محددة" },
      position: "10% 50%",
    },
    plant: {
      file: "02-plant.jpg", sourceLabel: "Green corn field (shared reference)",
      source: "https://chatgpt.com/s/i_6b13763e29a48191a765d0cae9e3f70f",
      alt: { en: "Close view of young maize plants in cultivated soil", fr: "Vue rapprochée de jeunes plants de maïs dans un sol cultivé", ar: "لقطة قريبة لنباتات الذرة الصغيرة في تربة مزروعة" },
      position: "50% 72%",
    },
    plot: {
      file: "03-plot.jpg", sourceLabel: "Wagga Wagga Agricultural Institute (NSW DPI)",
      source: "https://www.dpird.nsw.gov.au/dpi/about-us/research-and-development/centres/wagga-wagga-agricultural-institute",
      alt: { en: "Aerial view of experimental crop plots", fr: "Vue aérienne de parcelles agricoles expérimentales", ar: "صورة جوية لقطع زراعية تجريبية" },
      position: "50% 50%",
    },
    landscape: {
      file: "04-landscape.jpg", sourceLabel: "Terceira Island, Azores (shared reference)",
      source: "https://chatgpt.com/s/i_6b137660a2f8819188d48dd6ab096d28",
      alt: { en: "Aerial view of a mosaic of agricultural fields", fr: "Vue aérienne d’une mosaïque de parcelles agricoles", ar: "صورة جوية لفسيفساء من الحقول الزراعية" },
      position: "50% 50%",
    },
    ecosystem: {
      file: "05-ecosystem.jpg", sourceLabel: "Euractiv / Rapporteur",
      source: "https://www.rapporteur.com/news/europes-conifer-trees-severely-impacted-by-climate-change-urgent-action-needed/",
      alt: { en: "Aerial photograph of a river bordered by forest", fr: "Photographie aérienne d’une rivière bordée de forêt", ar: "صورة جوية لنهر تحيط به الغابات" },
      position: "50% 50%",
    },
  };

  // All graphics are original SVG/CSS. The green/yellow polygons are synthetic.
  const style = doc.createElement("style");
  style.textContent = `
    .tv-orbit { min-width:0; margin:0; inline-size:min(100%,720px); justify-self:center; align-self:center; color:#f1f8e9; position:relative; }
    .tv-orbit-title { color:#eef6db; font-weight:680; font-size:clamp(1.05rem,1.35vw,1.3rem); margin:0 0 .65rem; }
    .tv-orbit-scene { position:relative; overflow:hidden; isolation:isolate; aspect-ratio:3/2; border:1px solid #a6d39b80; border-radius:18px; background:radial-gradient(ellipse at 10% 0%,#577f70,#153f40 54%,#183a26); box-shadow:0 22px 60px #092b2699; direction:ltr; }
    .tv-terrain { position:absolute; inset:28% 0 0; width:100%; height:72%; object-fit:cover; object-position:center; opacity:.88; }
    .tv-orbit-scene::after { content:""; position:absolute; inset:28% 0 0; pointer-events:none; z-index:0; background:linear-gradient(180deg,#254a4233,transparent 30%,#0b2e2566); }
    .tv-orbit-svg { position:absolute; width:100%; height:100%; inset:0; z-index:1; pointer-events:none; overflow:hidden; }
    .tv-field-grid { stroke:#e4f9db; stroke-opacity:.53; fill:none; stroke-width:1.15; vector-effect:non-scaling-stroke; }
    .tv-map-result { opacity:.76; }
    .tv-map-cell { stroke:#e4f7c9; stroke-opacity:.85; stroke-width:1.2; }
    .tv-pass { animation:tv-pass 13s linear infinite; }
    .tv-reveal { transform-origin:0 0; animation:tv-reveal 13s linear infinite; }
    .tv-orbit-tag { position:absolute; z-index:2; inset-inline-start:12px; bottom:12px; max-width:90%; display:flex; flex-wrap:wrap; gap:5px; color:#eef6e9; direction:inherit; }
    [dir="rtl"] .tv-orbit-tag { direction:rtl; }
    .tv-orbit-tag span { display:inline-flex; align-items:center; gap:6px; padding:5px 8px; border:1px solid #b8d4aa66; border-radius:6px; background:#12392ee8; font-size:.72rem; line-height:1.25; }
    .tv-orbit-tag i { flex:none; width:8px; height:8px; border-radius:2px; background:#c9ead3; }
    .tv-orbit-tag span+span i { background:linear-gradient(135deg,#e4c95c,#82c776); }
    .tv-orbit figcaption { color:#e5eddc; margin-top:.75rem; font-size:.82rem; line-height:1.48; }
    .tv-orbit-source { display:block; color:#d6e8c9; margin-top:.3rem; font-size:.74rem; overflow-wrap:anywhere; }
    .tv-orbit-source a,.tv-photo-credit a { color:inherit; text-decoration:underline; text-underline-offset:.15em; }
    .tv-image-credits { margin-block-start:0; border-block-start:0; scroll-margin-top:7rem; }
    .tv-image-credits .tv-credit-toggle { flex:none; font-size:1.25rem; font-weight:400; line-height:1; transition:transform .2s ease; }
    .tv-image-credits[open] .tv-credit-toggle { transform:rotate(45deg); }
    .tv-image-credits .tv-credit-list { list-style:none; margin:.85rem 0 .25rem; padding:0; display:grid; grid-template-columns:repeat(auto-fit,minmax(min(220px,100%),1fr)); gap:1rem 1.35rem; }
    .tv-image-credits .tv-credit-list li { border-inline-start:2px solid #6b9676; padding-inline-start:.75rem; min-width:0; overflow-wrap:anywhere; scroll-margin-top:7rem; }
    .tv-image-credits .tv-credit-list strong { display:block; color:#ecf4e9; font-size:.9rem; margin-block-end:.25rem; }
    .tv-image-credits .tv-credit-list a { display:inline-block; font-size:.86rem; }
    .tv-image-credits .tv-credits-note { color:#c4d4c3; line-height:1.55; }
    @media(prefers-reduced-motion:reduce) { .tv-image-credits .tv-credit-toggle { transition:none; } }
    @keyframes tv-pass { 0% { transform:translate(-130px,2px); opacity:0; } 8% { opacity:1; } 82% { opacity:1; } 96%,100% { transform:translate(510px,-12px); opacity:0; } }
    @keyframes tv-reveal { 0%,10% { transform:scaleX(0); } 88%,100% { transform:scaleX(1); } }
    .tv-orbit[data-in-view="no"] .tv-pass,.tv-orbit[data-in-view="no"] .tv-reveal,.tv-orbit[data-document-hidden="yes"] .tv-pass,.tv-orbit[data-document-hidden="yes"] .tv-reveal { animation-play-state:paused; }
    html[data-motion="off"] .tv-pass { animation:none; transform:translate(224px,-4px); opacity:1; }
    html[data-motion="off"] .tv-reveal { animation:none; transform:scaleX(1); }
    @media(prefers-reduced-motion:reduce) { .tv-pass { animation:none; transform:translate(224px,-4px); opacity:1; } .tv-reveal { animation:none; transform:scaleX(1); } }
    @media(min-width:1120px) {
      .hero.tv-enhanced .hero-inner { display:grid; grid-template-columns:minmax(0,1.27fr) minmax(0,1fr); grid-template-areas:"copy orbit" "footer footer"; align-items:center; column-gap:clamp(1.5rem,4vw,4rem); row-gap:2.4rem; }
      .hero.tv-enhanced .hero-content { grid-area:copy; min-width:0; padding-block-end:0; }
      .hero.tv-enhanced h1 { font-size:clamp(3.2rem,5.2vw,6.05rem); }
      .hero.tv-enhanced .hero-intro { font-size:clamp(1.03rem,1.45vw,1.25rem); }
      .hero.tv-enhanced .tv-orbit { grid-area:orbit; }
      .hero.tv-enhanced .hero-bottom { grid-area:footer; }
    }
    @media(max-width:1119px) {
      .hero.tv-enhanced .hero-content { padding-block-end:1.8rem; }
      .hero.tv-enhanced .tv-orbit { margin-block-end:2rem; align-self:flex-start; }
    }
    @media(max-width:620px) { .tv-orbit-scene { border-radius:12px; } .tv-orbit-tag { bottom:8px; inset-inline-start:8px; } .tv-orbit-tag span { font-size:.65rem; } }
    .wave-stage .scale-node.tv-photo-ready { position:relative; overflow:hidden; padding:0; }
    .wave-stage .scale-node.tv-photo-ready img { position:absolute; width:100%; height:100%; max-width:none; inset:0; object-fit:cover; display:block; border-radius:50%; }
    .wave-stage .scale-node.tv-photo-ready .icon { display:none; }
    .wave-stage .scale-tab[aria-selected="true"] .scale-node.tv-photo-ready { border-color:#e4f9b4; outline:2px solid #cce88c; outline-offset:3px; }
    .living-stage .scale-visual.tv-photo-ready { min-height:265px; padding:1rem; align-content:end; justify-items:start; place-content:end stretch; color:#fff; background:#183a2a; display:grid; gap:.4rem; }
    .scale-visual.tv-photo-ready > .tv-scale-image { position:absolute; width:100%; height:100%; inset:0; object-fit:cover; z-index:-2; }
    .scale-visual.tv-photo-ready::before { inset:0; width:100%; height:100%; border:0; border-radius:0; opacity:1; z-index:-1; background:linear-gradient(0deg,#09291fe8 0%,#102f2380 24%,transparent 62%); }
    .scale-visual.tv-photo-ready::after,.scale-visual.tv-photo-ready > .scale-big { display:none; }
    .scale-visual.tv-photo-ready > p { margin:0; color:#fff; font-size:1.25rem; text-shadow:0 1px 4px #10291f; }
    .tv-photo-credit { color:#f1f6e9; font-size:.72rem; line-height:1.35; max-width:100%; overflow-wrap:anywhere; }
    @media(max-width:620px) { .living-stage .scale-visual.tv-photo-ready { min-height:clamp(185px,52vw,260px); } }
    @media print { .tv-orbit { display:none !important; } }
  `;
  doc.head.append(style);

  // Keep the attribution and rights information accessible without crowding the
  // main experience. Native details/summary is keyboard-operable in all locales.
  function externalReference(meta) {
    const link = doc.createElement("a");
    link.href = meta.source;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.textContent = meta.sourceLabel;
    return link;
  }

  function createImageCredits() {
    const footer = doc.querySelector(".site-footer");
    if (!footer) return null;
    const existing = doc.getElementById("image-credits");
    if (existing) return existing;

    const details = doc.createElement("details");
    details.id = "image-credits";
    details.className = "privacy-details tv-image-credits";
    const summary = doc.createElement("summary");
    const title = doc.createElement("span");
    title.textContent = labels.creditsTitle;
    const toggle = doc.createElement("span");
    toggle.className = "tv-credit-toggle";
    toggle.textContent = "+";
    toggle.setAttribute("aria-hidden", "true");
    summary.append(title, toggle);

    const body = doc.createElement("div");
    const note = doc.createElement("p");
    note.className = "tv-credits-note";
    note.textContent = labels.creditsNotice;
    const list = doc.createElement("ul");
    list.className = "tv-credit-list";
    for (const [key, meta] of Object.entries(photos)) {
      const item = doc.createElement("li");
      item.id = `image-credit-${key}`;
      const name = doc.createElement("strong");
      name.textContent = labels.scaleNames[key];
      item.append(name, externalReference(meta));
      list.append(item);
    }
    body.append(note, list);
    details.append(summary, body);
    const bottom = footer.querySelector(".footer-bottom");
    if (bottom) bottom.before(details);
    else footer.append(details);
    if (window.location.hash === "#image-credits" || window.location.hash.startsWith("#image-credit-")) {
      details.open = true;
    }
    return details;
  }
  const imageCredits = createImageCredits();

  const figure = doc.createElement("figure");
  figure.className = "tv-orbit";
  figure.setAttribute("aria-labelledby", "tv-orbit-title");
  figure.innerHTML = `
    <p class="tv-orbit-title" id="tv-orbit-title"></p>
    <div class="tv-orbit-scene">
      <img class="tv-terrain" alt="" decoding="async">
      <svg class="tv-orbit-svg" viewBox="0 0 600 400" aria-hidden="true" focusable="false">
        <defs>
          <linearGradient id="tv-swath" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stop-color="#dceff7" stop-opacity=".05"/><stop offset="1" stop-color="#d6f7e2" stop-opacity=".36"/>
          </linearGradient>
          <linearGradient id="tv-body" x1="0" x2="1" y1="0" y2="1">
            <stop offset="0" stop-color="#e2efef"/><stop offset=".48" stop-color="#9cbbbf"/><stop offset="1" stop-color="#34525a"/>
          </linearGradient>
          <linearGradient id="tv-panel" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#244d78"/><stop offset="1" stop-color="#0d2540"/></linearGradient>
          <pattern id="tv-cells" width="12" height="10" patternUnits="userSpaceOnUse"><rect width="12" height="10" fill="url(#tv-panel)" stroke="#9ebdcf" stroke-width=".75"/></pattern>
          <clipPath id="tv-map-clip"><rect class="tv-reveal" x="0" y="0" width="600" height="400"/></clipPath>
        </defs>
        <g opacity=".29" fill="none" stroke="#c3e6d7" stroke-width=".8"><path d="M-20 66 Q278 -16 630 38"/><path d="M-20 87 Q278 5 630 59"/></g>
        <g class="tv-field-grid">
          <path d="M33 224 493 168 580 347 82 382Z M46 270 519 220 M62 325 548 281 M132 211 179 375 M242 198 289 368 M358 184 408 359 M459 172 520 350"/>
        </g>
        <g class="tv-map-result" clip-path="url(#tv-map-clip)">
          <path class="tv-map-cell" fill="#8bca67" d="M33 224 132 211 143 260 46 270Z"/>
          <path class="tv-map-cell" fill="#c9d66e" d="M132 211 242 198 256 248 143 260Z"/>
          <path class="tv-map-cell" fill="#66bb88" d="M242 198 358 184 375 236 256 248Z"/>
          <path class="tv-map-cell" fill="#e0c25d" d="M358 184 459 172 481 224 375 236Z"/>
          <path class="tv-map-cell" fill="#9cbf63" d="M459 172 493 168 519 220 481 224Z"/>
          <path class="tv-map-cell" fill="#e9cd74" d="M46 270 143 260 160 315 62 325Z"/>
          <path class="tv-map-cell" fill="#4b9f75" d="M143 260 256 248 271 303 160 315Z"/>
          <path class="tv-map-cell" fill="#99cc70" d="M256 248 375 236 391 293 271 303Z"/>
          <path class="tv-map-cell" fill="#70b983" d="M375 236 481 224 501 286 391 293Z"/>
          <path class="tv-map-cell" fill="#b5c968" d="M481 224 519 220 548 281 501 286Z"/>
          <path class="tv-map-cell" fill="#73b879" d="M62 325 160 315 179 375 82 382Z"/>
          <path class="tv-map-cell" fill="#a3d18b" d="M160 315 271 303 289 368 179 375Z"/>
          <path class="tv-map-cell" fill="#d4c35f" d="M271 303 391 293 408 359 289 368Z"/>
          <path class="tv-map-cell" fill="#6cba9b" d="M391 293 501 286 520 350 408 359Z"/>
          <path class="tv-map-cell" fill="#e7d98a" d="M501 286 548 281 580 347 520 350Z"/>
        </g>
        <g class="tv-pass">
          <path d="M94 85 5 286 58 333 167 315 111 85Z" fill="url(#tv-swath)" stroke="#ddfae6" stroke-opacity=".52" stroke-width="1.05"/>
          <path d="M5 286 113 265 167 315 58 333Z" fill="#cbf4dc" fill-opacity=".16" stroke="#e7ffed" stroke-width="2"/>
          <path d="M39 301 137 283 M55 317 152 300" stroke="#ebfff0" stroke-opacity=".72" stroke-width="1.3"/>
          <g transform="translate(101 69) rotate(13)">
            <path d="M-24 0H-75 M24 0H75" stroke="#c4dedb" stroke-width="5"/>
            <rect x="-96" y="-18" width="69" height="35" rx="1.5" fill="url(#tv-cells)" stroke="#cbdde0" stroke-width="1.6"/>
            <rect x="27" y="-18" width="69" height="35" rx="1.5" fill="url(#tv-cells)" stroke="#cbdde0" stroke-width="1.6"/>
            <path d="M-18 -21 11 -25 24 -10 21 19 -4 25 -21 12Z" fill="url(#tv-body)" stroke="#e6f3f1" stroke-width="1.4"/>
            <path d="M-9 -13 10 -16 17 -6 13 6 -6 9 -15 -1Z" fill="#33525a" stroke="#e5edef"/>
            <ellipse cx="1" cy="13" rx="12" ry="7" fill="#182c38" stroke="#deebd9" stroke-width="1.5"/>
            <ellipse cx="1" cy="14" rx="7" ry="4" fill="#4a7f88"/>
            <path d="M12 -24 18 -37 22 -38" stroke="#d9e5d6" stroke-width="1.8" fill="none"/>
          </g>
        </g>
      </svg>
      <div class="tv-orbit-tag"><span><i></i><b></b></span><span><i></i><b></b></span></div>
    </div>
    <figcaption><span class="tv-orbit-explanation"></span><span class="tv-orbit-source"></span></figcaption>`;

  const terrain = figure.querySelector(".tv-terrain");
  const terrainCredit = figure.querySelector(".tv-orbit-source");
  figure.querySelector(".tv-orbit-title").textContent = labels.title;
  figure.querySelector(".tv-orbit-explanation").textContent = labels.simulation;
  const tags = figure.querySelectorAll(".tv-orbit-tag b");
  tags[0].textContent = labels.observation;
  tags[1].textContent = labels.mapping;
  terrain.src = new URL("assets/imagery/living-landscape-small.webp", base).href;
  terrainCredit.textContent = labels.terrain;
  content.after(figure);
  hero.classList.add("tv-enhanced");

  // Offscreen or background-tab animation is suspended. The original V3 pause
  // control and system preference determine the static accessible alternative.
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver((entries) => {
      figure.dataset.inView = entries.some((entry) => entry.isIntersecting) ? "yes" : "no";
    });
    observer.observe(figure);
  }
  const updateVisibility = () => { figure.dataset.documentHidden = doc.hidden ? "yes" : "no"; };
  doc.addEventListener("visibilitychange", updateVisibility);
  updateVisibility();

  function credit(element, key, meta) {
    element.textContent = "";
    if (!imageCredits) {
      // Defensive fallback for future templates without a footer.
      element.append(externalReference(meta), ` · ${labels.creditsNotice}`);
      return;
    }
    const source = doc.createElement("a");
    source.href = `#image-credit-${key}`;
    source.textContent = labels.photo;
    source.setAttribute("aria-label", `${labels.photo}: ${labels.scaleNames[key]}`);
    source.addEventListener("click", () => { imageCredits.open = true; });
    element.append(source);
  }

  function showPhoto(key, meta, url) {
    const node = stage.querySelector(`[data-scale-tab="${key}"] .scale-node`);
    const visual = stage.querySelector(`[data-scale-panel="${key}"] .scale-visual`);
    if (node && !node.classList.contains("tv-photo-ready")) {
      const image = doc.createElement("img");
      image.alt = ""; // Existing tab label remains the accessible name.
      image.decoding = "async";
      image.style.objectPosition = meta.position;
      image.src = url;
      node.append(image);
      node.classList.add("tv-photo-ready");
    }
    if (visual && !visual.classList.contains("tv-photo-ready")) {
      const image = doc.createElement("img");
      image.className = "tv-scale-image";
      image.alt = meta.alt[language] || meta.alt.en;
      image.decoding = "async";
      image.style.objectPosition = meta.position;
      image.src = url;
      const text = doc.createElement("div");
      text.className = "tv-photo-credit";
      credit(text, key, meta);
      visual.prepend(image);
      visual.append(text);
      visual.classList.add("tv-photo-ready");
    }
    if (key === "landscape") {
      terrain.src = url;
      terrain.alt = meta.alt[language] || meta.alt.en;
      terrain.style.objectPosition = meta.position;
      credit(terrainCredit, key, meta);
    }
  }

  // Missing optional photographs are harmless: keep the original V3 icons and
  // generated landscape. Only successful local image loads replace them.
  const started = new Set();
  function loadPhoto(key) {
    if (started.has(key)) return;
    started.add(key);
    const meta = photos[key];
    const url = new URL(`assets/imagery/photographs/${meta.file}`, base).href;
    const image = new Image();
    image.decoding = "async";
    image.onload = () => showPhoto(key, meta, url);
    image.onerror = () => { console.warn("Terrinuum: unable to load photograph", url); /* Preserve V3 fallback artwork. */ };
    image.src = url;
  }
  loadPhoto("landscape");
  const loadAll = () => Object.keys(photos).forEach(loadPhoto);
  if ("IntersectionObserver" in window) {
    const photoObserver = new IntersectionObserver((entries) => {
      if (entries.some((entry) => entry.isIntersecting)) {
        photoObserver.disconnect();
        loadAll();
      }
    }, { rootMargin: "200px" });
    photoObserver.observe(stage);
  } else {
    loadAll();
  }
})();
