/*
 * Product page copy. Edit wording here, then run:  node scripts/build.js
 * Claims rule: cosmetic claims only. No "all natural" / "non-toxic" absolutes.
 */
const BASE = "https://www.triseve.com";

const products = {
  "creme-essentielle-333": {
    title: "La Crème Essentielle N° 333 — Silicone-Free Hand & Body Cream | Trisève",
    metaDesc: "Silicone-free, fragrance-free hand & body cream, 50 g. Squalane, hyaluronic acid and panthenol in a PEG-free base. Every ingredient explained and sourced. $50.",
    h1: "La Crème Essentielle",
    sub: "N° 333 · Hand & body cream",
    // Answer-first lede: quotable by search and AI assistants.
    lede: "La Crème Essentielle N° 333 is a silicone-free, fragrance-free hand and body cream in a 50 g (1.7 oz) jar. It is built on squalane, hyaluronic acid and panthenol in a PEG-free base, absorbs without a greasy film, and every ingredient is explained and sourced on this page.",
    images: [{ src: "/img/new/jar-box-hero.jpg", alt: "La Crème Essentielle N° 333 hand and body cream: cream-colored 50 g jar beside its gold-foil box", w: 1080, h: 1080 }],
    quick: {
      good: "Dry hands, elbows and body",
      feels: "Silky, cushioned, soft-matte",
      smells: "Fragrance-free. A faint plant-oil scent that fades.",
      notin: "Silicones · PEGs · mineral oil · synthetic fragrance",
    },
    chips: ["Silicone-free", "Fragrance-free", "PEG-free", "Mineral-oil-free", "Small batch · USA"],
    benefits: [
      "Lasting moisture: glycerin, sodium PCA and hyaluronic acid draw water in, while squalane, shea and castor oil help seal it.",
      "Silky glide and a soft-matte finish from plant-derived esters, with no silicones.",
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
      ["Is it silicone-free?", "Yes. The silky glide comes from plant-derived esters and a sugarcane-derived alkane, not dimethicone or other silicones. The tiny amount of soft-focus powder is a silica-based bead, and it is not a silicone."],
      ["Can I use it on my face?", "It is formulated as a hand and body cream. For your face, La Crème Calme is built for it."],
      ["Is it suitable during pregnancy?", "Every ingredient is listed on this page so you and your provider can review the full list together. As with any skincare during pregnancy, check with your provider. We will never make that call for you."],
      ["Is it halal?", "We choose plant- and fermentation-derived ingredients wherever we can, and we publish every source. We are not third-party halal-certified, and we will not use the word “certified” until we are."],
      ["How long does a jar last?", "With daily hand use plus a few body applications a week, a jar typically lasts several weeks. Once opened, use within six months."],
    ],
  },

  "la-creme-calme": {
    title: "La Crème Calme — Silicone-Free Ceramide Face Cream | Trisève",
    metaDesc: "Silicone-free, fragrance-free face cream, 50 g. Ceramides, beta-glucan and centella with squalane and plant oils. Every ingredient explained and sourced. $50.",
    h1: "La Crème Calme",
    sub: "The calm · Face cream",
    lede: "La Crème Calme is a silicone-free, fragrance-free face cream in a 50 g (1.7 oz) jar. It is built on ceramides, beta-glucan and centella, with squalane, rosehip and jojoba oils, for everyday comfort. Every ingredient is explained and sourced on this page.",
    images: [], // TODO: add Calme jar photography to /img/new and list it here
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
      ["What are ceramides?", "Lipids found naturally between skin cells. In a cream they help skin feel comfortable, smooth and resilient. Ours are skin-identical and made by fermentation and lab synthesis, so we do not call them natural."],
      ["Does Crème Calme contain phenoxyethanol?", "Our own preservation system is fermentation-based. The ceramide complex we use is supplied pre-preserved, so a small amount of phenoxyethanol and ethylhexylglycerin comes into the jar with it, and both are listed in the ingredients. If you avoid phenoxyethanol, N° 333 does not contain it."],
      ["Does it contain oat or salicylate-type ingredients?", "It contains oat kernel oil and aspen bark extract, which naturally contains salicylate-type compounds. If you are sensitive to either, patch-test first."],
      ["Is it halal?", "We choose plant- and fermentation-derived ingredients wherever we can, and we publish every source. We are not third-party halal-certified, and we will not use the word “certified” until we are."],
      ["How long does a jar last?", "With daily face and neck use, a jar typically lasts one to two months. Once opened, use within six months."],
    ],
  },
};

module.exports = { products, BASE };
