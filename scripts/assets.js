/*
 * assets.js: shared bits every page's <head> must get right. Used by build.js and sync-shell.js.
 *
 * stamp(html): browsers keep styles.css and the scripts for a day (see vercel.json), so pages ask for
 * them as /styles.css?v=<content hash>. A changed file gets a new address and is fetched straight away,
 * so a phone can never pair new pages with yesterday's styles.
 *
 * lightOnly(html): the site is designed light only. The color-scheme tag asks browsers with a forced
 * dark mode (Samsung Internet, for one) to leave its colours alone. Not every browser honours it.
 */
const fs = require("fs");
const path = require("path");
const crypto = require("crypto");

const ROOT = path.resolve(__dirname, "..");
const FILES = ["styles.css", "site.js", "lc.js", "lc-scan.js"];
const COLOR_SCHEME = '<meta name="color-scheme" content="only light">';

let cache = null;
function versions() {
  if (cache) return cache;
  cache = {};
  for (const f of FILES) {
    // line endings are normalised so a Windows checkout never changes the version on its own
    const text = fs.readFileSync(path.join(ROOT, f), "utf8").replace(/\r\n/g, "\n");
    cache[f] = crypto.createHash("sha256").update(text).digest("hex").slice(0, 10);
  }
  return cache;
}

function stamp(html) {
  const v = versions();
  return html.replace(/\b(href|src)="\/(styles\.css|site\.js|lc\.js|lc-scan\.js)(?:\?v=[0-9a-f]*)?"/g,
    (m, attr, f) => `${attr}="/${f}?v=${v[f]}"`);
}

function lightOnly(html) {
  if (html.includes('name="color-scheme"')) return html;
  return html.replace(/(<meta name="theme-color"[^>]*>)/, `$1\n${COLOR_SCHEME}`);
}

module.exports = { stamp, lightOnly, versions, COLOR_SCHEME };
