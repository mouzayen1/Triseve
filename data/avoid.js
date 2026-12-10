/*
 * TRISÈVE — the ingredients we leave out, and the honest reason for each.
 * Used by: /ingredients ("what's not in the jar", comparison table, FAQ) and every "Instead of" line.
 *
 * Accuracy rule: say what the evidence says, no more. Most of these are legal and regulators allow them
 * at set limits. We never call them "toxic". State the real reason: what it is made from, what it does
 * and does not do for skin, and any restriction a regulator has actually put on it.
 *
 *   swap     : 2-5 words, what we use (shown in the swap row)
 *   name     : heading
 *   examples : how it reads on a label
 *   what     : what it is, in plain words
 *   why      : why lotions use it
 *   concern  : why we leave it out
 *   short    : one sentence, used beside "Instead of" on each ingredient
 *   ours     : what we use for the same job
 *   scope    : "both" | "333" (claim applies to N° 333 only)
 */
module.exports = {
  silicones: {
    swap: "Sugarcane and plant oils",
    name: "Silicones", examples: "Dimethicone, cyclomethicone, cyclopentasiloxane", job: "Silky glide", scope: "both",
    what: "Synthetic polymers made from silicon and oxygen. They are made in a factory and do not come from plants.",
    why: "They are cheap and make any lotion feel instantly silky.",
    concern: "The silky feel is a coating. Silicones sit on top of skin and add nothing to it, so the softness washes off with them. They also do not break down in nature. The EU is restricting three common ones (D4, D5 and D6) in cosmetics because they build up in the environment, and it classifies D4 as suspected of harming fertility. Dimethicone itself is considered safe on skin. We leave silicones out because we want softness that comes from oils your skin can actually use.",
    short: "They feel silky by coating skin, add nothing to it, and do not break down in nature.",
    ours: "Hemisqualane (a light oil from sugarcane), isoamyl laurate and coco-caprylate (light oils made from plant fatty acids)",
  },
  peg: {
    swap: "A plant-and-sugar emulsifier",
    name: "PEG emulsifiers", examples: "PEG-100 stearate, Ceteareth-20, anything with “PEG” or “-eth”", job: "Holding oil and water together", scope: "both",
    what: "Emulsifiers made by reacting ingredients with ethylene oxide, a petroleum-based gas.",
    why: "They are a cheap, easy way to blend oil and water into a cream.",
    concern: "That manufacturing step can leave behind traces of 1,4-dioxane, which the U.S. EPA calls a likely human carcinogen. It never appears on a label because it is a by-product, not an ingredient. Careful makers remove most of it, and New York State now limits it by law. We would rather use an emulsifier that never involves it.",
    short: "They are made with ethylene oxide, a process that can leave traces of 1,4-dioxane, a likely carcinogen.",
    ours: "Montanov 202, an emulsifier made from plant fatty alcohols and sugar",
  },
  mineraloil: {
    swap: "Olive squalane, shea and plant oils",
    name: "Mineral oil & petrolatum", examples: "Mineral oil, paraffinum liquidum, petrolatum, petroleum jelly", job: "Sealing in moisture", scope: "both",
    what: "Oils and jellies refined from crude oil.",
    why: "They are very cheap and very good at sealing water in.",
    concern: "They only form a film. Mineral oil has no fatty acids or vitamins, so it seals skin without feeding it, and many people find it heavy and greasy. It comes from petroleum, which is not renewable. Cosmetic grades are highly refined and considered safe, but quality depends on that refining: the EU allows petrolatum only when its full refining history is known, because poorly refined grades can carry impurities. Plant oils seal moisture in and bring fatty acids your skin uses.",
    short: "They come from crude oil and only sit on top of skin, sealing it without feeding it.",
    ours: "Olive squalane, shea butter, castor oil, sunflower oil and jojoba oil",
  },
  parabens: {
    swap: "Ferments and aspen bark",
    name: "Parabens & phenoxyethanol", examples: "Methylparaben, propylparaben, butylparaben, phenoxyethanol", job: "Preservation", scope: "333",
    what: "Synthetic preservatives. They stop bacteria and mold growing in a cream.",
    why: "They are cheap and effective, and a little goes a long way.",
    concern: "In lab studies some parabens act like a weak form of estrogen. The EU banned five parabens in 2014 and capped propylparaben and butylparaben at low levels. Phenoxyethanol is capped at 1% in the EU and can irritate sensitive skin. Regulators consider the permitted ones safe at those limits. We chose a fermentation-based preservation system for N° 333 so the question never comes up.",
    short: "Synthetic preservatives. Some parabens show weak hormone-like activity in lab studies, and the EU has banned or capped several.",
    ours: "Lactobacillus ferments, aspen bark extract and gluconolactone",
  },
  fragrance: {
    swap: "Nothing. Fragrance-free",
    name: "Synthetic fragrance", examples: "Fragrance, parfum, aroma", job: "Scent", scope: "both",
    what: "A scent blend. One word on the label can stand for dozens of separate chemicals.",
    why: "It makes a product smell nice and hides the natural smell of the raw ingredients.",
    concern: "Fragrance is one of the most common causes of skin allergy from cosmetics. And because U.S. labels may list the whole blend as the single word “fragrance”, you cannot see what is in it. We use none, and no masking scent either, so every single thing in the jar is named.",
    short: "It is a leading cause of skin allergy from cosmetics, and one word can hide dozens of unnamed chemicals.",
    ours: "Nothing. The creams are fragrance-free, not masked",
  },
  dyes: {
    swap: "Nothing. No color added",
    name: "Synthetic dyes", examples: "FD&C or D&C colors, CI numbers", job: "Color", scope: "both",
    what: "Colorants, most of them made from petroleum.",
    why: "They make a cream look whiter, richer or more appealing.",
    concern: "They do nothing for your skin. They are there only for looks, and they are one more thing sensitive skin can react to. Our cream is the color the ingredients make it.",
    short: "They are only for looks and do nothing for skin.",
    ours: "Nothing. The cream is the color its ingredients make it",
  },
  bht: {
    swap: "Vitamin E",
    name: "BHT & BHA", examples: "Butylated hydroxytoluene, butylated hydroxyanisole", job: "Keeping oils fresh", scope: "both",
    what: "Synthetic antioxidants made from petroleum. They stop oils from going rancid.",
    why: "They are cheap and very stable.",
    concern: "The U.S. National Toxicology Program lists BHA as “reasonably anticipated to be a human carcinogen”, based on animal feeding studies, and the EU limits how much BHT a cosmetic may contain. Vitamin E does the same job.",
    short: "Synthetic antioxidants. U.S. health authorities list BHA as a possible carcinogen, and the EU caps BHT.",
    ours: "Vitamin E (tocopherol)",
  },
  edta: {
    swap: "Sodium phytate, from rice bran",
    name: "EDTA", examples: "Disodium EDTA, tetrasodium EDTA", job: "Keeping the formula stable", scope: "both",
    what: "A synthetic ingredient that locks up metal traces so a formula does not spoil.",
    why: "It is cheap and it works in almost any formula.",
    concern: "It is safe on skin, but it does not break down easily once it is rinsed away, so it lingers in rivers and lakes. Sodium phytate, from rice and corn bran, does the same job and biodegrades.",
    short: "It works, but it does not break down easily and lingers in waterways.",
    ours: "Sodium phytate, from rice and corn bran",
  },
  glycols: {
    swap: "Vegetable glycerin",
    name: "Propylene glycol & butylene glycol", examples: "Propylene glycol, butylene glycol", job: "Drawing in water", scope: "both",
    what: "Moisture-attracting liquids, usually made from petroleum.",
    why: "They are cheap humectants and help ingredients dissolve.",
    concern: "Propylene glycol is a known skin irritant and allergen for some people. The American Contact Dermatitis Society named it Allergen of the Year in 2018. Most people tolerate it well, but we prefer gentler options.",
    short: "Usually made from petroleum, and propylene glycol is a known irritant and allergen for some people.",
    ours: "Vegetable glycerin and propanediol",
  },
};
