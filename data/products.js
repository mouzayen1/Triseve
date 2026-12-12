/*
 * Product page copy. Edit wording here, then run:  node scripts/build.js
 * Claims rule: cosmetic claims only. No "all natural" / "non-toxic" absolutes.
 */
const BASE = "https://www.triseve.com";

/* Gallery media. Photos are WebP at 700 and 1200 px wide (img/new), videos are short muted loops (media/).
   Every jar label in these was checked; images with misprinted labels are not used. */
const pic = (name, alt, w, h, pos) => ({
  type: "image", src: `/img/new/${name}-1200.webp`, srcset: `/img/new/${name}-700.webp 700w, /img/new/${name}-1200.webp 1200w`,
  thumb: `/img/new/${name}-700.webp`, w, h, alt, pos,
});
const vid = (name, alt) => ({ type: "video", src: `/media/${name}.mp4`, poster: `/media/${name}-poster.jpg`, thumb: `/media/${name}-poster.jpg`, alt });

const products = {
  "creme-essentielle-333": {
    title: "La Crème Essentielle N° 333 — Silicone-Free Hand & Body Cream | Trisève",
    metaDesc: "Silicone-free, fragrance-free hand & body cream, 50 g. Squalane, hyaluronic acid and panthenol in a PEG-free base. Every ingredient explained and sourced. $50.",
    h1: "La Crème Essentielle",
    sub: "N° 333 · Hand & body cream",
    // Answer-first lede: quotable by search and AI assistants.
    lede: "La Crème Essentielle N° 333 is a silicone-free, fragrance-free hand and body cream in a 50 g (1.7 oz) jar. It is built on squalane, hyaluronic acid and panthenol in a PEG-free base, absorbs without a greasy film, and every ingredient is explained and sourced on this page.",
    media: [
      pic("packshot", "La Crème Essentielle N° 333 hand and body cream: cream-colored 50 g jar beside its gold-foil box", 1200, 1200),
      { type: "image", src: "/img/new/hero-desert-1400.webp", srcset: "/img/new/hero-desert-1400.webp 1400w, /img/new/hero-desert-2400.webp 2400w",
        thumb: "/img/new/hero-desert-m.webp", w: 1400, h: 940, pos: "68% 50%", alt: "N° 333 jar on a sunlit stone ledge beside an olive sprig, desert dunes behind" },
      pic("zellige", "N° 333 on blue and white tiles with oats, sunflower petals, shea butter, oil and an olive branch: ingredients that are in the cream", 1200, 1490),
      pic("swipe", "A swipe of N° 333 cream on pale stone beside the jar and an olive branch", 1200, 1200),
      pic("held", "A hand holding the N° 333 jar up to the sun against a white wall", 1200, 1490),
      vid("n333-loop", "N° 333 jar on stone as soft shadows move across it"),
      vid("n333-texture", "Fingertips pressing into a dollop of N° 333 cream on travertine"),
    ],
    quick: {
      good: "Dry hands, elbows and body",
      feels: "Silky, cushioned, soft-matte",
      smells: "Fragrance-free. A faint plant-oil scent that fades.",
      notin: "Silicones · PEGs · mineral oil · synthetic fragrance",
    },
    chips: ["Silicone-free", "Fragrance-free", "PEG-free", "Mineral-oil-free", "Small batch · USA"],
    benefits: [
      "Lasting moisture: glycerin, sodium PCA and hyaluronic acid draw water in, while squalane, shea and castor oil help seal it.",
      "Silky glide and a soft-matte finish from hemisqualane (a light oil from sugarcane), isoamyl laurate and coco-caprylate (light oils made from plant fatty acids), instead of silicones.",
      "Absorbs fast, so it is safe for phones, keys and handshakes right after you apply it.",
      "Fragrance-free: no perfume, and no masking fragrance hiding under “unscented”.",
    ],
    how: [
      ["Warm", "A pea-sized amount for hands, more for body. Warm it for a second between your palms."],
      ["Press", "Press into skin rather than rubbing. The humectants work best on slightly damp skin, right after washing."],
      ["Go", "It absorbs in about a minute. No waiting, no greasy handshake, no film on your phone screen."],
    ],
    faq: [
      ["What does it actually feel like?", "Silky and cushioned going on, absorbed in about a minute. The finish is soft-matte: conditioned skin, not coated skin."],
      ["Is it really fragrance-free, or just “unscented”?", "Truly fragrance-free. There is no perfume and no masking fragrance. You may notice the faint, natural scent of the plant oils themselves, which fades on skin."],
      ["Is it silicone-free?", "Yes. The silky glide comes from hemisqualane (a light oil from sugarcane), isoamyl laurate and coco-caprylate (light oils made from plant fatty acids), not dimethicone or other silicones. The tiny amount of soft-focus powder, MicroSilica, contains silica, which is a mineral and not a silicone."],
      ["Can I use it on my face?", "It is formulated as a hand and body cream. For your face, La Crème Calme is built for it."],
      ["Is it suitable during pregnancy?", "Every ingredient is listed on this page so you and your provider can review the full list together. As with any skincare during pregnancy, check with your provider. We will never make that call for you."],
      ["How long does a jar last?", "With daily hand use plus a few body applications a week, a jar typically lasts several weeks."],
    ],
  },

  "la-creme-calme": {
    title: "La Crème Calme — Silicone-Free Ceramide Face Cream | Trisève",
    metaDesc: "Silicone-free, fragrance-free face cream, 50 g. Ceramides, beta-glucan and centella with squalane and plant oils. Every ingredient explained and sourced. $50.",
    h1: "La Crème Calme",
    sub: "The calm · Face cream",
    lede: "La Crème Calme is a silicone-free, fragrance-free face cream in a 50 g (1.7 oz) jar. It is built on ceramides, beta-glucan and centella, with squalane, rosehip and jojoba oils, for everyday comfort. Every ingredient is explained and sourced on this page.",
    media: [
      pic("calme-marble", "La Crème Calme open on dark green marble with centella leaves, rosehips, olive leaves, jojoba seeds, oats and coconut: ingredients that are in the cream", 1200, 1490),
      pic("hammam", "La Crème Calme jar on black marble beside a brass bowl, with steam rising", 1200, 1490),
      pic("calme-press", "Fingertips pressing into La Crème Calme beside the open jar, a centella leaf and rosehips", 1200, 1490),
      { type: "image", src: "/img/new/duo-1000.webp", srcset: "/img/new/duo-1000.webp 1000w, /img/new/duo-2000.webp 2000w",
        thumb: "/img/new/duo-1000.webp", w: 1000, h: 558, pos: "50% 50%", alt: "La Crème Calme and La Crème Essentielle N° 333 side by side on travertine" },
      vid("hammam", "La Crème Calme on black marble as steam drifts past"),
      vid("calme-texture", "Fingertips pressing into La Crème Calme cream on green stone"),
    ],
    quick: {
      good: "Everyday face moisturizer for skin that feels dry or reactive",
      feels: "Light, silky cream that sets soft-matte",
      smells: "Fragrance-free",
      notin: "Silicones · PEGs · mineral oil · synthetic fragrance",
    },
    chips: ["Silicone-free", "Fragrance-free", "PEG-free", "Mineral-oil-free", "Small batch · USA"],
    benefits: [
      "Ceramides, the lipids that sit between skin cells, help skin feel comfortable, smooth and resilient.",
      "Beta-glucan and centella leave stressed-looking skin feeling calm and settled.",
      "Squalane, rosehip and jojoba oils soften without a heavy or greasy finish.",
      "Fragrance-free, with no silicones and no PEG emulsifiers.",
    ],
    how: [
      ["Cleanse", "Start with a clean face. Leave it slightly damp."],
      ["Smooth", "Warm a small amount between fingertips and smooth over face and neck, morning and night."],
      ["Protect", "In the morning, follow with sunscreen."],
    ],
    faq: [
      ["Who is it for?", "Anyone who wants a gentle, fragrance-free daily face cream. It was formulated for skin that feels dry, tight or easily irritated."],
      ["Is it safe for sensitive skin or during pregnancy?", "Every ingredient is listed on this page, so you or your provider can review the full list. Patch-test if you have known sensitivities, and ask your provider about pregnancy. We will not make that call for you."],
      ["Is it silicone-free?", "Yes. The silky feel comes from plant-derived esters and a sugarcane-derived alkane, not silicones. The small amount of soft-focus powder is a silica-based bead and is not a silicone."],
      ["What are ceramides?", "Lipids found naturally between skin cells. In a cream they help skin feel comfortable, smooth and resilient. Ours are skin-identical: made to match the ceramides already in your skin, so skin recognizes them."],
      ["Does Crème Calme contain phenoxyethanol?", "Our own preservation system is fermentation-based. The ceramide complex we use is supplied pre-preserved, so a small amount of phenoxyethanol and ethylhexylglycerin comes into the jar with it, and both are listed in the ingredients. If you avoid phenoxyethanol, N° 333 does not contain it."],
      ["Does it contain oat or salicylate-type ingredients?", "It contains oat kernel oil and aspen bark extract, which naturally contains salicylate-type compounds. If you are sensitive to either, patch-test first."],
      ["How long does a jar last?", "With daily face and neck use, a jar typically lasts one to two months."],
    ],
  },
};

module.exports = { products, BASE };
