#!/usr/bin/env node
/*
 * sync-shell.js — keeps the shared header/announcement bar and footer identical on every page.
 *
 * Edit partials/top.html or partials/footer.html, then run:   node scripts/sync-shell.js
 * Each page holds the shared blocks between marker comments:
 *   <!-- shell:top --> ... <!-- /shell:top -->
 *   <!-- shell:footer --> ... <!-- /shell:footer -->
 * First run on an unmarked page injects the markers around the existing blocks.
 * The nav link matching the current page gets aria-current="page".
 * It also stamps the CSS/JS links with a version and adds the light-only colour tag (see assets.js).
 */
const fs = require("fs");
const path = require("path");
const { stamp, lightOnly } = require("./assets.js");

const ROOT = path.resolve(__dirname, "..");
const SKIP_DIRS = new Set([".git", "node_modules", "partials", "scripts", "brand", "img", "media", "fonts", "_internal", "vendor"]);
const SKIP_FILES = new Set(["ternaire-preview.html"]);

const top = fs.readFileSync(path.join(ROOT, "partials", "top.html"), "utf8").trim();
const footer = fs.readFileSync(path.join(ROOT, "partials", "footer.html"), "utf8").trim();

function walk(dir, out = []) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    if (e.isDirectory()) { if (!SKIP_DIRS.has(e.name)) walk(path.join(dir, e.name), out); }
    else if (e.name.endsWith(".html") && !SKIP_FILES.has(e.name)) out.push(path.join(dir, e.name));
  }
  return out;
}

function routeOf(file) {
  const rel = path.relative(ROOT, file).replace(/\\/g, "/");
  if (rel === "index.html") return "/";
  return "/" + rel.replace(/\/index\.html$/, "").replace(/\.html$/, "");
}

function withCurrent(html, route) {
  return html.replace(/<a href="([^"]+)">/g, (m, href) => (href === route ? `<a href="${href}" aria-current="page">` : m));
}

let changed = 0;
for (const file of walk(ROOT)) {
  let s = fs.readFileSync(file, "utf8");
  const before = s;
  const topBlock = `<!-- shell:top -->\n${withCurrent(top, routeOf(file))}\n<!-- /shell:top -->`;
  const footBlock = `<!-- shell:footer -->\n${footer}\n<!-- /shell:footer -->`;

  if (s.includes("<!-- shell:top -->")) {
    s = s.replace(/<!-- shell:top -->[\s\S]*?<!-- \/shell:top -->/, () => topBlock);
  } else {
    // first run: from the skip link through the closing </header>
    s = s.replace(/<a class="skip"[\s\S]*?<\/header>/, () => topBlock);
  }
  if (s.includes("<!-- shell:footer -->")) {
    s = s.replace(/<!-- shell:footer -->[\s\S]*?<!-- \/shell:footer -->/, () => footBlock);
  } else {
    s = s.replace(/<footer class="foot">[\s\S]*?<\/footer>/, () => footBlock);
  }
  s = stamp(lightOnly(s));
  if (s !== before) { fs.writeFileSync(file, s); changed++; console.log("updated", path.relative(ROOT, file)); }
}
console.log(changed + " file(s) updated");
