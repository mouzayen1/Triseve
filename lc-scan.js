/* TRISÈVE — lotion checker: read an ingredient list from a photo.
 * The photo is read on the device by Tesseract.js, served from /vendor/tesseract/ like every other
 * file on the site. Nothing is uploaded.
 * The text clean-up is plain functions (also loaded by scripts/test-checker.js in Node). It finds
 * the ingredient list among the rest of the label, joins names broken over two lines, and corrects
 * misread words to the closest known ingredient name (data/inci-common.js + our own formulas).
 */
(function (root, factory) {
  var LC = root && root.TriseveLC;
  if (!LC && typeof require === "function") LC = require("./lc.js");
  var api = factory(LC);
  if (typeof module === "object" && module.exports) module.exports = api;
  else root.TriseveScan = api;
})(typeof self !== "undefined" ? self : this, function (LC) {
  "use strict";

  function fold(s) {
    s = String(s).toLowerCase();
    return s.normalize ? s.normalize("NFD").replace(/[̀-ͯ]/g, "") : s;
  }
  /* "Butyrospermum Parkii (Shea) Butter" -> "butyrospermumparkiisheabutter" */
  function key(s) { return fold(s).replace(/[^a-z0-9]+/g, ""); }
  /* the numbers in a name, which a correction may never change: "PEG-100 Stearate" -> "100" */
  function digits(s) { return String(s).replace(/[^0-9]+/g, " ").trim(); }
  function famOf(s) { return LC.familiesOf(LC.norm(s)).join(","); }

  /* ---- weighted edit distance: look-alike letters (l/1/i, o/0, rn/m) cost less than other mistakes ---- */
  var SUB = {};
  [["il", 0.3], ["l1", 0.25], ["i1", 0.3], ["lt", 0.5], ["it", 0.6], ["ft", 0.5], ["ij", 0.5], ["o0", 0.15], ["oc", 0.5],
   ["oa", 0.5], ["oe", 0.5], ["ec", 0.4], ["ae", 0.5], ["ou", 0.6], ["oq", 0.6], ["od", 0.6], ["nu", 0.5], ["nh", 0.5],
   ["hb", 0.5], ["nr", 0.6], ["mn", 0.6], ["vy", 0.5], ["uv", 0.5], ["gq", 0.4], ["g9", 0.4], ["q9", 0.5], ["s5", 0.25],
   ["z2", 0.4], ["b6", 0.4], ["b8", 0.5], ["s8", 0.6], ["e3", 0.6], ["a4", 0.6], ["t7", 0.6], ["kx", 0.6], ["wv", 0.6],
   ["rt", 0.6], ["fr", 0.6]].forEach(function (p) { SUB[p[0]] = SUB[p[0][1] + p[0][0]] = p[1]; });
  var MERGE = { "rn>m": 0.4, "cl>d": 0.5, "ri>n": 0.5, "vv>w": 0.4, "ii>u": 0.6, "li>h": 0.6, "in>m": 0.6 };

  function dist(a, b, max) {
    var la = a.length, lb = b.length;
    if (Math.abs(la - lb) > max + 2) return Infinity;
    var D = [];
    for (var i = 0; i <= la; i++) {
      var row = D[i] = new Array(lb + 1), low = Infinity;
      for (var j = 0; j <= lb; j++) {
        var v;
        if (!i) v = j;
        else if (!j) v = i;
        else {
          var ca = a[i - 1], cb = b[j - 1];
          v = Math.min(D[i - 1][j] + 1, row[j - 1] + 1, D[i - 1][j - 1] + (ca === cb ? 0 : SUB[ca + cb] || 1));
          if (i > 1 && j > 1 && ca === b[j - 2] && a[i - 2] === cb) v = Math.min(v, D[i - 2][j - 2] + 1);
          var m = i > 1 && MERGE[a[i - 2] + ca + ">" + cb];
          if (m) v = Math.min(v, D[i - 2][j - 1] + m);
          m = j > 1 && MERGE[b[j - 2] + cb + ">" + ca];
          if (m) v = Math.min(v, D[i - 1][j - 2] + m);
        }
        row[j] = v;
        if (v < low) low = v;
      }
      if (low > max) return Infinity;
    }
    return D[la][lb];
  }

  /* how far a word may be from a known name and still be corrected to it */
  function maxCost(len) { return len <= 4 ? 0.5 : Math.min(3, 0.15 * len + 0.3); }
  /* stricter when the correction would add or remove a flag */
  function flagCost(len) { return Math.min(1.2, 0.35 + 0.05 * len); }

  function makeDict(names) {
    var list = [], byKey = {}, byLen = [];
    (names || []).forEach(function (name) {
      var k = key(name);
      if (!k || byKey[k]) return;
      var e = { name: name, key: k, dig: digits(name), fam: famOf(name) };
      list.push(e);
      byKey[k] = e;
      (byLen[k.length] = byLen[k.length] || []).push(e);
    });
    return { list: list, byKey: byKey, byLen: byLen, memo: {} };
  }

  /* the known name a misread word stands for, or null when it is unclear */
  function lookup(text, D) {
    var k = key(text);
    if (!k || !D) return null;
    if (D.byKey[k]) return { e: D.byKey[k], cost: 0 };
    if (k.length < 4) return null;
    var dg = digits(text), memoKey = k + "|" + dg;
    if (memoKey in D.memo) return D.memo[memoKey];
    var max = maxCost(k.length), best = null, bc = Infinity, second = Infinity;
    for (var L = Math.max(1, Math.floor(k.length - max - 2)); L <= k.length + max + 2; L++) {
      var bucket = D.byLen[L];
      if (!bucket) continue;
      for (var i = 0; i < bucket.length; i++) {
        var e = bucket[i];
        if (e.dig !== dg) continue;
        var c = dist(k, e.key, max);
        if (c < bc) { second = bc; bc = c; best = e; } else if (c < second) second = c;
      }
    }
    var r = { e: best, cost: bc };
    if (!best || bc > max) r = null;
    else if (best.fam !== famOf(text) && bc > flagCost(k.length)) r = null;
    else if (bc > 0.2 && second - bc < 0.35) r = null;
    D.memo[memoKey] = r;
    return r;
  }

  /* "Glycerin Dimethicone" (comma lost) -> Glycerin, Dimethicone. Only when every word is accounted for. */
  function split(text, D) {
    var w = text.split(/\s+/);
    if (!D || w.length < 2 || w.length > 10) return null;
    var best = [{ n: 0, cost: 0, parts: [] }];
    for (var i = 1; i <= w.length; i++) {
      best[i] = null;
      for (var j = Math.max(0, i - 7); j < i; j++) {
        if (!best[j]) continue;
        var h = lookup(w.slice(j, i).join(" "), D);
        if (!h) continue;
        var c = { n: best[j].n + 1, cost: best[j].cost + h.cost, parts: best[j].parts.concat([h]) };
        if (!best[i] || c.n < best[i].n || (c.n === best[i].n && c.cost < best[i].cost)) best[i] = c;
      }
    }
    var r = best[w.length];
    return r && r.n >= 2 ? r.parts : null;
  }

  /* ---- finding the list on the label ---- */
  var HEADS = ["ingredients", "ingredient", "ingredientes", "ingredienti", "ingrediente", "ingredienser", "inhaltsstoffe",
               "zutaten", "composition", "inci"];
  var STOP = /\b(?:directions?|how to use|mode d'emploi|usage|uses|warnings?|cautions?|avertissements?|pr[eé]cautions?|purpose|keep out of|for external use|external use only|avoid contact|stop use|do not use|if irritation|made in|fabriqu[eé]|manufactured|mfd\b|distributed|dist\.? by|marketed by|imported by|packed by|produced (?:for|by)|net\s?w(?:t|eight)|net contents?|best before|use by|exp(?:iry|iration)?(?: date)?\s*:|batch|lot\s*(?:no\b|n°|#|:)|questions\b|other information|store (?:at|in|below)|www\.|https?:|recycl|dermatologist|clinically|cruelty|vegan\b|of natural origin|d'origine naturelle)|\n[ \t]*\*|\*+[ \t]*(?:certified|organic|natural|from|ingredients?|issus?)\b/i;

  function heads(s) {
    var re = /[A-Za-zÀ-ÿ|!]+/g, m, out = [];
    while ((m = re.exec(s))) {
      var k = key(m[0]);
      if (k.length < 4 || k.length > 14) continue;
      var hit = false;
      for (var i = 0; i < HEADS.length && !hit; i++) {
        var h = HEADS[i], tol = h.length >= 9 ? 2 : 0;
        hit = k === h || (tol > 0 && dist(k, h, tol) <= tol);
      }
      if (!hit) continue;
      if (/\b(key|hero|star|featured|main|signature)\s*$/i.test(s.slice(Math.max(0, m.index - 12), m.index))) continue;
      out.push({ start: m.index, end: m.index + m[0].length });
    }
    return out;
  }

  /* a line of sentences ("For soft, smooth skin all day long") rather than ingredient names */
  function proseLine(l) {
    var w = l.split(/\s+/).filter(Boolean), p = 0;
    w.forEach(function (x) { if (PROSE[x.toLowerCase().replace(/[^a-z]/g, "")]) p++; });
    return p >= 3 && p >= 0.3 * w.length;
  }

  /* where the next section starts. A "Purpose" column heading right after "Active ingredient" is skipped. */
  function stopAt(chunk) {
    var k = chunk.search(STOP);
    if (k >= 0 && k < 4 && /^\s*purpose/i.test(chunk.slice(k))) {
      var rest = chunk.slice(k + 7), k2 = rest.search(STOP);
      return k2 >= 0 ? k + 7 + k2 : -1;
    }
    return k;
  }

  /* No heading in the photo: keep the run of lines that reads most like a list. */
  function listBlock(s) {
    var runs = [], cur = [];
    s.split("\n").forEach(function (l) {
      var k = l.search(STOP), cut = k >= 0;
      if (cut) l = l.slice(0, k);
      if (l.trim() && !proseLine(l)) cur.push(l);
      else if (cur.length) { runs.push(cur); cur = []; }
      if (cut && cur.length) { runs.push(cur); cur = []; }
    });
    if (cur.length) runs.push(cur);
    var best = null, most = -1;
    runs.forEach(function (r) { var c = (r.join("\n").match(/,/g) || []).length; if (c > most) { most = c; best = r; } });
    return best ? best.join("\n") : "";
  }

  /* the text under "Ingredients", cut where the next section ("Directions", "Made in"...) starts */
  function sections(s) {
    var hs = heads(s), parts = [];
    for (var i = 0; i < hs.length; i++) {
      var from = hs[i].end;
      from += s.slice(from).match(/^[\s:;.\-–—\/]*/)[0].length;
      if (i + 1 < hs.length && hs[i + 1].start <= from) continue; /* "Ingredients/Ingrédients:" */
      var chunk = s.slice(from, i + 1 < hs.length ? hs[i + 1].start : s.length);
      var stop = stopAt(chunk);
      if (stop >= 0) chunk = chunk.slice(0, stop);
      chunk = chunk.replace(/^\s*purpose\b/i, "").replace(/\b(in)?active\s*$/i, "");
      chunk = chunk.split("\n").filter(function (l) { return !proseLine(l); }).join("\n");
      if (/[a-z]{3}/i.test(chunk)) parts.push(chunk);
    }
    return parts.length ? { text: parts.join(",\n"), keyword: true } : { text: listBlock(s), keyword: false };
  }

  /* ---- repairing what the camera read ---- */
  function normalizeChars(s) {
    return String(s || "")
      .replace(/\r/g, "")
      .replace(/ﬁ/g, "fi").replace(/ﬂ/g, "fl")
      .replace(/[‐-―−]/g, "-")
      .replace(/[‘’`´]/g, "'")
      .replace(/([A-Za-z])[|!](?=[a-z])/g, "$1l")
      .replace(/[|¦]/g, " ")
      .replace(/\{/g, "(").replace(/\}/g, ")")
      .replace(/[ \t]+,/g, ",")
      .replace(/,(?:\s*,)+/g, ",")
      .replace(/[ \t]+/g, " ");
  }

  /* A lost ")" would glue the rest of the list into one name: close it at the next comma
     unless a ")" follows soon ("Aqua (Water, Eau)" stays as it is). */
  function fixBrackets(s) {
    var out = "", open = false;
    for (var i = 0; i < s.length; i++) {
      var ch = s[i];
      if (ch === "(" || ch === "[") { if (open) out += ")"; open = true; out += "("; continue; }
      if (ch === ")" || ch === "]") { if (open) { open = false; out += ")"; } continue; }
      if (open && (ch === "," || ch === ";" || ch === "\n")) {
        var rest = s.slice(i), close = rest.search(/[)\]]/), reopen = rest.search(/[(\[]/);
        if (close < 0 || close > 40 || (reopen >= 0 && reopen < close)) { out += ")"; open = false; }
      }
      out += ch;
    }
    return open ? out + ")" : out;
  }

  function fixNumbers(t) {
    /* letters read inside numbers: PEG-1OO -> PEG-100, CI 7789l -> CI 77891 */
    t = t.replace(/(^|[\s\-\/(])([0-9OoIlS]{2,6})(?=$|[\s,.;:)\-\/%])/g, function (m, p, run) {
      return /[0-9]/.test(run) ? p + run.replace(/[Oo]/g, "0").replace(/[Il]/g, "1").replace(/S/g, "5") : m;
    });
    /* numbers read inside words: G1ycerin -> Glycerin, Phenoxyethan0l -> Phenoxyethanol */
    t = t.replace(/([A-Za-z])([015]+)(?=([A-Za-z]))/g, function (m, a, run, next) {
      var low = next === next.toLowerCase();
      return a + run.replace(/0/g, low ? "o" : "O").replace(/1/g, low ? "l" : "I").replace(/5/g, low ? "s" : "S");
    });
    /* Cl 77891, C.I. 77891 -> CI 77891 */
    return t.replace(/\b[Cc]\.?\s?[Il1]\.?\s?(?=\d{5}\b)/g, "CI ");
  }

  function joinLines(s, many) {
    s = s.replace(/[ \t]*-[ \t]*\n[ \t]*(?=[a-z])/g, "");     /* Phenoxy-|ethanol */
    if (!many) return s;                                       /* one name per line: keep the lines */
    return s.replace(/[ \t]*-[ \t]*\n[ \t]*/g, "-")            /* PEG-|100 */
            .replace(/[ \t]*\/[ \t]*\n[ \t]*/g, "/")           /* Caprylic/|Capric */
            .replace(/[ \t]*\n[ \t]*/g, " ");
  }

  function tidy(s) {
    return s.replace(/[*†‡°¹²³⁴⁵#~_=<>«»"“”^]+/g, " ")
      .replace(/(\d(?:[.,]\d+)?\s?%)\s+\D.*$/, "$1")             /* "Dimethicone 1.3% Skin protectant" */
      .replace(/\s+/g, " ")
      .replace(/^[\s'.,;:!?\\\/\-–—+]+/, "")
      .replace(/[\s'.,;:!?\\\/\-–—+]+$/, "")
      .trim();
  }

  var PROSE = {};
  ("the and for with your you to of in on is are be it this that apply use used skin daily avoid eye eyes keep out reach " +
   "children external only if irritation occurs discontinue store made gently massage until absorbed as needed after before " +
   "hands body face dry area areas contact rinse do not stop ask doctor consult product our we free tested formulated helps " +
   "help protect moisture moisturize hydrate hydration soft smooth all day long hours up more less net wt oz ml fl " +
   "can may will from by at or new www com").split(" ").forEach(function (w) { PROSE[w] = 1; });

  /* scraps of the rest of the label: directions, claims, stray letters */
  function junk(t, keyword) {
    if (/^CI \d{5}$/.test(t)) return false;
    var letters = (t.match(/[A-Za-zÀ-ÿ]/g) || []).length;
    if (letters < 3 && !(letters >= 2 && /\d/.test(t))) return true;
    if (letters < 0.5 * t.replace(/\s/g, "").length) return true;
    if (letters > 3 && !/[aeiouyAEIOUY]/.test(t)) return true;
    var words = t.split(/\s+/);
    if (words.length > 9) return true;
    var prose = 0;
    words.forEach(function (w) { if (PROSE[w.toLowerCase().replace(/[^a-z]/g, "")]) prose++; });
    if (prose >= 2 || (prose === 1 && (words.length === 1 || words.length >= 4))) return true;
    return !keyword && words.length >= 6;
  }

  function isCaps(t) {
    var l = t.replace(/[^A-Za-z]/g, "");
    return l.length >= 3 && l.replace(/[^A-Z]/g, "").length >= 0.75 * l.length;
  }

  /* OCR text -> { text: "Water, Glycerin, ...", items, known, total, keyword } */
  function clean(raw, dict) {
    var D = dict && dict.list ? dict : dict ? makeDict(dict) : null;
    var sec = sections(normalizeChars(raw));
    var t = fixNumbers(fixBrackets(sec.text));
    t = joinLines(t, (t.match(/,/g) || []).length >= 2).replace(/(\d)\s*,\s+(\d)(?=-)/g, "$1,$2");
    var items = [];
    LC.tokenize(t).forEach(function (tk) {
      var s = tidy(fixNumbers(tk.raw));
      if (!s) return;
      var caps = isCaps(s), hit = lookup(s, D);
      if (hit) { items.push({ text: caps ? hit.e.name.toUpperCase() : hit.e.name, from: s, how: hit.cost ? "fixed" : "exact" }); return; }
      var parts = split(s, D);
      if (parts) {
        parts.forEach(function (h) { items.push({ text: caps ? h.e.name.toUpperCase() : h.e.name, from: s, how: "split" }); });
        return;
      }
      if (!junk(s, sec.keyword)) items.push({ text: s, from: s, how: "kept" });
    });
    var known = items.filter(function (x) { return x.how !== "kept"; }).length;
    return { text: items.map(function (x) { return x.text; }).join(", "), items: items, known: known, total: items.length, keyword: sec.keyword };
  }

  /* how convincing a read is, to choose between the photo as taken and turned sideways */
  function score(r) { return r.known * 2 + (r.keyword ? 3 : 0) + Math.min(r.total, 40) * 0.25; }
  function good(r) { return r.known >= 4 || (r.keyword && r.known >= 2); }

  return { clean: clean, makeDict: makeDict, lookup: lookup, split: split, sections: sections, dist: dist, key: key,
           fixNumbers: fixNumbers, fixBrackets: fixBrackets, score: score, good: good };
});

/* ---------- page behaviour (browser only) ---------- */
(function () {
  if (typeof document === "undefined" || typeof window === "undefined") return;
  var S = window.TriseveScan;
  var VENDOR = "/vendor/tesseract/7.0.0/";
  var MAX_SIDE = 3000;
  var canScan = typeof WebAssembly === "object" && typeof Worker === "function" && typeof Promise === "function" &&
                !!(window.URL && URL.createObjectURL) && !!document.createElement("canvas").getContext;
  var coarse = !!(window.matchMedia && matchMedia("(pointer: coarse)").matches);

  function label(btn) {
    var t = btn.querySelector("[data-t]");
    if (t) t.textContent = coarse ? t.getAttribute("data-touch") : t.getAttribute("data-desk");
  }

  /* A photo picked on another page waits in IndexedDB (on this device) until /lotion-checker reads it,
     and is deleted as soon as it is read. */
  function idb(mode, fn) {
    return new Promise(function (res, rej) {
      if (!window.indexedDB) return rej(new Error("no indexedDB"));
      var rq;
      try { rq = indexedDB.open("triseve", 1); } catch (e) { return rej(e); }
      rq.onupgradeneeded = function () { rq.result.createObjectStore("kv"); };
      rq.onerror = function () { rej(rq.error); };
      rq.onsuccess = function () {
        var db = rq.result, out;
        try {
          var tx = db.transaction("kv", mode), r = fn(tx.objectStore("kv"));
          if (r) r.onsuccess = function () { out = r.result; };
          tx.oncomplete = function () { db.close(); res(out); };
          tx.onerror = tx.onabort = function () { db.close(); rej(tx.error); };
        } catch (e) { db.close(); rej(e); }
      };
    });
  }
  function stash(file) { return idb("readwrite", function (st) { return st.put({ file: file, t: Date.now() }, "lc-photo"); }); }
  function unstash() { return idb("readwrite", function (st) { var g = st.get("lc-photo"); st.delete("lc-photo"); return g; }); }

  /* ---------- any other page: the button takes the photo, then hands it to the checker ---------- */
  if (!document.getElementById("lc-data")) {
    document.querySelectorAll("[data-lc-scan-go]").forEach(function (btn) {
      var input = document.getElementById(btn.getAttribute("data-lc-scan-go"));
      if (!canScan || !input) return;
      label(btn);
      btn.hidden = false;
      btn.addEventListener("click", function () { input.value = ""; input.click(); });
      input.addEventListener("change", function () {
        var f = input.files && input.files[0];
        if (!f) return;
        btn.disabled = true;
        var go = function () { location.href = "/lotion-checker#scan"; };
        stash(f).then(go, go);
      });
    });
    return;
  }

  /* ---------- /lotion-checker ---------- */
  var form = document.getElementById("lc-form");
  var input = document.getElementById("lc-input");
  var btn = document.getElementById("lc-scan-btn");
  var cam = document.getElementById("lc-file");
  var lib = document.getElementById("lc-file-lib");
  var alt = document.getElementById("lc-scan-alt");
  var panel = document.getElementById("lc-scan");
  var shot = document.getElementById("lc-scan-img");
  var msg = document.getElementById("lc-scan-msg");
  var bar = document.getElementById("lc-scan-bar");
  var tips = document.getElementById("lc-scan-tips");
  var retry = document.getElementById("lc-scan-retry");
  var cancel = document.getElementById("lc-scan-cancel");
  if (!form || !btn || !cam || !panel) return;
  if (!canScan) {
    if (location.hash === "#scan") clearHash();
    return;
  }
  label(btn);
  btn.hidden = false;
  if (alt && lib && coarse) alt.hidden = false;

  var workerP = null, dictP = null, ready = false, busy = false, onLog = null, token = 0, photoUrl = null;
  var scripts = {};

  function clearHash() { try { history.replaceState(null, "", location.pathname); } catch (e) {} }
  function loadScript(src) {
    if (!scripts[src]) scripts[src] = new Promise(function (res, rej) {
      var s = document.createElement("script");
      s.src = src; s.async = true;
      s.onload = res;
      s.onerror = function () { delete scripts[src]; s.remove(); rej(new Error("load " + src)); };
      document.head.appendChild(s);
    });
    return scripts[src];
  }

  /* Start fetching the reader when the button is pressed, so it loads while the camera is open. */
  function warm() {
    if (!dictP) dictP = fetch("/lc-dict.json")
      .then(function (r) { return r.ok ? r.json() : []; })
      .catch(function () { return []; })
      .then(function (names) { return S.makeDict(names); });
    if (!workerP) {
      var abs = location.origin + VENDOR;
      workerP = loadScript(VENDOR + "tesseract.min.js").then(function () {
        return window.Tesseract.createWorker("eng", 1, {
          workerPath: abs + "worker.min.js",
          corePath: abs,
          langPath: abs.replace(/\/$/, ""),
          workerBlobURL: false,
          logger: function (m) { if (onLog) onLog(m); },
          errorHandler: function (e) { if (window.console) console.warn("lotion checker reader:", e); },
        });
      }).then(function (w) {
        return w.setParameters({ tessedit_pageseg_mode: "3", user_defined_dpi: "300" }).then(function () { ready = true; return w; });
      });
      workerP.catch(function () { workerP = null; ready = false; });
    }
    return workerP;
  }

  var barAt = 4;
  function setBar(p) { barAt = Math.max(4, Math.min(100, p)); bar.style.width = barAt.toFixed(1) + "%"; }
  function state(name, text) {
    panel.hidden = false;
    panel.setAttribute("data-state", name);
    msg.textContent = text;
    tips.hidden = name !== "fail";
    retry.hidden = name === "work";
    cancel.textContent = name === "work" ? "Cancel" : "Close";
  }

  function pick(which) { warm(); which.value = ""; which.click(); }
  btn.addEventListener("click", function () { pick(cam); });
  retry.addEventListener("click", function () { pick(cam); });
  if (alt && lib) {
    var altBtn = alt.querySelector("button");
    if (altBtn) altBtn.addEventListener("click", function () { pick(lib); });
    lib.addEventListener("change", function () { if (lib.files && lib.files[0]) run(lib.files[0]); });
  }
  cam.addEventListener("change", function () { if (cam.files && cam.files[0]) run(cam.files[0]); });
  cancel.addEventListener("click", function () {
    token++;
    if (busy && workerP) {
      /* stop the work in progress; the next photo starts a fresh reader (the language file stays cached) */
      workerP.then(function (w) { w.terminate(); }).catch(function () {});
      workerP = null; ready = false;
    }
    busy = false;
    panel.hidden = true;
    btn.focus();
  });

  function decode(url) {
    return new Promise(function (res, rej) {
      var img = new Image();
      img.onload = function () { res(img); };
      img.onerror = function () { rej(new Error("decode")); };
      img.src = url;
    });
  }

  /* Scale, turn and even out the light: shadows and gradients are flattened so the text stands out the
     same way across the whole label. `white` is how dark a pixel must be, as a share of the light around
     it, to count as ink at all (lower keeps noise out, higher keeps faint letters in). */
  var WHITE = 0.78, WHITE_SOFT = 0.86;
  function prep(img, deg, white) {
    var w0 = img.naturalWidth || img.width, h0 = img.naturalHeight || img.height, long = Math.max(w0, h0);
    var s = long > MAX_SIDE ? MAX_SIDE / long : long < 1500 ? Math.min(2.5, 2000 / long) : 1;
    var w = Math.max(1, Math.round(w0 * s)), h = Math.max(1, Math.round(h0 * s)), turn = deg === 90 || deg === 270;
    var c = document.createElement("canvas");
    c.width = turn ? h : w; c.height = turn ? w : h;
    var x = c.getContext("2d", { willReadFrequently: true });
    x.imageSmoothingEnabled = true;
    x.imageSmoothingQuality = "high";
    x.translate(c.width / 2, c.height / 2);
    x.rotate(deg * Math.PI / 180);
    x.drawImage(img, -w / 2, -h / 2, w, h);
    x.setTransform(1, 0, 0, 1, 0, 0);
    flatten(x, c.width, c.height, white || WHITE);
    return c;
  }

  function flatten(x, W, H, white) {
    var id = x.getImageData(0, 0, W, H), d = id.data, n = W * H, g = new Uint8Array(n), i, j, X, Y;
    for (i = 0, j = 0; i < n; i++, j += 4) g[i] = (d[j] * 77 + d[j + 1] * 150 + d[j + 2] * 29) >> 8;
    /* Per block: the 10th, 50th and 90th percentile. Text strokes are the minority of a block, so on a
       light label the middle sits near the bright end, and on a dark label near the dark end. */
    var B = Math.max(24, Math.round(Math.max(W, H) / 36)), gw = Math.ceil(W / B), gh = Math.ceil(H / B);
    var grid = new Float32Array(gw * gh), dark = new Float32Array(gw * gh), hist = new Uint32Array(256), vote = 0;
    for (var by = 0; by < gh; by++) {
      for (var bx = 0; bx < gw; bx++) {
        hist.fill(0);
        var cnt = 0, y1 = Math.min(H, (by + 1) * B), x1 = Math.min(W, (bx + 1) * B);
        for (Y = by * B; Y < y1; Y += 2) for (X = bx * B; X < x1; X += 2) { hist[g[Y * W + X]]++; cnt++; }
        var acc = 0, v = 0, p10 = -1, p50 = -1;
        for (; v < 255; v++) {
          acc += hist[v];
          if (p10 < 0 && acc >= cnt * 0.1) p10 = v;
          if (p50 < 0 && acc >= cnt * 0.5) p50 = v;
          if (acc >= cnt * 0.9) break;
        }
        if (p10 < 0) p10 = v;
        if (p50 < 0) p50 = v;
        grid[by * gw + bx] = v;
        dark[by * gw + bx] = p10;
        if (v - p10 > 40) vote += (v - p50) - (p50 - p10);
      }
    }
    /* light text on a dark label: flip it, so the rest works the same way */
    if (vote > 0) {
      for (i = 0; i < n; i++) g[i] = 255 - g[i];
      for (i = 0; i < grid.length; i++) grid[i] = 255 - dark[i];
    }
    /* soften the grid so block edges never show */
    var sm = new Float32Array(gw * gh);
    for (Y = 0; Y < gh; Y++) for (X = 0; X < gw; X++) {
      var sum = 0, k = 0;
      for (var dy = -1; dy <= 1; dy++) for (var dx = -1; dx <= 1; dx++) {
        var yy = Y + dy, xx = X + dx;
        if (yy >= 0 && yy < gh && xx >= 0 && xx < gw) { sum += grid[yy * gw + xx]; k++; }
      }
      sm[Y * gw + X] = sum / k;
    }
    /* Compare each pixel with the background around it. Anything only a little darker (above `white`) is
       background and becomes pure white, so paper grain and sensor noise never look like letters; darker
       pixels keep their shade, so the edges of small letters survive. */
    for (Y = 0; Y < H; Y++) {
      var fy = Math.min(gh - 1, Math.max(0, (Y + 0.5) / B - 0.5)), y0 = Math.floor(fy), yb = Math.min(gh - 1, y0 + 1), ty = fy - y0;
      for (X = 0; X < W; X++) {
        var fx = Math.min(gw - 1, Math.max(0, (X + 0.5) / B - 0.5)), x0 = Math.floor(fx), xb = Math.min(gw - 1, x0 + 1), tx = fx - x0;
        var top = sm[y0 * gw + x0] * (1 - tx) + sm[y0 * gw + xb] * tx;
        var bot = sm[yb * gw + x0] * (1 - tx) + sm[yb * gw + xb] * tx;
        var q = g[Y * W + X] / (Math.max(80, top * (1 - ty) + bot * ty) * white);
        j = (Y * W + X) * 4;
        d[j] = d[j + 1] = d[j + 2] = q >= 1 ? 255 : 255 * q * q;
      }
    }
    x.putImageData(id, 0, 0);
  }

  S.prep = prep; /* for testing in the console: TriseveScan.prep(img, 0) returns the canvas the reader sees */
  S.WHITE_SOFT = WHITE_SOFT;

  function run(file) {
    var my = ++token;
    busy = true;
    if (photoUrl) URL.revokeObjectURL(photoUrl);
    photoUrl = URL.createObjectURL(file);
    shot.src = photoUrl;
    setBar(4);
    state("work", ready ? "Reading the ingredient list…" : "Getting the reader ready. The first photo takes a little longer…");
    panel.scrollIntoView({ behavior: "smooth", block: "nearest" });
    /* Each read fills most of what is left of the bar, so an extra read never sends it backwards. */
    var lo = 4, hi = 4;
    onLog = function (m) {
      if (my !== token) return;
      var p = typeof m.progress === "number" ? m.progress : 0;
      if (m.status === "recognizing text") {
        setBar(lo + (hi - lo) * p);
      } else {
        var stages = ["loading tesseract core", "initializing tesseract", "loading language traineddata", "initializing api"];
        var at = stages.indexOf(m.status);
        if (at >= 0) setBar(4 + 7 * (at + p));
      }
    };
    Promise.all([warm(), dictP, decode(photoUrl)]).then(function (a) {
      if (my !== token) return null;
      var worker = a[0], D = a[1], img = a[2], turns = [0, 90, 270], pass = 0, best = null;
      function read(deg, white) {
        lo = barAt; hi = barAt + (97 - barAt) * 0.85;
        return worker.recognize(prep(img, deg, white), { rotateAuto: true }).then(function (r) {
          var c = S.clean(r.data.text, D);
          c.deg = deg;
          if (!best || S.score(c) > S.score(best)) best = c;
          return c;
        });
      }
      function next() {
        if (my !== token) return null;
        msg.textContent = pass ? "Trying the photo turned sideways…" : "Reading the ingredient list…";
        return read(turns[pass++]).then(function (c) {
          if (my !== token) return null;
          return S.good(c) || pass >= turns.length ? closer() : next();
        });
      }
      /* Some names matched nothing we know, which is often a word with letters missing. Read once more
         with a gentler clean-up that keeps faint ink (glare, light print) and keep whichever read is better. */
      function closer() {
        if (my !== token || !S.good(best) || best.known >= best.total) return best;
        msg.textContent = "Taking a closer look…";
        return read(best.deg, WHITE_SOFT).then(function () { return best; });
      }
      return next();
    }).then(function (best) {
      if (my !== token || !best) return;
      busy = false;
      if (!best.total || (best.known < 2 && !(best.keyword && best.total >= 3))) {
        state("fail", "We couldn’t find an ingredient list in that photo.");
        return;
      }
      setBar(100);
      input.value = best.text;
      if (form.requestSubmit) form.requestSubmit();
      else form.dispatchEvent(new Event("submit", { cancelable: true, bubbles: true }));
      var n = best.total;
      state("done", "Read " + n + " ingredient" + (n === 1 ? "" : "s") + " from your photo. Small or curved print can be misread, so check the list against the label.");
      note(n);
    }).catch(function (err) {
      if (my !== token) return;
      busy = false;
      var bad = err && err.message === "decode";
      state("error", bad ? "That photo couldn’t be opened here. Try a JPG or PNG, or take a new photo."
                         : "The photo reader didn’t load. Check your connection and try again, or paste the list instead.");
    });
  }

  /* a line above the results, since the page scrolls past the scan panel to show them */
  function note(n) {
    var out = document.querySelector("#lc-results .lc-out");
    if (!out) return;
    var p = document.createElement("p");
    p.className = "lc-photo-note";
    p.appendChild(document.createTextNode("Read from your photo: " + n + " ingredient" + (n === 1 ? "" : "s") + ". Spot a misread name? "));
    var b = document.createElement("button");
    b.type = "button";
    b.textContent = "Fix it in the list";
    b.addEventListener("click", function () {
      window.scrollTo({ top: Math.max(0, form.getBoundingClientRect().top + window.pageYOffset - 90), behavior: "smooth" });
      input.focus({ preventScroll: true });
    });
    p.appendChild(b);
    p.appendChild(document.createTextNode(" and check again."));
    out.insertBefore(p, out.firstChild);
  }

  /* arriving from the home page with a photo already taken */
  if (location.hash === "#scan") {
    clearHash();
    unstash().then(function (v) {
      if (v && v.file && Date.now() - v.t < 15 * 60 * 1000) { warm(); run(v.file); }
      else nudge();
    }, nudge);
  } else {
    unstash().catch(function () {}); /* never leave an old photo behind */
  }
  function nudge() {
    form.scrollIntoView({ behavior: "smooth", block: "center" });
    btn.classList.add("lc-scan-btn--nudge");
    setTimeout(function () { btn.classList.remove("lc-scan-btn--nudge"); }, 2600);
  }
})();
