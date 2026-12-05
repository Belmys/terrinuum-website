import http from "node:http";
import { createReadStream } from "node:fs";
import { stat } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import path from "node:path";

const root = fileURLToPath(new URL("../docs/", import.meta.url));
const port = Number(process.env.PORT || 4173);
const host = process.env.HOST || "0.0.0.0";
const mime = { ".html": "text/html; charset=utf-8", ".css": "text/css; charset=utf-8", ".js": "text/javascript; charset=utf-8", ".webp": "image/webp", ".png": "image/png", ".jpg": "image/jpeg", ".xml": "application/xml; charset=utf-8", ".txt": "text/plain; charset=utf-8" };
const publicFiles = new Set(["index.html", "404.html", "styles.css", "script.js", "site-config.js", "robots.txt", "sitemap.xml", "en/index.html", "ar/index.html", "fr/index.html"]);

const server = http.createServer(async (req, res) => {
  try {
    let relative = decodeURIComponent(new URL(req.url, "http://localhost").pathname).replace(/^\/+/, "");
    if (relative.startsWith("terrinuum-website/")) relative = relative.slice("terrinuum-website/".length);
    if (!relative || relative.endsWith("/")) relative += "index.html";
    if (["en", "ar", "fr"].includes(relative)) {
      res.writeHead(302, { Location: req.url.replace(/\/?$/, "/") });
      res.end();
      return;
    }
    const file = path.resolve(root, relative);
    const withinRoot = file.startsWith(path.resolve(root) + path.sep);
    if (!withinRoot || (!publicFiles.has(relative) && !/^assets\/(brand|imagery|posters|thumbs)\/[-a-z0-9_.]+\.(webp|png|jpg)$/i.test(relative))) {
      res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
      res.end("Not found");
      return;
    }
    const info = await stat(file);
    if (!info.isFile()) throw new Error("Not a file");
    res.writeHead(200, { "Content-Type": mime[path.extname(file)] || "application/octet-stream", "Content-Length": info.size, "Cache-Control": "no-store", "X-Content-Type-Options": "nosniff" });
    if (req.method === "HEAD") res.end();
    else createReadStream(file).pipe(res);
  } catch {
    res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
    res.end("Not found");
  }
});
server.listen(port, host, () => console.log("Terrinuum preview: http://" + host + ":" + port));
