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
const AVOID_ORDER = ["silicones", "mineraloil", "peg", "parabens", "fragrance", "bht", "glycols", "edta", "dyes"];
/* "Instead of" line for one ingredient. cls = css class of the row; slug = cream page it renders on (or null). */
function insteadOf(i, cls, slug) {
  const a = i.avoid && avoid[i.avoid];
  if (!a) return "";
  // Calme carries phenoxyethanol via its ceramide complex, so the paraben/phenoxyethanol comparison is N° 333 only.
  if (a.scope === "333" && slug === "la-creme-calme") return "";
  return `<p class="${cls}"><b>Instead of</b> <a href="/ingredients#avoid-${i.avoid}">${esc(a.name)}</a>. ${esc(a.short)}</p>`;
}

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
        <div class="ing__tx"><p class="does">${esc(i.plain)}.</p><p class="from"><b>What it is</b> ${esc(i.what)}</p><p class="from"><b>Why we use it</b> ${esc(i.does)}</p><p class="from"><b>Comes from</b> ${esc(i.from)}</p>${insteadOf(i, "from", c.slug)}${i.note ? `<p class="from"><b>Note</b> ${esc(i.note)}</p>` : ""}</div>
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
    <p class="lede" style="margin-bottom:44px">This is the entire formula, in the order it appears on the jar. Where we use a branded blend, it is shown as one line with its full INCI names. Nothing is hidden behind “fragrance”, and every ingredient is explained in plain words.</p>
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
function ingredientsPage() {
  const used = {};
  slugs.forEach((s) => creams[s].order.forEach((id) => (used[id] = used[id] || []).push(s)));
  const ids = Object.keys(used).sort((a, b) => ingredients[a].common.localeCompare(ingredients[b].common));

  const faq = [
    ["What makes Trisève different from other lotions?", "Trisève creams are formulated without silicones, PEG emulsifiers, mineral oil, petrolatum and synthetic fragrance. Every ingredient is published with its job and source, and each one is labeled as plant, ferment, naturally derived, nature-identical or skin-identical."],
    ["Are Trisève creams natural?", "We say “naturally derived” and “plant-based” where that is accurate, Most of each cream is plant oils, ferments and naturally derived ingredients. A few are nature-identical or skin-identical: panthenol (pro-vitamin B5), allantoin and ceramides are made to match molecules found in nature and in your own skin, which keeps them pure and consistent. We do not use “all natural” or “non-toxic”, because those words have no regulated meaning."],
    ["Do Trisève creams contain silicones?", "No. The silky feel comes from hemisqualane (a light oil from sugarcane), isoamyl laurate and coco-caprylate (light oils made from plant fatty acids). The small amount of soft-focus powder, MicroSilica, contains silica, which is a mineral and not a silicone."],
    ["Is dimethicone bad for your skin?", avoid.silicones.concern],
    ["Is mineral oil bad for your skin?", avoid.mineraloil.concern],
    ["Why avoid PEGs in skincare?", avoid.peg.concern],
    ["Why avoid synthetic fragrance in skincare?", avoid.fragrance.concern],
    ["Are parabens bad?", avoid.parabens.concern],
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

<section class="section dark" id="leave-out">
  <div class="wrap">
    <p class="eyebrow">Formulated without</p>
    <h2 style="max-width:20ch">What’s not in the jar, and why.</h2>
    <p class="lede" style="margin-top:16px;max-width:62ch">These ingredients are legal and common. Here is what each one is, why lotions use it, and the honest reason we leave it out. Where regulators have set limits or restrictions, we say so. We don’t use scare words.</p>
    <div class="leave leave--deep rv" style="margin-top:44px">
${AVOID_ORDER.map((k) => { const a = avoid[k]; return `      <article class="leave__item" id="avoid-${k}">
        <h4>${esc(a.name)}${a.scope === "333" ? ' <small class="scope">N° 333</small>' : ""}</h4>
        <p class="leave__eg">On a label: ${esc(a.examples)}</p>
        <p><b>What it is</b> ${esc(a.what)}</p>
        <p><b>Why lotions use it</b> ${esc(a.why)}</p>
        <p><b>Why we leave it out</b> ${esc(a.concern)}</p>
        <p><b>What we use instead</b> ${esc(a.ours)}.</p>
      </article>`; }).join("\n")}
    </div>
    <p class="finetext" style="margin-top:26px;max-width:70ch;color:var(--bone-ink-soft)">One disclosure: Crème Calme’s ceramide complex comes already preserved, so it brings a small amount of phenoxyethanol and ethylhexylglycerin into that cream. Both are listed on its page. N° 333 contains neither.</p>
  </div>
</section>

<section class="section" id="compare">
  <div class="wrap" style="max-width:1140px">
    <p class="eyebrow">How we compare</p>
    <h2 style="max-width:22ch">Trisève vs. a typical conventional lotion.</h2>
    <p class="lede" style="margin:16px 0 36px">Every cream has the same jobs to do. This is what a typical lotion uses for each job, what the catch is, and what we use. Not every lotion uses these, so check any label.</p>
    <div class="cmp-wrap">
      <table class="cmp cmp--4">
        <caption class="skip">Comparison of a typical conventional lotion and Trisève creams, job by job</caption>
        <thead><tr><th scope="col">The job</th><th scope="col">A typical lotion uses</th><th scope="col">The catch</th><th scope="col">Trisève uses</th></tr></thead>
        <tbody>
${AVOID_ORDER.map((k) => { const a = avoid[k]; return `          <tr><th scope="row">${esc(a.job)}</th><td><a href="#avoid-${k}">${esc(a.name)}</a><br><small>${esc(a.examples)}</small></td><td>${esc(a.short)}</td><td>${esc(a.ours)}${a.scope === "333" ? " (N° 333)" : ""}</td></tr>`; }).join("\n")}
        </tbody>
      </table>
    </div>
  </div>
</section>

<section class="section--tight espresso">
  <div class="wrap split">
    <div class="rv"><p class="eyebrow">Nature first, science where it’s better</p><h2>Nature-identical and skin-identical, explained.</h2></div>
    <div class="rv">
      <p class="lede">Most of what is in the jar comes from plants and fermentation. A few of the hardest-working ingredients are made to match nature exactly. Panthenol is pro-vitamin B5. Allantoin is the soothing molecule found in comfrey. Our ceramides are the same fats already in your skin. Making them this way keeps them pure, gentle and identical in every jar, and nothing has to be taken from an animal or stripped from a field to get them. We label them nature-identical or skin-identical so you always know which is which.</p>
    </div>
  </div>
</section>

<section class="section" id="glossary">
  <div class="wrap">
    <p class="eyebrow">Glossary · every ingredient, in plain English</p>
    <h2>Know your ingredients as well as we do.</h2>
    <p class="lede" style="margin-bottom:44px">${ids.length} ingredients across both creams. Each one says what it is, where it comes from, why we use it, and what it replaces.</p>
    <div class="gl">
${ids
  .map((id) => {
    const i = ingredients[id];
    const inCreams = used[id].map((s) => `<a href="/products/${s}#${s}-${id}">${esc(creams[s].number === "The calm" ? "Crème Calme" : creams[s].number)}</a>`).join(" · ");
    return `      <article class="gl__item" id="ing-${id}">
        <p class="gl__meta"><span class="badge">${esc(i.origin)}</span> <span>${esc(i.role)}</span></p>
        <h3>${esc(i.common)}</h3>
        <p class="gl__inci">${esc(i.inci)}</p>
        <p class="gl__plain">${esc(i.plain)}</p>
        <p class="gl__from"><b>What it is</b> ${esc(i.what)}</p>
        <p class="gl__from"><b>Comes from</b> ${esc(i.from)}</p>
        <p class="gl__from"><b>Why we use it</b> ${esc(i.does)}</p>
        ${insteadOf(i, "gl__from", null)}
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
