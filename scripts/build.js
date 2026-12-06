#!/usr/bin/env node
/*
 * build.js — generates the two product pages and /ingredients from data/*.js.
 *   node scripts/build.js
 * Then it runs sync-shell.js so every page has the shared header/footer.
 * The output is plain static HTML (Vercel serves it as-is; no build step on Vercel).
 */
const fs = require("fs");
const path = require("path");
const cp = require("child_process");
const { ingredients, creams } = require("../data/ingredients.js");
const { products, BASE } = require("../data/products.js");

const ROOT = path.resolve(__dirname, "..");
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const money = (n) => "$" + Number(n).toFixed(0);
const slugs = Object.keys(creams);

function write(rel, html) {
  const f = path.join(ROOT, rel);
  fs.mkdirSync(path.dirname(f), { recursive: true });
  fs.writeFileSync(f, html);
  console.log("wrote", rel);
}

function declaration(c) {
  return c.order.flatMap((id) => ingredients[id].decl).join(", ");
}

function head({ title, desc, p, image, ld }) {
  const url = BASE + p;
  const img = image || BASE + "/img/new/og.jpg";
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${url}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:type" content="website">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${img}">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#FBF6EF">
<link rel="icon" type="image/svg+xml" href="/favicon.svg">
<link rel="icon" type="image/png" sizes="32x32" href="/favicon-32.png">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<link rel="preload" href="/fonts/marcellus.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="/fonts/hanken.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/styles.css">
<script type="application/ld+json">
${JSON.stringify(ld)}
</script>
</head>
<body>
<!-- shell:top -->
<!-- /shell:top -->
<main id="main">
`;
}

const tail = `
</main>
<!-- shell:footer -->
<!-- /shell:footer -->
<script src="/site.js" defer></script>
</body>
</html>
`;

/* ---------- product page pieces ---------- */
function dossierRows(c) {
  return c.order
    .map((id) => {
      const i = ingredients[id];
      const hero = c.heroes.includes(id);
      return `      <div class="ing" id="${esc(c.slug)}-${id}">
        <div class="ing__id"><span class="inci">${esc(i.inci)}</span><span class="common">${esc(i.common)}</span></div>
        <div class="ing__tx"><p class="does">${esc(i.does)}</p><p class="from"><b>${esc(i.origin)}</b> ${esc(i.from)}</p>${i.note ? `<p class="from"><b>Note</b> ${esc(i.note)}</p>` : ""}</div>
        <span class="tag ${hero ? "tag--hero" : ""} ing__tag">${hero ? "∴ " : ""}${esc(i.role)}</span>
      </div>`;
    })
    .join("\n");
}

function gallery(pr, c) {
  if (pr.images.length) {
    const main = pr.images[0];
    return `<div class="gallery"><div class="gallery__main" id="g-main"><img class="g-photo" src="${main.src}" alt="${esc(main.alt)}" width="${main.w}" height="${main.h}"></div></div>`;
  }
  return `<div class="gallery"><div class="gallery__main" id="g-main"><div class="ph" role="img" aria-label="${esc(c.name)} — photography coming"><span class="dots">∴</span><b>TRISÈVE</b><i>${esc(c.name)}</i></div></div></div>`;
}

function accordion(title, inner, open) {
  return `<details class="acc__item"${open ? " open" : ""}><summary class="acc__btn">${title}<span class="ico">+</span></summary><div class="acc__panel">${inner}</div></details>`;
}

function productPage(slug) {
  const c = creams[slug];
  const pr = products[slug];
  const other = creams[slugs.find((s) => s !== slug)];
  const decl = declaration(c);
  const url = `${BASE}/products/${slug}`;
  const ld = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Product",
        name: `${c.name} ${c.number}`.replace(/ The calm$/, ""),
        brand: { "@type": "Brand", name: "Trisève" },
        description: pr.lede,
        category: "Skincare > Moisturizers",
        size: `${c.sizeG} g (${c.sizeOz} oz)`,
        image: pr.images.length ? pr.images.map((m) => BASE + m.src) : [BASE + "/img/new/og.jpg"],
        additionalProperty: [{ "@type": "PropertyValue", name: "Ingredients (INCI)", value: decl }],
        offers: { "@type": "Offer", price: c.price.toFixed(2), priceCurrency: "USD", availability: "https://schema.org/InStock", url },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: BASE + "/" },
          { "@type": "ListItem", position: 2, name: c.name, item: url },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: pr.faq.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
      },
    ],
  };

  let h = head({ title: pr.title, desc: pr.metaDesc, p: `/products/${slug}`, ld });
  h += `
<div class="wrap"><nav class="crumb" aria-label="Breadcrumb"><a href="/">Home</a> / <span>${esc(c.name)}</span></nav></div>

<!-- ============ BUY ============ -->
<section class="section--tight" id="buy">
  <div class="wrap buy">
    <div class="buy__stage rv">${gallery(pr, c)}</div>
    <div class="buy__panel">
      <p class="eyebrow">${esc(c.kind)} · ${c.sizeG} g · ${c.sizeOz} oz</p>
      <h1>${esc(pr.h1)}</h1>
      <p class="buy__num">${esc(pr.sub)}</p>
      <p class="lede">${esc(pr.lede)}</p>

      <div class="buy__priceline"><span class="price">${money(c.price)}</span><span class="buy__note">${c.sizeG} g · ${c.sizeOz} oz</span></div>
      <div class="buy__act">
        <div class="buy__row">
          <div class="qty" role="group" aria-label="Quantity">
            <button type="button" data-qty="-1" aria-label="Decrease quantity">−</button>
            <input type="number" inputmode="numeric" min="1" max="10" value="1" data-qty-input aria-label="Quantity">
            <button type="button" data-qty="1" aria-label="Increase quantity">+</button>
          </div>
          <button class="btn btn--brass" type="button" data-add="${slug}">Add to bag — ${money(c.price)}</button>
        </div>
        <p class="capture__msg" data-add-msg role="status" aria-live="polite"></p>
      </div>
      <div class="trust">${pr.chips.map((t) => `<span>${esc(t)}</span>`).join("")}</div>

      <dl class="qf">
        <div><dt>Good for</dt><dd>${esc(pr.quick.good)}</dd></div>
        <div><dt>Feels like</dt><dd>${esc(pr.quick.feels)}</dd></div>
        <div><dt>Smells like</dt><dd>${esc(pr.quick.smells)}</dd></div>
        <div><dt>Not in it</dt><dd>${esc(pr.quick.notin)}</dd></div>
      </dl>

      <div class="acc" style="margin-top:28px">
        ${accordion("Benefits", `<ul class="plain">${pr.benefits.map((b) => `<li>${esc(b)}</li>`).join("")}</ul>`, true)}
        ${accordion("How to use", `<ol class="plain">${pr.how.map(([t, d]) => `<li><b>${esc(t)}.</b> ${esc(d)}</li>`).join("")}</ol>`)}
        ${accordion("Full ingredients (INCI)", `<p class="inci-line">${esc(decl)}</p><p style="font-size:.82rem;color:var(--ink-faint)">Listed in descending order by weight; ingredients at or below 1% may be in any order. Each one is explained <a href="#dossier" style="text-decoration:underline">below</a> and in our <a href="/ingredients" style="text-decoration:underline">ingredient guide</a>.</p>`)}
        ${accordion("Shipping & returns", `<p>Complimentary U.S. shipping on orders $50+. Orders ship from Southern California within 2–3 business days. If it isn't for you, email us within 30 days of delivery. Full details on the <a href="/legal/shipping-returns" style="text-decoration:underline">shipping &amp; returns</a> page.</p>`)}
      </div>
    </div>
  </div>
</section>

<!-- ============ DOSSIER ============ -->
<section class="section" id="dossier">
  <div class="wrap">
    <p class="eyebrow">The dossier · formulated in the open</p>
    <h2 style="max-width:22ch">${c.order.length} lines. Every one explained, every source named.</h2>
    <p class="lede" style="margin-bottom:44px">This is the entire formula, in the order it appears on the jar. Where we use a branded blend, it is shown as one line with its full INCI names. Nothing is hidden behind “fragrance”, and we say plainly when an ingredient is lab-made.</p>
    <div class="dossier rv">
      <div class="dossier__head"><span class="t">Full formula · ${esc(c.number)}</span><span class="s">the whole jar, line by line</span></div>
${dossierRows(c)}
      <div class="dossier__foot"><span class="mono" style="color:var(--laurier)">∴ = hero active</span><span>Questions about any line? <a data-email href="#" style="text-decoration:underline;display:inline"></a>, the formulator answers.</span></div>
    </div>
  </div>
</section>

<!-- ============ RITUAL / BUNDLE ============ -->
<section class="section--tight">
  <div class="wrap">
    <p class="eyebrow">Complete the ritual</p>
    <div class="bundle rv">
      <a class="bundle__card" href="/products/${other.slug}">
        <span class="bundle__kind">${esc(other.kind)}</span>
        <span class="bundle__name">${esc(other.name)}</span>
        <span class="bundle__meta">${money(other.price)} · ${other.sizeG} g</span>
      </a>
      <div class="bundle__cta">
        <p class="lede" style="margin:0 0 18px">${slug === "creme-essentielle-333" ? "Hands and body by day, face by night: the two creams, one routine." : "The face cream pairs with N° 333 for hands and body: one routine, one formula standard."}</p>
        <button class="btn btn--ghost" type="button" data-add-both>Add both — ${money(c.price + other.price)}</button>
        <p class="capture__msg" data-add-msg role="status" aria-live="polite"></p>
      </div>
    </div>
  </div>
</section>

<!-- ============ LEAVE OUT ============ -->
<section class="section dark">
  <div class="wrap split">
    <div class="rv">
      <p class="eyebrow">What we leave out</p>
      <h2>Formulated without the usual shortcuts.</h2>
      <p class="lede" style="margin-top:16px">No silicones, no PEG emulsifiers, no mineral oil or petrolatum, no synthetic fragrance. Every exclusion has a reason, and a replacement that works.</p>
      <a class="btn btn--ghost" href="/ingredients" style="margin-top:12px">How we compare</a>
    </div>
    <div class="rv"><div class="stat3" style="margin-top:0">
      <div><span class="n">${c.order.length}</span><span class="l">Lines in the formula</span></div>
      <div><span class="n">0</span><span class="l">Silicones</span></div>
      <div><span class="n">0</span><span class="l">Hidden behind “fragrance”</span></div>
    </div></div>
  </div>
</section>

<!-- ============ REVIEWS ============ -->
<section class="section--tight">
  <div class="wrap">
    <p class="eyebrow">Reviews</p>
    <div class="reviews-empty rv">
      <p class="mono" style="margin:0 0 12px">VERIFIED CUSTOMERS ONLY</p>
      <p style="max-width:52ch;margin:0 auto;color:var(--ink-soft)">Reviews here will come from verified customers only: no seeded five-stars, no incentivized praise.</p>
    </div>
  </div>
</section>

<!-- ============ FAQ ============ -->
<section class="section--tight">
  <div class="wrap" style="max-width:860px">
    <p class="eyebrow">Questions, answered plainly</p>
    <h2>${esc(c.name)}: FAQ</h2>
    <div class="acc" style="margin-top:30px">
${pr.faq.map(([q, a]) => "      " + accordion(esc(q), `<p>${esc(a)}</p>`)).join("\n")}
    </div>
  </div>
</section>

<div class="sticky-buy" data-sticky hidden>
  <span><b>${esc(c.name)}</b> · ${money(c.price)}</span>
  <button class="btn btn--brass" type="button" data-add="${slug}">Add to bag</button>
</div>
`;
  h += tail;
  write(`products/${slug}/index.html`, h);
}

/* ---------- /ingredients ---------- */
const LEAVE_OUT = [
  ["Silicones", "Dimethicone, cyclomethicone and relatives imitate silkiness by coating skin. Our glide comes from a sugarcane-derived alkane and plant-derived esters instead.", "both"],
  ["PEG emulsifiers", "Ethoxylated emulsifiers are a common shortcut. Ours is a PEG-free pair of plant fatty alcohols and a glucose-derived surfactant.", "both"],
  ["Synthetic fragrance", "“Fragrance” is the one legal word that can stand in for many undisclosed ingredients. We never use it, so everything in the jar is named.", "both"],
  ["Mineral oil & petrolatum", "Petroleum by-products that seal by sitting on top of skin. Squalane, shea and plant oils do the sealing here.", "both"],
  ["Parabens & phenoxyethanol", "The preservatives clean-label readers scan for first. N° 333 is preserved with a fermentation-based system instead.", "333"],
  ["Synthetic dyes", "The cream is the color the formula makes it. Nothing is tinted to look richer than it is.", "both"],
];

const COMPARE = [
  ["Silky glide", "Dimethicone, cyclomethicone (silicones)", "Hemisqualane (sugarcane), isoamyl laurate, coco-caprylate/caprate"],
  ["Emulsifier", "PEG-based emulsifiers, such as Ceteareth-20 or PEG-100 stearate", "Montanov 202: plant fatty alcohols and a glucose-derived surfactant"],
  ["Preservation", "Parabens or phenoxyethanol", "Lactobacillus ferments, aspen bark extract and gluconolactone"],
  ["Sealing oils", "Mineral oil and petrolatum", "Squalane, shea butter, castor oil, sunflower and jojoba oils"],
  ["Antioxidant", "BHT or BHA", "Vitamin E (tocopherol)"],
  ["Fragrance", "“Fragrance” or “parfum”, which can hide many undisclosed ingredients", "None. Fragrance-free, not masked"],
  ["Disclosure", "A list of names", "Every ingredient’s job and source explained, including what is lab-made"],
];

function ingredientsPage() {
  const used = {};
  slugs.forEach((s) => creams[s].order.forEach((id) => (used[id] = used[id] || []).push(s)));
  const ids = Object.keys(used).sort((a, b) => ingredients[a].common.localeCompare(ingredients[b].common));
  const labMade = ids.filter((id) => ingredients[id].origin === "Lab-made").map((id) => ingredients[id].common);

  const faq = [
    ["What makes Trisève different from other lotions?", "Trisève creams are formulated without silicones, PEG emulsifiers, mineral oil, petrolatum and synthetic fragrance. Every ingredient is published with its job and source, and we say plainly which ingredients are lab-made."],
    ["Are Trisève creams natural?", "We say “naturally derived” and “plant-based” where that is accurate, and we label what is lab-made (panthenol, allantoin, ceramides and the soft-focus powder). We do not use “all natural” or “non-toxic”, because those words have no regulated meaning."],
    ["Do Trisève creams contain silicones?", "No. The silky feel comes from plant-derived esters and a sugarcane-derived alkane. The small amount of soft-focus powder is a silica-based bead and is not a silicone."],
    ["Are the creams fragrance-free?", "Yes. There is no perfume and no masking fragrance. You may notice the faint scent of plant oils, which fades on skin."],
    ["How are the creams preserved?", "With a fermentation-based system of Lactobacillus ferments, aspen bark extract and gluconolactone, rather than parabens or phenoxyethanol. One disclosure: Crème Calme’s ceramide complex is supplied pre-preserved, so it brings a small amount of phenoxyethanol and ethylhexylglycerin into that cream. Both are listed on its page. N° 333 contains neither."],
  ];
  const ld = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "WebPage", name: "Ingredients & standards", url: BASE + "/ingredients", description: "What is in Trisève creams, where each ingredient comes from, what it does, and how it compares to a conventional lotion." },
      { "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Home", item: BASE + "/" }, { "@type": "ListItem", position: 2, name: "Ingredients", item: BASE + "/ingredients" }] },
      { "@type": "FAQPage", mainEntity: faq.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) },
    ],
  };

  let h = head({
    title: "Ingredients & Standards: Silicone-Free, Fragrance-Free Creams | Trisève",
    desc: "What is in Trisève creams, where each ingredient comes from, what it does for skin, and how it compares to a conventional lotion. Formulated without silicones, PEGs, mineral oil and synthetic fragrance.",
    p: "/ingredients", ld,
  });
  h += `
<section class="section--tight">
  <div class="wrap" style="max-width:900px">
    <p class="eyebrow">Ingredients &amp; standards</p>
    <h1 style="max-width:16ch">Skincare you can read.</h1>
    <p class="lede" style="margin-top:20px">Trisève creams are formulated without silicones, PEG emulsifiers, mineral oil, petrolatum or synthetic fragrance. Every ingredient is listed on its product page and explained here: what it is, where it comes from, what it does for skin, and what a conventional lotion would use in its place.</p>
  </div>
</section>

<section class="section--tight">
  <div class="wrap">
    <div class="method rv">
      <div class="method__step"><span class="k">Rule · I</span><h3>Every job, spelled out</h3><p>Not a wall of Latin. Each ingredient’s function is written for humans and published beside its INCI name.</p></div>
      <div class="method__step"><span class="k">Rule · II</span><h3>Every source, named</h3><p>Sugarcane, coconut, oat, aspen bark, fermented glucose: you’ll know where each ingredient comes from.</p></div>
      <div class="method__step"><span class="k">Rule · III</span><h3>Honest about what’s lab-made</h3><p>${esc(labMade.join(", "))}: we label them as lab-made. Precision about claims is the point of the brand.</p></div>
    </div>
  </div>
</section>

<section class="section dark" id="leave-out">
  <div class="wrap">
    <p class="eyebrow">Formulated without</p>
    <h2 style="max-width:20ch">What’s not in the jar, and why.</h2>
    <div class="leave rv" style="margin-top:44px">
${LEAVE_OUT.map(([t, d, ap]) => `      <div class="leave__item"><h4>${esc(t)}${ap === "333" ? ' <small class="scope">N° 333</small>' : ""}</h4><p>${esc(d)}</p></div>`).join("\n")}
    </div>
  </div>
</section>

<section class="section" id="compare">
  <div class="wrap" style="max-width:1040px">
    <p class="eyebrow">How we compare</p>
    <h2 style="max-width:22ch">Trisève vs. a typical conventional lotion.</h2>
    <p class="lede" style="margin:16px 0 36px">Many conventional lotions use the shortcuts in the middle column. Not all do, so check any label. This is how we make the same jobs work instead.</p>
    <div class="cmp-wrap">
      <table class="cmp">
        <caption class="skip">Comparison of a typical conventional lotion and Trisève creams by ingredient role</caption>
        <thead><tr><th scope="col">Job in a cream</th><th scope="col">Typical conventional lotion</th><th scope="col">Trisève</th></tr></thead>
        <tbody>
${COMPARE.map(([a, b, c]) => `          <tr><th scope="row">${esc(a)}</th><td>${esc(b)}</td><td>${esc(c)}</td></tr>`).join("\n")}
        </tbody>
      </table>
    </div>
    <p class="finetext" style="margin-top:18px;max-width:70ch">Disclosure: Crème Calme’s ceramide complex is supplied pre-preserved, so it brings a small amount of phenoxyethanol and ethylhexylglycerin into that cream. They are listed on its page, and they are not part of our own preservation system. N° 333 contains neither.</p>
  </div>
</section>

<section class="section--tight espresso">
  <div class="wrap split">
    <div class="rv"><p class="eyebrow">On the word “natural”</p><h2>Naturally derived, not “all natural”.</h2></div>
    <div class="rv">
      <p class="lede">“Natural” and “non-toxic” have no regulated meaning on a skincare label, so we don’t build our claims on them. We say where an ingredient comes from: plant, fermentation, naturally derived, or lab-made. Some of the best-performing ingredients in skincare, like panthenol, ceramides and allantoin, are made in a lab, and we label them that way.</p>
      <p style="color:var(--bone-ink-soft)">We say <em>halal-conscious</em> rather than <em>halal-certified</em>, because we have not completed third-party certification.</p>
    </div>
  </div>
</section>

<section class="section" id="glossary">
  <div class="wrap">
    <p class="eyebrow">Glossary · every ingredient, in plain English</p>
    <h2>Know your ingredients as well as we do.</h2>
    <p class="lede" style="margin-bottom:44px">${ids.length} ingredients across both creams. Each shows where it comes from, what it does for skin, and what it replaces in a conventional formula.</p>
    <div class="gl">
${ids
  .map((id) => {
    const i = ingredients[id];
    const inCreams = used[id].map((s) => `<a href="/products/${s}#${s}-${id}">${esc(creams[s].number === "The calm" ? "Crème Calme" : creams[s].number)}</a>`).join(" · ");
    return `      <article class="gl__item" id="ing-${id}">
        <p class="gl__meta"><span class="badge">${esc(i.origin)}</span> <span>${esc(i.role)}</span></p>
        <h3>${esc(i.common)}</h3>
        <p class="gl__inci">${esc(i.inci)}</p>
        <p>${esc(i.does)}</p>
        <p class="gl__from"><b>Comes from</b> ${esc(i.from)}</p>
        ${i.replaces ? `<p class="gl__from"><b>Instead of</b> ${esc(i.replaces)}</p>` : ""}
        ${i.note ? `<p class="gl__from"><b>Note</b> ${esc(i.note)}</p>` : ""}
        <p class="gl__in"><b>In</b> ${inCreams}</p>
      </article>`;
  })
  .join("\n")}
    </div>
    <p style="margin-top:36px;color:var(--ink-soft)">Our products are cosmetics. They moisturize, soften and improve how skin looks and feels, and we will not dress that up in medical language it hasn’t earned.</p>
  </div>
</section>

<section class="section--tight">
  <div class="wrap" style="max-width:860px">
    <p class="eyebrow">Questions, answered plainly</p>
    <h2>Ingredients FAQ</h2>
    <div class="acc" style="margin-top:30px">
${faq.map(([q, a]) => "      " + accordion(esc(q), `<p>${esc(a)}</p>`)).join("\n")}
    </div>
  </div>
</section>

<section class="section--tight dark">
  <div class="wrap" style="max-width:880px">
    <p class="eyebrow">The two creams</p>
    <h2>Read the whole formula, then decide.</h2>
    <div style="display:flex;gap:14px;flex-wrap:wrap;margin-top:30px">
      <a class="btn btn--brass" href="/products/creme-essentielle-333">N° 333 · Hand &amp; body</a>
      <a class="btn btn--ghost" href="/products/la-creme-calme">Crème Calme · Face</a>
    </div>
  </div>
</section>
`;
  h += tail;
  write("ingredients/index.html", h);
}

/* ---------- checklist ---------- */
function checklist() {
  console.log("\n=== PRE-LAUNCH VERIFICATION CHECKLIST (from data/ingredients.js) ===");
  const seen = new Set();
  slugs.forEach((s) =>
    creams[s].order.forEach((id) => {
      const i = ingredients[id];
      if (!i.verify || seen.has(id)) return;
      seen.add(id);
      i.verify.forEach((v) => console.log(` - [${i.common}] ${v}`));
    })
  );
  console.log(`(${seen.size} ingredients need supplier confirmation before launch)\n`);
}

slugs.forEach(productPage);
ingredientsPage();
checklist();
cp.execFileSync(process.execPath, [path.join(__dirname, "sync-shell.js")], { stdio: "inherit" });
