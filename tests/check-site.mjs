import { access, readFile } from "node:fs/promises";

const requiredFiles = [
  "index.html",
  "styles.css",
  "script.js",
  "assets/favicon.svg",
  "assets/og-card.svg",
];

await Promise.all(requiredFiles.map((file) => access(new URL(`../${file}`, import.meta.url))));

const html = await readFile(new URL("../index.html", import.meta.url), "utf8");
const script = await readFile(new URL("../script.js", import.meta.url), "utf8");

const requiredHtmlPatterns = [
  /<html lang="fr"/,
  /name="description"/,
  /<main id="main">/,
  /data-response-field/,
  /data-language/,
  /id="expertise"/,
  /id="method"/,
  /id="research"/,
  /id="contact"/,
];

for (const pattern of requiredHtmlPatterns) {
  if (!pattern.test(html)) throw new Error(`Missing expected HTML pattern: ${pattern}`);
}

const htmlKeys = [...html.matchAll(/data-i18n="([^"]+)"/g)].map((match) => match[1]);
const uniqueKeys = [...new Set(htmlKeys)];

for (const key of uniqueKeys) {
  const occurrences = script.match(new RegExp(`${key}:`, "g"))?.length ?? 0;
  if (occurrences < 2) throw new Error(`Translation key is missing in one language: ${key}`);
}

const localReferences = [...html.matchAll(/(?:href|src)="(?!https?:|mailto:|#)([^"]+)"/g)]
  .map((match) => match[1])
  .filter((value) => !value.startsWith("data:"));

await Promise.all(
  localReferences.map((reference) => access(new URL(`../${reference}`, import.meta.url)))
);

console.log(`Validated ${requiredFiles.length} files and ${uniqueKeys.length} bilingual text keys.`);
