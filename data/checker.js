/*
 * TRISÈVE — lotion checker copy (/lotion-checker).
 * The nine families on the /ingredients swap list take their text from data/avoid.js.
 * The families below are flagged by the checker only. Same accuracy rule as avoid.js:
 * these are legal ingredients; say the real reason, never "toxic".
 *
 *   name, examples, what, concern, short, ours : same meaning as in avoid.js
 */
module.exports = {
  families: {
    allergens: {
      name: "Fragrance allergens",
      examples: "Linalool, limonene, citronellol, geraniol, hexyl cinnamal",
      what: "Single scent chemicals. They usually come from added fragrance or essential oils, and some plant extracts carry them too.",
      concern: "EU rules require brands to name these on the label because they are common causes of skin allergy. Seeing them means the product contains scent chemicals, even when they come from plants. We add no fragrance and no essential oils.",
      short: "Scent chemicals that EU rules make brands name, because they commonly cause skin allergy.",
      ours: "Nothing. The creams are fragrance-free, with no essential oils",
    },
    formaldehyde: {
      name: "Formaldehyde releasers",
      examples: "DMDM hydantoin, imidazolidinyl urea, diazolidinyl urea, quaternium-15",
      what: "Preservatives that work by slowly releasing small amounts of formaldehyde into the product.",
      concern: "Formaldehyde is a well-known skin allergen, and people who react to it are usually told to avoid these preservatives too. In the EU, products that release more than a trace must carry the warning “releases formaldehyde”. We preserve with ferments instead.",
      short: "They keep a lotion fresh by slowly releasing formaldehyde, a well-known skin allergen.",
      ours: "Lactobacillus ferments, aspen bark extract and gluconolactone",
    },
    isothiazolinones: {
      name: "Isothiazolinones",
      examples: "Methylisothiazolinone, methylchloroisothiazolinone",
      what: "Strong synthetic preservatives, often shortened to MI and MCI.",
      concern: "Methylisothiazolinone caused a wave of skin allergies in the 2010s. The American Contact Dermatitis Society named it Allergen of the Year in 2013, and the EU has since banned it in leave-on products such as lotions and creams.",
      short: "Strong preservatives behind a wave of skin allergies. The EU bans MI in leave-on products like lotions.",
      ours: "Lactobacillus ferments, aspen bark extract and gluconolactone",
    },
  },

  /* Shown when a family is found and one of its matches contains `when`. */
  notes: {
    parabens: {
      when: "phenoxyethanol",
      text: "Our Crème Calme contains a small amount of phenoxyethanol. It comes in with the ceramide complex, which is supplied already preserved, and it is listed on the label. N° 333 contains none.",
    },
  },

  /* A made-up label in the style of a typical drugstore body lotion. Not any real product. */
  typical: "Water, Glycerin, Mineral Oil, Petrolatum, Cetearyl Alcohol, Dimethicone, Glyceryl Stearate, PEG-100 Stearate, Isopropyl Palmitate, Cyclopentasiloxane, Stearic Acid, Carbomer, Triethanolamine, Fragrance, Disodium EDTA, Methylparaben, Propylparaben, DMDM Hydantoin, Linalool, Limonene",

  disclaimer: "A label reader, not a safety rating. Everything it flags is legal in cosmetics at permitted levels. It shows the ingredients we choose to leave out of our own creams, and why. If you have a skin condition or a known allergy, ask a dermatologist.",

  faq: [
    ["How can I tell if a lotion has silicones?", "Look for names ending in “-methicone” or “-siloxane”, such as dimethicone, amodimethicone or cyclopentasiloxane. Silica is a mineral, not a silicone."],
    ["How do I spot PEGs on a label?", "Look for “PEG-” followed by a number, “polysorbate”, or names with “-eth-” and a number, such as ceteareth-20 or laureth-4. These are made with ethylene oxide."],
    ["What does “fragrance” or “parfum” mean on a label?", "It is one word that can stand for a whole blend of scent chemicals, because U.S. labels may list the blend simply as “fragrance”. Names like linalool, limonene and citronellol are individual scent chemicals that EU rules require brands to list."],
    ["Does a flagged ingredient mean a product is unsafe?", "No. Everything the checker flags is legal in cosmetics at permitted levels. It shows the ingredients we choose to leave out of our creams, and why. If you have a skin condition or allergy, ask a dermatologist."],
    ["Can I scan a label with my phone?", "Yes. Tap “Scan the label” and take a photo of the ingredient list. Your phone reads the text itself, so the photo is never uploaded. Small, shiny or curved print can be misread, so compare the list with the label before you rely on the result."],
  ],
};
