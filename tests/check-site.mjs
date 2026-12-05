import assert from "node:assert/strict";
import { access, readFile, readdir, stat } from "node:fs/promises";
import { createHash } from "node:crypto";
import { fileURLToPath } from "node:url";
import path from "node:path";
import { locales } from "../content/v3.mjs";
import { posters, literature } from "../content/catalogue.mjs";
import "../docs/site-config.js";

const project = fileURLToPath(new URL("../", import.meta.url));
const root = path.join(project, "docs");
const expected = { en: ["index.html", "en", "ltr"], fr: ["fr/index.html", "fr", "ltr"], ar: ["ar/index.html", "ar", "rtl"] };
const requiredIds = ["main", "continuum", "expertise", "applications", "food-science", "approach", "resources", "about", "contact", "privacy"];
const config = globalThis.TERRINUUM_CONFIG;
const base = config.siteUrl.endsWith("/") ? config.siteUrl : config.siteUrl + "/";
const required = [
  "styles.css", "script.js", "site-config.js", "robots.txt", "sitemap.xml", "404.html", ".nojekyll", "en/index.html",
  "assets/brand/terrinuum-logo.webp", "assets/brand/terrinuum-mark.webp", "assets/brand/favicon.png",
  "assets/brand/social-card.jpg", "assets/brand/founders-story.webp",
  "assets/imagery/living-landscape.webp", "assets/imagery/living-landscape-small.webp", "assets/imagery/plant-soil.webp", "assets/imagery/food-research.webp",
];
await Promise.all(required.map((name) => access(path.join(root,name))));
assert.deepEqual(Object.keys(locales), ["en","fr","ar"]);
assert.equal(new URL(config.linkedinUrl).hostname,"www.linkedin.com");
assert.ok(/^[^\s@?&#]+@[^\s@?&#]+\.[^\s@?&#]+$/.test(config.contactEmail) || config.contactEmail === "", "Invalid email.");

function shape(value) {
  if (Array.isArray(value)) return value.map(shape);
  if (value && typeof value === "object") return Object.fromEntries(Object.entries(value).sort(([a], [b]) => a.localeCompare(b)).map(([key, item]) => [key, shape(item)]));
  return typeof value;
}
for (const [code, content] of Object.entries(locales)) {
  assert.deepEqual(shape(content), shape(locales.en), "Translation structure mismatch: " + code);
  assert.equal(content.continuum.scales.length, 5);
  assert.equal(content.domains.items.length, 6);
  assert.equal(content.applications.items.length, 6);
  assert.equal(content.food.methods.length, 4);
  assert.equal(content.food.applications.length, 4);
  assert.equal(content.approach.steps.length, 5);
  assert.deepEqual(Object.keys(content.resources.posters).sort(), posters.map((poster) => poster.id).sort());
  const [page, lang, dir] = expected[code];
  const html = await readFile(path.join(root, page), "utf8");
  assert.ok(html.includes('<html lang="' + lang + '" dir="' + dir + '"'), "Incorrect language or direction: " + code);
  assert.equal((html.match(/<h1\b/g) || []).length, 1);
  assert.ok(html.includes('name="description"'));
  assert.ok(html.includes('rel="canonical" href="' + new URL(code === "en" ? "" : code + "/", base).href + '"'));
  for (const key of ["en", "fr", "ar", "x-default"]) assert.ok(html.includes('hreflang="' + key + '"'));
  for (const id of requiredIds) assert.ok(html.includes('id="' + id + '"'), "Missing section " + id + ": " + code);
  const ids = Array.from(html.matchAll(/\sid="([^"]+)"/g), (m) => m[1]);
  assert.equal(new Set(ids).size, ids.length, "Duplicate element IDs: " + code);
  assert.deepEqual(Array.from(html.matchAll(/data-poster-id="([^"]+)"/g), (m) => m[1]), posters.map((poster) => poster.id));
  assert.equal((html.match(/role="tab"/g) || []).length, 5);
  assert.equal((html.match(/role="tabpanel"/g) || []).length, 5);
  assert.equal((html.match(/class="method-step"/g) || []).length,5);
  assert.equal((html.match(/class="food-method"/g) || []).length,4);
  assert.equal((html.match(/class="food-app"/g) || []).length,4);
  assert.ok(html.includes("data-motion-toggle") && html.includes("data-tour-toggle") && html.includes("wave-signal"));
  assert.ok(html.includes(config.linkedinUrl));
  if (config.contactEmail) assert.ok(html.includes("mailto:" + config.contactEmail));
  assert.ok(!/<script[^>]+src="https?:/i.test(html));
  assert.ok(!/<img[^>]+src="https?:/i.test(html));
  assert.ok(!html.includes("\u2014"));
  assert.ok(!html.includes("contact@terrinuum.com"));
  for (const link of Object.keys(literature)) assert.ok(content.resources.literature[link], "Missing translated scholarly reference: " + link);
  const folder = path.dirname(path.join(root, page));
  const refs = Array.from(html.matchAll(/\s(?:href|src|srcset)="([^"]+)"/g), (m) => m[1]);
  for (const ref of new Set(refs)) {
    if (ref.startsWith("#")) {
      assert.ok(ids.includes(ref.slice(1)), "Missing in-page anchor: " + page + " " + ref);
      continue;
    }
    if (/^(https?:|mailto:|data:)/i.test(ref)) continue;
    await access(path.resolve(folder, ref.split("#")[0]));
  }
}
const expectedAssets = posters.map(({ id }) => id + ".webp").sort();
assert.deepEqual((await readdir(path.join(root,"assets/posters"))).sort(), expectedAssets);
assert.deepEqual((await readdir(path.join(root,"assets/thumbs"))).sort(), expectedAssets);
const hashes = new Set();
let bytes = 0;
for (const poster of posters) {
  const file = await readFile(path.join(root,"assets/posters", poster.id + ".webp"));
  assert.equal(file.subarray(8,12).toString(),"WEBP");
  const hash = createHash("sha256").update(file).digest("hex");
  assert.ok(!hashes.has(hash),"Duplicate original poster: " + poster.id);
  hashes.add(hash); bytes += file.length;
  assert.ok((await stat(path.join(root,"assets/thumbs",poster.id+".webp"))).size < file.length);
  assert.ok(poster.references.every((key) => key in literature));
}
const sitemap = await readFile(path.join(root,"sitemap.xml"),"utf8");
assert.equal((sitemap.match(/<url>/g) || []).length,3);
assert.ok(!sitemap.includes("zh-Hans"));
const script = await readFile(path.join(root,"script.js"),"utf8");
assert.ok(!/\bfetch\s*\(|XMLHttpRequest/.test(script),"Client-side code must not transmit contact data.");
const css = await readFile(path.join(root, "styles.css"),"utf8");
assert.ok(css.includes("prefers-reduced-motion") && css.includes('data-motion="off"'));
const workflow = await readFile(path.join(project, ".github/workflows/pages.yml"), "utf8");
assert.ok(workflow.includes("workflow_dispatch:") && !/^\s*push:/m.test(workflow), "The obsolete push deployment must be disabled.");
console.log("PASS: English default, French and Arabic RTL; 5 interactive scales; 6 expert areas; 6 applied research themes; 4 Food Science methods, 4 applications; 5 research steps; all local references; 6 unique original posters; 10 scholarly references; client-only contact.");
console.log("Poster originals: " + (bytes/1024/1024).toFixed(2) + " MiB.");
