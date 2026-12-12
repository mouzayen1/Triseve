/* TRISÈVE — lotion checker.
 * Reads a pasted ingredient list and points out the ingredient families Trisève leaves out.
 * Runs entirely in the browser: nothing pasted is sent anywhere.
 * The matching logic is plain functions (also loaded by scripts/test-checker.js in Node).
 */
(function (root, factory) {
  var api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  else root.TriseveLC = api;
})(typeof self !== "undefined" ? self : this, function () {
  "use strict";

  /* CI numbers 10000-74999 are synthetic organic dyes. 75000+ are natural colors and mineral pigments
     (titanium dioxide CI 77891, iron oxides CI 77491...), which are not flagged. */
  function ciDye(s) {
    var m = s.match(/\bci\s?(\d{5})\b/);
    return !!m && +m[1] >= 10000 && +m[1] < 75000;
  }

  /* family key -> patterns tested against one normalized ingredient name */
  var RULES = [
    ["silicones", [/methicone/, /siloxane/, /siloxysilicate/, /silsesquioxane/, /dimethiconol/]],
    ["peg", [/\bpeg[-\/\s]?(\d|ppg)/, /polyethylene glycol/, /polysorbate/, /[a-z]eth-\d/,
             /laureth|ceteareth|steareth|ceteth|oleth|pareth|myreth|trideceth|beheneth|gluceth/, /oxynol/]],
    ["mineraloil", [/mineral oil/, /paraffinum/, /paraffin/, /petrolatum/, /petroleum/,
                    /microcrystalline wax|cera microcristallina/, /isohexadecane|isododecane|isoeicosane/,
                    /polyisobutene|polybutene/]],
    ["fragrance", [/^(fragrance|parfum|perfume|aroma)\b/, /\b(fragrance|parfum)\b/]],
    ["allergens", [/^(d-)?limonene$|^linalool$|^citronellol$|^geraniol$|^citral$|^eugenol$|^isoeugenol$|^coumarin$|^farnesol$/,
                   /^benzyl (benzoate|salicylate|cinnamate)$|^hexyl cinnamal$|^cinnamal$|^cinnamyl alcohol$|^amyl cinnamal$/,
                   /^amylcinnamyl alcohol$|^anise alcohol$|^hydroxycitronellal$|^alpha-isomethyl ionone$|^butylphenyl methylpropional$/,
                   /^evernia (prunastri|furfuracea) extract$/]],
    ["parabens", [/paraben/, /phenoxyethanol/]],
    ["formaldehyde", [/dmdm hydantoin/, /imidazolidinyl urea/, /diazolidinyl urea/, /(^|[^a-z])quaternium-15\b/, /bronopol/,
                      /2-bromo-2-nitropropane/, /hydroxymethylglycinate/, /polyoxymethylene urea/, /methenamine/,
                      /bromo-?5-nitro-1,3-dioxane/]],
    ["isothiazolinones", [/isothiazolinone/]],
    ["bht", [/^bht$/, /butylated hydroxytoluene/, /^bha$/, /butylated hydroxyanisole/]],
    ["glycols", [/^(propylene|butylene) glycol$/]],
    ["edta", [/edta\b/, /edetate/]],
    ["dyes", [/(^|\s)(ext\.?\s)?(fd\s?&\s?c|d\s?&\s?c)\s[a-z]+\s(no\.?\s?)?\d+/, /^(red|yellow|blue|green|orange|violet)\s(no\.?\s?)?\d+(\slake)?$/, ciDye]],
  ];
  var ORDER = RULES.map(function (r) { return r[0]; });

  function norm(s) {
    return String(s)
      .toLowerCase()
      .replace(/[‐-―−]/g, "-")
      .replace(/[‘’]/g, "'")
      .replace(/\s+/g, " ")
      .replace(/^[\s*•·●▪◦\-–—+†‡^]+/, "")
      .replace(/[\s*.;:†‡^¹²³]+$/, "")
      .trim();
  }

  /* "Butyrospermum Parkii (Shea) Butter" -> "butyrospermumparkiibutter" */
  function canon(s) {
    return norm(s).replace(/\([^)]*\)/g, " ").replace(/[^a-z0-9]+/g, "");
  }
  /* Names to compare against our own ingredients: as written, without the bracket, and the bracketed
     common name + rest ("Shea Butter"). loose (pasted labels only) also tries each bracketed or
     slash-separated part on its own, so "Aqua (Water, Eau)" and "Water/Aqua/Eau" find "water". */
  function canonVariants(s, loose) {
    var out = [canon(s)];
    var n = norm(s);
    var m = n.match(/^(.*?)\(([^)]*)\)(.*)$/);
    if (m) {
      out.push((m[2] + m[3]).replace(/[^a-z0-9]+/g, ""));
      out.push((m[1] + m[3]).replace(/[^a-z0-9]+/g, ""));
      if (loose) m[2].split(/[\/,]/).forEach(function (p) { out.push(p.replace(/[^a-z0-9]+/g, "")); });
    }
    if (loose) n.split("/").forEach(function (p) { out.push(canon(p)); });
    return out.filter(Boolean);
  }

  /* Split a pasted label into ingredient names.
     Splits on commas, semicolons, bullets and new lines, but never inside brackets,
     and never on a comma followed by a digit ("1,2-Hexanediol"). */
  function tokenize(text) {
    var t = String(text || "")
      .replace(/\r/g, "")
      .replace(/\b(may contain|peut contenir)\s*[:\-]?|\+\/-\s*:?/gi, ", ")
      .replace(/(in)?active ingredients?\s*:/gi, ", ")
      .replace(/ingr[eé]dients?\s*:/gi, ", ")
      .replace(/\b(contains|composition)\s*:/gi, ", ");
    var out = [], cur = "", depth = 0;
    for (var i = 0; i < t.length; i++) {
      var ch = t[i];
      if (ch === "(" || ch === "[") depth++;
      if ((ch === ")" || ch === "]") && depth > 0) depth--;
      var split = false;
      if (depth === 0) {
        if (ch === "," && !/\d/.test(t[i + 1] || "")) split = true;
        else if (ch === ";" || ch === "\n" || ch === "•" || ch === "●" || ch === "▪") split = true;
        else if (ch === "." && /\s/.test(t[i + 1] || "") && !/\b(no|ext|st)$/i.test(cur)) split = true;
      }
      if (split) { push(cur); cur = ""; } else cur += ch;
    }
    push(cur);
    return out;
    function push(raw) {
      var r = raw.replace(/\s+/g, " ").replace(/^[\s*•·●▪◦\-–—+:]+/, "").replace(/[\s*.;:]+$/, "").trim();
      if (!r) return;
      var n = norm(r);
      if (!n || !/[a-z]/.test(n)) return;
      out.push({ raw: r, norm: n });
    }
  }

  function familiesOf(n) {
    var hit = [];
    for (var i = 0; i < RULES.length; i++) {
      var pats = RULES[i][1];
      for (var j = 0; j < pats.length; j++) {
        var p = pats[j];
        if (typeof p === "function" ? p(n) : p.test(n)) { hit.push(RULES[i][0]); break; }
      }
    }
    return hit;
  }

  /* ours: { canonName: "N° 333 · Crème Calme" } built from our formulas */
  function analyze(text, ours) {
    ours = ours || {};
    var tokens = tokenize(text);
    var fam = {}, flagged = 0, inOurs = 0;
    tokens.forEach(function (tk) {
      tk.families = familiesOf(tk.norm);
      if (tk.families.length) {
        flagged++;
        tk.families.forEach(function (f) { (fam[f] = fam[f] || []).push(tk.raw); });
      } else {
        var v = canonVariants(tk.raw, true);
        for (var i = 0; i < v.length; i++) if (ours[v[i]]) { tk.ours = ours[v[i]]; inOurs++; break; }
      }
    });
    var families = ORDER.filter(function (k) { return fam[k]; }).map(function (k) { return { key: k, found: fam[k] }; });
    return { tokens: tokens, families: families, flagged: flagged, inOurs: inOurs, total: tokens.length };
  }

  return { RULES: RULES, ORDER: ORDER, tokenize: tokenize, familiesOf: familiesOf, analyze: analyze, canon: canon, canonVariants: canonVariants, norm: norm };
});

/* ---------- page behaviour (browser only) ---------- */
(function () {
  if (typeof document === "undefined") return;
  var root = document.getElementById("lc");
  var dataEl = document.getElementById("lc-data");
  if (!root || !dataEl) return;
  var LC = window.TriseveLC;
  var DATA = JSON.parse(dataEl.textContent);
  var form = document.getElementById("lc-form");
  var input = document.getElementById("lc-input");
  var out = document.getElementById("lc-results");
  var status = document.getElementById("lc-status");
  var lastText = "";

  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  }
  function plural(n, one, many) { return n + " " + (n === 1 ? one : many); }

  function render(text, scroll) {
    var r = LC.analyze(text, DATA.ours);
    lastText = text;
    out.textContent = "";
    if (!r.total) { status.textContent = "Paste an ingredient list first."; out.hidden = true; return; }
    status.textContent = "";
    var wrap = el("div", "wrap lc-out");

    /* summary */
    var sum = el("div", "lc-sum");
    sum.appendChild(el("p", "lc-sum__n", String(r.flagged)));
    var st = el("div", "lc-sum__txt");
    if (r.flagged) {
      st.appendChild(el("p", "lc-sum__t", plural(r.flagged, "ingredient", "ingredients") + " from " + plural(r.families.length, "family", "families") + " we leave out of our creams"));
    } else {
      st.appendChild(el("p", "lc-sum__t", "Nothing from our list. This label skips every ingredient family we check for."));
    }
    var sub = "Out of " + plural(r.total, "ingredient", "ingredients") + " on this label";
    if (r.inOurs) sub += " · " + r.inOurs + " " + (r.inOurs === 1 ? "is" : "are") + " in our creams too";
    st.appendChild(el("p", "lc-sum__s", sub + "."));
    sum.appendChild(st);
    var act = el("div", "lc-sum__act");
    var share = el("button", "btn btn--ghost", "Share result"); share.type = "button";
    share.addEventListener("click", function () { doShare(r.flagged); });
    var again = el("button", "lc-again", "Check another"); again.type = "button";
    again.addEventListener("click", function () {
      input.value = ""; out.hidden = true; out.textContent = "";
      try { history.replaceState(null, "", location.pathname); } catch (e) {}
      input.focus(); window.scrollTo({ top: root.offsetTop - 90, behavior: "smooth" });
    });
    act.appendChild(share); act.appendChild(again);
    sum.appendChild(act);
    wrap.appendChild(sum);

    /* the label, read back */
    var chips = el("ol", "lc-chips");
    chips.setAttribute("aria-label", "Your label, ingredient by ingredient");
    r.tokens.forEach(function (tk) {
      var li = el("li", "lc-chip");
      if (tk.families.length) {
        li.classList.add("lc-chip--flag");
        var a = el("a", null, tk.raw);
        a.href = "#lc-f-" + tk.families[0];
        a.title = tk.families.map(function (k) { return DATA.families[k].name; }).join(" · ");
        li.appendChild(a);
      } else {
        li.textContent = tk.raw;
        if (tk.ours) { li.classList.add("lc-chip--ours"); li.title = "Also in " + tk.ours; }
      }
      chips.appendChild(li);
    });
    wrap.appendChild(chips);
    var legend = el("p", "lc-legend");
    legend.appendChild(el("span", "lc-key lc-key--flag", "Flagged"));
    if (r.inOurs) legend.appendChild(el("span", "lc-key lc-key--ours", "In our creams too"));
    legend.appendChild(el("span", "lc-key", "Everything else"));
    wrap.appendChild(legend);

    /* one card per family found */
    if (r.families.length) {
      var fams = el("div", "lc-fams");
      r.families.forEach(function (f, i) {
        var d = DATA.families[f.key];
        var card = el("details", "lc-fam");
        card.id = "lc-f-" + f.key;
        if (i < 2) card.open = true;
        var s = el("summary");
        s.appendChild(el("span", "lc-fam__name", d.name));
        s.appendChild(el("span", "lc-fam__count", String(f.found.length)));
        s.appendChild(el("span", "lc-fam__found", f.found.join(" · ")));
        s.appendChild(el("span", "lc-fam__short", d.short));
        card.appendChild(s);
        var b = el("div", "lc-fam__body");
        var p1 = el("p"); p1.appendChild(el("b", null, "What it is")); p1.appendChild(document.createTextNode(d.what)); b.appendChild(p1);
        var p2 = el("p"); p2.appendChild(el("b", null, "Why we leave it out")); p2.appendChild(document.createTextNode(d.concern)); b.appendChild(p2);
        var p3 = el("p"); p3.appendChild(el("b", null, "What we use instead")); p3.appendChild(document.createTextNode(d.ours)); b.appendChild(p3);
        var note = DATA.notes[f.key];
        if (note && f.found.some(function (x) { return x.toLowerCase().indexOf(note.when) > -1; })) {
          var pn = el("p", "lc-fam__note"); pn.appendChild(el("b", null, "Being straight with you")); pn.appendChild(document.createTextNode(note.text)); b.appendChild(pn);
        }
        if (d.link) {
          var pl = el("p", "lc-fam__more"); var a = el("a", null, "More on our ingredients page");
          a.href = "/ingredients#avoid-" + d.link; pl.appendChild(a); b.appendChild(pl);
        }
        card.appendChild(b);
        fams.appendChild(card);
      });
      wrap.appendChild(fams);
    }

    wrap.appendChild(el("p", "lc-fine", DATA.disclaimer));
    out.appendChild(wrap);
    out.hidden = false;
    try { history.replaceState(null, "", "#l=" + encodeURIComponent(text)); } catch (e) {}
    if (scroll) out.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function doShare(n) {
    var url = location.origin + location.pathname + "#l=" + encodeURIComponent(lastText);
    var msg = n ? "My lotion has " + plural(n, "ingredient", "ingredients") + " that Trisève leaves out. Check yours:"
                : "My lotion passed the Trisève lotion checker. Check yours:";
    if (navigator.share) {
      navigator.share({ title: "Lotion checker · Trisève", text: msg, url: url }).catch(function () {});
    } else if (navigator.clipboard) {
      navigator.clipboard.writeText(msg + " " + url).then(function () { status.textContent = "Link copied. Paste it anywhere to share."; },
        function () { status.textContent = url; });
    } else {
      status.textContent = url;
    }
  }

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    render(input.value, true);
  });
  document.querySelectorAll("[data-lc-example]").forEach(function (b) {
    b.addEventListener("click", function () {
      input.value = DATA.examples[b.getAttribute("data-lc-example")] || "";
      render(input.value, true);
    });
  });

  function fromHash() {
    var h = location.hash || "";
    if (h.indexOf("#l=") === 0) {
      var t = "";
      try { t = decodeURIComponent(h.slice(3)); } catch (e) { t = ""; }
      if (t && t !== lastText) { input.value = t; render(t, true); }
    } else if (h === "#example") {
      input.value = DATA.examples.typical; render(input.value, true);
    }
  }
  window.addEventListener("hashchange", fromHash);
  fromHash();
})();
