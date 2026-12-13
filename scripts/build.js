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
const avoid = require("../data/avoid.js");
const checker = require("../data/checker.js");
const inciCommon = require("../data/inci-common.js");
const LC = require("../lc.js");
const { stamp, COLOR_SCHEME } = require("./assets.js");
require("./test-checker.js"); // stops the build if a lotion-checker rule breaks
const CAMERA = `<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" focusable="false"><path d="M8.6 5.5 7.1 7.5H4.6A1.6 1.6 0 0 0 3 9.1v8.8a1.6 1.6 0 0 0 1.6 1.6h14.8a1.6 1.6 0 0 0 1.6-1.6V9.1a1.6 1.6 0 0 0-1.6-1.6h-2.5l-1.5-2z" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"/><circle cx="12" cy="13.3" r="3.5" fill="none" stroke="currentColor" stroke-width="1.4"/></svg>`;
const AVOID_ORDER = ["silicones", "mineraloil", "peg", "parabens", "fragrance", "bht", "glycols", "edta", "dyes"];

const ROOT = path.resolve(__dirname, "..");
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const money = (n) => "$" + Number(n).toFixed(0);
const slugs = Object.keys(creams);

function write(rel, html) {
  const f = path.join(ROOT, rel);
  fs.mkdirSync(path.dirname(f), { recursive: true });
  fs.writeFileSync(f, rel.endsWith(".html") ? stamp(html) : html);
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
${COLOR_SCHEME}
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
/* One ingredient = one tap-to-open card. Closed: name + one plain line. Open: the detail. */
function ingCard(id, slug, inLinks) {
  const i = ingredients[id];
  const a = i.avoid && avoid[i.avoid];
  const showAvoid = a && !(a.scope === "333" && slug === "la-creme-calme");
  return `<details class="ic" id="${slug ? esc(slug) + "-" : "ing-"}${id}"${inLinks ? ` data-in="${inLinks.slugs.join(" ")}"` : ""}>
        <summary><span class="ic__name">${esc(i.common)}</span><span class="ic__badge">${esc(i.origin)}</span><span class="ic__plain">${esc(i.plain)}</span></summary>
        <div class="ic__body">
          <p><b>What it is</b>${esc(i.what)}</p>
          <p><b>Where it comes from</b>${esc(i.from)}</p>
          <p><b>Why we use it</b>${esc(i.does)}</p>
          ${showAvoid ? `<p><b>Instead of</b><a href="/ingredients#avoid-${i.avoid}">${esc(a.name)}</a>. ${esc(a.short)}</p>` : ""}
          ${i.note ? `<p><b>Good to know</b>${esc(i.note)}</p>` : ""}
          <p class="ic__label"><b>On the label</b>${esc(i.inci)}</p>
          ${inLinks ? `<p class="ic__label"><b>Found in</b>${inLinks.html}</p>` : ""}
        </div>
      </details>`;
}
function dossierRows(c) {
  return c.order.map((id) => "      " + ingCard(id, c.slug, null)).join("\n");
}

/* Product gallery: one large view + a row of thumbnails (photos and short muted loops). */
function mediaEl(m, main) {
  if (m.type === "video") {
    return `<video muted loop playsinline${main ? " autoplay" : ""} preload="${main ? "auto" : "none"}" poster="${m.poster}" aria-label="${esc(m.alt)}"><source src="${m.src}" type="video/mp4"></video>`;
  }
  return `<img class="g-photo" src="${m.src}" srcset="${m.srcset}" sizes="(max-width:960px) 100vw, 56vw" alt="${esc(m.alt)}" width="${m.w}" height="${m.h}"${m.pos ? ` style="object-position:${m.pos}"` : ""}${main ? ' fetchpriority="high"' : ""}>`;
}
function gallery(pr, c) {
  const list = pr.media || [];
  if (!list.length) {
    return `<div class="gallery"><div class="gallery__main" id="g-main"><div class="ph" role="img" aria-label="${esc(c.name)} — photography coming"><span class="dots">∴</span><b>TRISÈVE</b><i>${esc(c.name)}</i></div></div></div>`;
  }
  const thumbs = list.length < 2 ? "" : `<div class="gallery__thumbs">${list.map((m, i) =>
    `<button type="button" data-type="${m.type}" data-src="${m.src}"${m.srcset ? ` data-srcset="${m.srcset}"` : ""}${m.poster ? ` data-poster="${m.poster}"` : ""}${m.pos ? ` data-pos="${m.pos}"` : ""} aria-label="${esc((m.type === "video" ? "Video: " : "") + m.alt)}"${i === 0 ? ' aria-current="true"' : ""}><img src="${m.thumb}" alt="" loading="lazy" width="120" height="120"></button>`).join("")}</div>`;
  return `<div class="gallery"><div class="gallery__main" id="g-main">${mediaEl(list[0], true)}</div>${thumbs}</div>`;
}

/* "Every ingredient in the picture is in the jar": the two ingredient flat-lays, with what each prop is in the formula. */
function inPhotoBand() {
  const fig = (img, alt, name, href, key) => `      <figure class="inphoto__fig rv">
        <a href="${href}"><img src="/img/new/${img}-700.webp" srcset="/img/new/${img}-700.webp 700w, /img/new/${img}-1200.webp 1200w" sizes="(max-width:720px) 100vw, 50vw" alt="${esc(alt)}" width="1200" height="1490" loading="lazy"></a>
        <figcaption><b>${name}</b><ul class="inphoto__key">${key.map(([p, i]) => `<li><span>${esc(p)}</span>${esc(i)}</li>`).join("")}</ul></figcaption>
      </figure>`;
  return `<section class="section--tight inphoto">
  <div class="wrap">
    <p class="eyebrow">No props for show</p>
    <h2>Every ingredient in the picture is in the jar.</h2>
    <div class="inphoto__grid">
${fig("zellige", "N° 333 on blue and white tiles with oats, sunflower petals, shea butter, a dropper of oil and an olive branch", "N° 333", "/products/creme-essentielle-333",
  [["Oats", "oat kernel oil"], ["Sunflower", "sunflower seed oil"], ["Shea", "shea butter"], ["Olive", "olive squalane"], ["The oil", "jojoba and castor oils"]])}
${fig("calme-marble", "La Crème Calme open on green marble with centella leaves, rosehips, olive leaves, jojoba seeds, oats and coconut", "Crème Calme", "/products/la-creme-calme",
  [["Centella", "centella extract"], ["Rosehips", "rosehip seed oil"], ["Jojoba", "jojoba oil"], ["Oats", "oat kernel oil"], ["Olive", "olive squalane"], ["Coconut", "coconut fruit extract, in our ferment preservative"]])}
    </div>
  </div>
</section>`;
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
        image: (pr.media || []).some((m) => m.type === "image") ? pr.media.filter((m) => m.type === "image").map((m) => BASE + m.src) : [BASE + "/img/new/og.jpg"],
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
    <h2 style="max-width:22ch">The full formula. Nothing hidden.</h2>
    <p class="lede" style="margin-bottom:36px">The whole formula, in label order. Tap any ingredient to see what it is and why it’s there.</p>
    <div class="icgrid icgrid--list rv">
${dossierRows(c)}
    </div>
    <p style="margin-top:26px;color:var(--ink-soft);font-size:.92rem">Questions about any ingredient? <a data-email href="#" style="text-decoration:underline"></a></p>
    <a class="lc-xlink" href="/lotion-checker"><span>Lotion checker</span>Compare it with the lotion you use now →</a>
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
      <div><span class="n">100%</span><span class="l">Of the formula explained</span></div>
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
const GROUPS = [
  ["Hydrate", "Pull water in and hold it", ["aqua", "glycerin", "hyaluronate", "sodiumpca", "panthenol", "propanediol"]],
  ["Soften & seal", "Plant oils and butters that lock moisture in", ["squalane", "shea", "sunflower", "jojoba", "castor", "oat", "rosehip"]],
  ["Silky feel", "The glide, without silicones", ["c1315", "isoamyl", "cococaprylate", "microsilica"]],
  ["Soothe & repair", "The calming actives in Crème Calme", ["ceramides", "betaglucan", "centella", "allantoin"]],
  ["Keep it fresh", "Preservation without parabens", ["leucidal", "amticide", "aspen", "tocopherol", "phytate"]],
  ["Hold it together", "Texture and balance", ["montanov", "sclerotium", "gdl", "citric"]],
];

function ingredientsPage() {
  const used = {};
  slugs.forEach((s) => creams[s].order.forEach((id) => (used[id] = used[id] || []).push(s)));
  const ids = Object.keys(used).sort((a, b) => ingredients[a].common.localeCompare(ingredients[b].common));

  const grouped = GROUPS.flatMap((g) => g[2]);
  ids.forEach((id) => { if (!grouped.includes(id)) throw new Error("ingredient not in a GROUP: " + id); });
  // Visible FAQ is short. The "is X bad" answers live in the swap rows (visible on tap) and are mirrored in JSON-LD.
  const faq = [
    ["What makes Trisève different from other lotions?", "Trisève creams are made without silicones, PEG emulsifiers, mineral oil, petrolatum and synthetic fragrance. Every ingredient is named and explained in plain words."],
    ["Are Trisève creams natural?", "Most of each cream is plant oils, ferments and naturally derived ingredients. A few are nature-identical or skin-identical: panthenol (pro-vitamin B5), allantoin and ceramides are made to match molecules found in nature and in your own skin, which keeps them pure and consistent."],
    ["Are the creams fragrance-free?", "Yes. No perfume and no masking scent. You may notice a faint scent of plant oils, which fades on skin."],
    ["How are the creams preserved?", "With Lactobacillus ferments, aspen bark extract and gluconolactone. One disclosure: Crème Calme’s ceramide complex comes already preserved, so it brings a small amount of phenoxyethanol and ethylhexylglycerin into that cream. N° 333 contains neither."],
  ];
  const faqLd = faq.concat(AVOID_ORDER.map((k) => ["Why doesn’t Trisève use " + avoid[k].name.toLowerCase() + "?", avoid[k].concern]));
  const ld = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "WebPage", name: "Ingredients & standards", url: BASE + "/ingredients", description: "What is in Trisève creams, where each ingredient comes from, what it does, and how it compares to a conventional lotion." },
      { "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Home", item: BASE + "/" }, { "@type": "ListItem", position: 2, name: "Ingredients", item: BASE + "/ingredients" }] },
      { "@type": "FAQPage", mainEntity: faqLd.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) },
    ],
  };

  let h = head({
    title: "Ingredients & Standards: Silicone-Free, Fragrance-Free Creams | Trisève",
    desc: "What is in Trisève creams, where each ingredient comes from, what it does for skin, and how it compares to a conventional lotion. Formulated without silicones, PEGs, mineral oil and synthetic fragrance.",
    p: "/ingredients", ld,
  });
  h += `
<section class="section--tight ihero">
  <div class="wrap">
    <p class="eyebrow">Ingredients</p>
    <h1>Everything in the jar.<br>Nothing to hide.</h1>
    <p class="lede">Every ingredient, named and explained. Tap any one to see what it is and why it’s there.</p>
    <ul class="ifacts">
      <li>No silicones</li><li>No mineral oil</li><li>No fragrance</li><li>No PEGs</li><li>Every ingredient explained</li>
    </ul>
  </div>
</section>

${inPhotoBand()}

<section class="section dark" id="leave-out">
  <div class="wrap" style="max-width:980px">
    <p class="eyebrow">What we swapped</p>
    <h2>Same job. Better ingredient.</h2>
    <p class="lede" style="margin:14px 0 34px">What a typical lotion uses, and what we use for the same job. Tap a row for the reason.</p>
    <div class="swaps" id="compare">
${AVOID_ORDER.map((k) => { const a = avoid[k]; return `      <details class="swap" id="avoid-${k}">
        <summary><span class="swap__job">${esc(a.job)}</span><span class="swap__out">${esc(a.name)}</span><span class="swap__in">${esc(a.swap)}${a.scope === "333" ? " <small>N° 333</small>" : ""}</span></summary>
        <div class="swap__body">
          <p>${esc(a.concern)}</p>
          <p class="swap__meta"><b>On a label</b> ${esc(a.examples)}</p>
          <p class="swap__meta"><b>We use</b> ${esc(a.ours)}</p>
        </div>
      </details>`; }).join("\n")}
    </div>
    <p class="finetext" style="margin-top:22px;color:var(--bone-ink-soft)">These ingredients are legal and common. We leave them out by choice. Crème Calme’s ceramide complex comes already preserved, so that cream carries a small amount of phenoxyethanol.</p>
    <a class="lc-xlink lc-xlink--dark" href="/lotion-checker"><span>Lotion checker</span>See which of these are in the lotion you own →</a>
  </div>
</section>

<section class="section" id="glossary">
  <div class="wrap">
    <p class="eyebrow">What’s inside</p>
    <h2>Every ingredient, in plain words.</h2>
    <div class="ifilter" role="group" aria-label="Show ingredients for">
      <button type="button" class="is-on" data-filter="all">All</button>
      <button type="button" data-filter="creme-essentielle-333">N° 333 · Hand &amp; body</button>
      <button type="button" data-filter="la-creme-calme">Crème Calme · Face</button>
    </div>
${GROUPS.map(([t, sub, list]) => `    <div class="igroup">
      <h3>${esc(t)} <small>${esc(sub)}</small></h3>
      <div class="icgrid">
${list.filter((id) => used[id]).map((id) => "      " + ingCard(id, null, { slugs: used[id], html: used[id].map((s) => `<a href="/products/${s}">${esc(creams[s].name)}</a>`).join(" · ") })).join("\n")}
      </div>
    </div>`).join("\n")}
    <p class="ilegend"><b>Nature-identical</b> an exact copy of a molecule found in nature, made pure. <b>Skin-identical</b> matches what is already in your skin. <b>Precision-made</b> made to an exact spec for a smooth, consistent result.</p>
  </div>
</section>

<section class="section--tight">
  <div class="wrap" style="max-width:860px">
    <p class="eyebrow">Quick answers</p>
    <h2>FAQ</h2>
    <div class="acc" style="margin-top:30px">
${faq.map(([q, a]) => "      " + accordion(esc(q), `<p>${esc(a)}</p>`)).join("\n")}
    </div>
  </div>
</section>

<section class="section--tight dark">
  <div class="wrap" style="max-width:880px">
    <h2>Two creams. Read the label, then decide.</h2>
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

/* ---------- /lotion-checker ---------- */
function lotionCheckerPage() {
  // Copy for every family the checker can flag: the swap-list families from avoid.js, the rest from checker.js.
  const fams = {};
  LC.ORDER.forEach((k) => {
    const a = avoid[k], x = checker.families[k], src = a || x;
    if (!src) throw new Error("lotion checker: no copy for family " + k);
    fams[k] = { name: src.name, what: src.what, concern: src.concern, short: src.short, ours: src.ours, examples: src.examples, link: a ? k : null };
  });
  // Our own ingredient names, so a pasted label can show "in our creams too".
  const short = { "creme-essentielle-333": "N° 333", "la-creme-calme": "Crème Calme" };
  const sets = {};
  slugs.forEach((s) => creams[s].order.forEach((id) => ingredients[id].decl.forEach((d) =>
    LC.canonVariants(d).forEach((v) => (sets[v] = sets[v] || new Set()).add(short[s])))));
  sets.water = sets.aqua; sets.eau = sets.aqua; sets.glycerine = sets.glycerin;
  const ours = {};
  Object.keys(sets).forEach((k) => (ours[k] = [...sets[k]].join(" and ")));

  const data = {
    families: fams, ours, notes: checker.notes, disclaimer: checker.disclaimer,
    examples: { typical: checker.typical, n333: declaration(creams["creme-essentielle-333"]), calme: declaration(creams["la-creme-calme"]) },
  };
  const ld = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "WebApplication", name: "Lotion checker", url: BASE + "/lotion-checker", applicationCategory: "UtilitiesApplication", operatingSystem: "Any",
        browserRequirements: "Requires JavaScript", offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
        description: "Paste or photograph any lotion's ingredient list to see the silicones, PEGs, mineral oil, fragrance and other ingredients Trisève leaves out, each explained in plain words. Photos are read on the device." },
      { "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Home", item: BASE + "/" }, { "@type": "ListItem", position: 2, name: "Lotion checker", item: BASE + "/lotion-checker" }] },
      { "@type": "FAQPage", mainEntity: checker.faq.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) },
    ],
  };
  const card = (img, w, h, name, meta, href) => `<a class="lc-shop__card" href="${href}"><img src="/img/new/${img}-700.webp" alt="" width="${w}" height="${h}" loading="lazy"><span>${name}</span><small>${meta}</small></a>`;

  let h = head({
    title: "Lotion Checker: Silicones, PEGs or Fragrance in Your Lotion? | Trisève",
    desc: "Paste or photograph the ingredient list from any lotion or cream. See the silicones, PEGs, mineral oil, fragrance and other ingredients we leave out, each explained in plain words. Free, and nothing you paste or photograph leaves your device.",
    p: "/lotion-checker", image: BASE + "/img/new/og-checker.jpg", ld,
  });
  h += `
<section class="lc-hero" id="lc">
  <div class="wrap lc-hero__in">
    <div class="lc-hero__text">
      <p class="eyebrow">Lotion checker · free</p>
      <h1>What’s really in your lotion?</h1>
      <p class="lede">Paste the ingredient list from any lotion or cream, or snap a photo of the label. We’ll point out the silicones, PEGs, mineral oil, fragrance and other shortcuts we leave out of ours, and explain each one in plain words.</p>
    </div>
    <form class="lc-form" id="lc-form" novalidate>
      <label class="lc-form__label" for="lc-input">Ingredient list</label>
      <textarea id="lc-input" rows="6" spellcheck="false" autocapitalize="off" autocomplete="off" placeholder="Paste it here, e.g. Water, Glycerin, Dimethicone, Fragrance…"></textarea>
      <div class="lc-form__row">
        <button class="btn" type="submit">Check my lotion</button>
        <button class="btn btn--ghost lc-scan-btn" type="button" id="lc-scan-btn" hidden>${CAMERA}<span data-t data-touch="Scan the label" data-desk="Upload a photo">Scan the label</span></button>
      </div>
      <p class="lc-scan-alt" id="lc-scan-alt" hidden><button type="button">Choose a photo you already took</button></p>
      <input type="file" id="lc-file" accept="image/*" capture="environment" hidden>
      <input type="file" id="lc-file-lib" accept="image/*" hidden>
      <div class="lc-scan" id="lc-scan" hidden>
        <div class="lc-scan__shot"><img id="lc-scan-img" alt="Your photo"><span class="lc-scan__line" aria-hidden="true"></span></div>
        <div class="lc-scan__body">
          <p class="lc-scan__msg" id="lc-scan-msg" role="status" aria-live="polite"></p>
          <div class="lc-scan__bar" aria-hidden="true"><span id="lc-scan-bar"></span></div>
          <p class="lc-scan__tips" id="lc-scan-tips" hidden>Fill the frame with the ingredient list, hold it flat and steady, and avoid glare. Good light helps most.</p>
          <div class="lc-scan__act"><button type="button" class="lc-again" id="lc-scan-retry">Retake photo</button><button type="button" class="lc-again" id="lc-scan-cancel">Cancel</button></div>
        </div>
      </div>
      <p class="lc-form__try">Or try <button type="button" data-lc-example="typical">a typical drugstore lotion</button>, <button type="button" data-lc-example="n333">N° 333</button> or <button type="button" data-lc-example="calme">Crème Calme</button></p>
      <p class="lc-form__fine">It all runs on your device. Nothing you paste or photograph is sent to us.</p>
      <p class="lc-status" id="lc-status" role="status" aria-live="polite"></p>
    </form>
  </div>
</section>

<section class="lc-results" id="lc-results" hidden aria-label="Results"></section>

<section class="section--tight lc-what">
  <div class="wrap">
    <p class="eyebrow">What it looks for</p>
    <h2>${LC.ORDER.length} ingredient families we leave out of our creams.</h2>
    <ul class="lc-list">
${LC.ORDER.map((k) => `      <li><b>${esc(fams[k].name)}</b><span>${esc(fams[k].examples)}</span></li>`).join("\n")}
    </ul>
    <p class="finetext" style="max-width:70ch;margin-top:26px">${esc(checker.disclaimer)}</p>
  </div>
</section>

<section class="section--tight">
  <div class="wrap" style="max-width:860px">
    <p class="eyebrow">Reading a label</p>
    <h2>Quick answers</h2>
    <div class="acc" style="margin-top:30px">
${checker.faq.map(([q, a]) => "      " + accordion(esc(q), `<p>${esc(a)}</p>`)).join("\n")}
    </div>
  </div>
</section>

<section class="section--tight dark lc-shop">
  <div class="wrap lc-shop__in">
    <div>
      <p class="eyebrow">Our own creams</p>
      <h2>We ran ours through it too.</h2>
      <p class="lede">N° 333 comes back with nothing flagged. Crème Calme flags one ingredient, a little phenoxyethanol carried in by its ceramide complex, and we show it. Try both above.</p>
    </div>
    <div class="lc-shop__cards">
      ${card("packshot", 700, 700, "La Crème Essentielle N° 333", "Hand &amp; body · $50", "/products/creme-essentielle-333")}
      ${card("calme-marble", 700, 868, "La Crème Calme", "Face · $50", "/products/la-creme-calme")}
    </div>
  </div>
</section>
<script type="application/json" id="lc-data">${JSON.stringify(data).replace(/</g, "\\u003c")}</script>
<script src="/lc.js" defer></script>
<script src="/lc-scan.js" defer></script>
`;
  h += tail;
  write("lotion-checker/index.html", h);

  // Names the photo reader may correct a misread word to: the common list plus every name in our formulas.
  const dict = [...new Set([...inciCommon, ...slugs.flatMap((s) => creams[s].order.flatMap((id) => ingredients[id].decl)), ...checker.typical.split(", ")])];
  write("lc-dict.json", JSON.stringify(dict));
  // The reader itself is served from /vendor (no third-party requests). Fail the build if a file is missing.
  ["tesseract.min.js", "worker.min.js", "tesseract-core-lstm.wasm.js", "tesseract-core-simd-lstm.wasm.js",
   "tesseract-core-relaxedsimd-lstm.wasm.js", "eng.traineddata.gz"].forEach((f) => {
    if (!fs.existsSync(path.join(ROOT, "vendor/tesseract/7.0.0", f))) throw new Error("photo reader: missing vendor/tesseract/7.0.0/" + f);
  });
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
lotionCheckerPage();
checklist();
cp.execFileSync(process.execPath, [path.join(__dirname, "sync-shell.js")], { stdio: "inherit" });
