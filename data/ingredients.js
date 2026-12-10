/*
 * TRISÈVE — single source of truth for every ingredient and both formulas.
 * Pages (product dossiers, /ingredients glossary, JSON-LD, declarations) are generated from this file:
 *     node scripts/build.js
 *
 * Public fields : inci, origin (here); common, plain, what, from, does, replaces, note live in data/plain.js
 * Internal field: verify[]  → NOT rendered; printed by the build as a pre-launch checklist.
 *
 * origin labels (shown publicly, on purpose — we say what is plant, ferment, naturally derived, or made to match nature):
 *   "Plant" · "Ferment" · "Naturally derived" · "Nature-identical" (exact copy of a molecule found in nature)
 *   "Skin-identical" (exact copy of a molecule found in skin) · "Precision-made" (synthetic, no natural twin).
 *   Never use these three badges to imply an ingredient is natural or plant-derived.
 *
 * Wording rules: cosmetic claims only (moisturizes, softens, conditions). Never "all natural" or "non-toxic".
 */

const ingredients = {
  aqua: {
    inci: "Aqua", common: "distilled water", origin: "Naturally derived", role: "Base",
    decl: ["Aqua"],
  },
  c1315: {
    inci: "C13-15 Alkane", common: "hemisqualane", origin: "Plant", role: "Slip",
    verify: ["Supplier: MakingCosmetics Squalane Light (Amazon B0H2K8HWS2): sugarcane, spec + SDS on file. Keep any Beautifully Bamboo bottle (no lot/CoA) out of selling batches."],
    decl: ["C13-15 Alkane"],
  },
  montanov: {
    inci: "Arachidyl Alcohol, Behenyl Alcohol, Arachidyl Glucoside", common: "Montanov 202 emulsifier", origin: "Naturally derived", role: "Emulsify",
    verify: ["Palm status of the fatty alcohols is unconfirmed (sources conflict) — get the Seppic spec/RSPO statement before making any palm-free claim.",
             "Component ratios are unpublished; declaration order of the three components is approximate."],
    decl: ["Arachidyl Alcohol", "Behenyl Alcohol", "Arachidyl Glucoside"],
  },
  isoamyl: {
    inci: "Isoamyl Laurate", common: "plant-derived dry ester", origin: "Plant", role: "Slip",
    verify: ["Sourcing of the lauric acid (coconut vs palm kernel) is unconfirmed — ask supplier; matters for any palm-free claim."],
    decl: ["Isoamyl Laurate"],
  },
  leucidal: {
    inci: "Lactobacillus Ferment", common: "Leucidal SF Max", origin: "Ferment", role: "Preserve",
    verify: ["Supplier page notes lysozyme is used to lyse the cells. Lysozyme is commonly egg-derived — confirm origin in writing with Active Micro Technologies BEFORE using any 'no animal-derived' or vegan language.",
             "One search result listed hexylene glycol / caprylyl glycol as solvent on a sibling grade — get written INCI confirmation for Leucidal SF Max; any glycols must appear on the label."],
    decl: ["Lactobacillus Ferment"],
  },
  amticide: {
    inci: "Lactobacillus, Cocos Nucifera (Coconut) Fruit Extract", common: "AMTicide Coconut", origin: "Ferment", role: "Preserve",
    verify: ["INCI is listed as 'Proposed' by the supplier; confirm final INCI and order of the two names. Ask for written confirmation of no added preservatives/glycols."],
    decl: ["Lactobacillus", "Cocos Nucifera (Coconut) Fruit Extract"],
  },
  aspen: {
    inci: "Populus Tremuloides Bark Extract", common: "aspen bark extract", origin: "Plant", role: "Protect",
    verify: ["ECOCERT/COSMOS status unconfirmed (supplier dossier unreadable) — do not claim certification."],
    decl: ["Populus Tremuloides Bark Extract"],
  },
  gdl: {
    inci: "Gluconolactone", common: "glucono delta-lactone", origin: "Naturally derived", role: "Balance",
    decl: ["Gluconolactone"],
  },
  citric: {
    inci: "Citric Acid", common: "citric acid", origin: "Ferment", role: "Balance",
    verify: ["Confirm supplier's citric acid is fermentation-derived."],
    decl: ["Citric Acid"],
  },
  phytate: {
    inci: "Sodium Phytate", common: "sodium phytate", origin: "Naturally derived", role: "Protect",
    decl: ["Sodium Phytate"],
  },
  squalane: {
    inci: "Squalane", common: "olive squalane", origin: "Plant", role: "Seal",
    verify: ["OPO Squalane (Amazon B08WHPT6SQ), label Squalane / Olea Europaea. Confirm the bottle in use is OPO (olive). Consumer repack with no lot CoA: swap for a documented grade before the challenge-test batch."],
    decl: ["Squalane"],
  },
  panthenol: {
    inci: "Panthenol", common: "pro-vitamin B5", origin: "Nature-identical", role: "Comfort",
    decl: ["Panthenol"],
  },
  propanediol: {
    inci: "Propanediol", common: "propanediol 1,3", origin: "Precision-made", role: "Hydrate",
    verify: ["Talsen Chemicals (Amazon), origin not stated. Badge set to Precision-made with no corn/fermentation claim until Talsen or the label confirms; then restore Naturally derived + fermented corn sugar copy."],
    decl: ["Propanediol"],
  },
  glycerin: {
    inci: "Glycerin", common: "vegetable glycerin", origin: "Plant", role: "Hydrate",
    verify: ["Feedstock (palm / coconut / soy / rapeseed) unconfirmed — get supplier statement before any palm-sourcing claim."],
    decl: ["Glycerin"],
  },
  cococaprylate: {
    inci: "Coco-Caprylate/Caprate", common: "plant-derived light ester", origin: "Plant", role: "Slip",
    verify: ["Sourcing (coconut vs palm kernel) unconfirmed — ask supplier."],
    decl: ["Coco-Caprylate/Caprate"],
  },
  sunflower: {
    inci: "Helianthus Annuus (Sunflower) Seed Oil", common: "high-linoleic sunflower oil", origin: "Plant", role: "Nourish",
    decl: ["Helianthus Annuus (Sunflower) Seed Oil"],
  },
  castor: {
    inci: "Ricinus Communis (Castor) Seed Oil", common: "castor oil", origin: "Plant", role: "Cushion",
    decl: ["Ricinus Communis (Castor) Seed Oil"],
  },
  jojoba: {
    inci: "Simmondsia Chinensis (Jojoba) Seed Oil", common: "jojoba oil", origin: "Plant", role: "Nourish",
    decl: ["Simmondsia Chinensis (Jojoba) Seed Oil"],
  },
  oat: {
    inci: "Avena Sativa (Oat) Kernel Oil", common: "oat kernel oil", origin: "Plant", role: "Comfort",
    decl: ["Avena Sativa (Oat) Kernel Oil"],
  },
  shea: {
    inci: "Butyrospermum Parkii (Shea) Butter", common: "shea butter", origin: "Plant", role: "Nourish",
    decl: ["Butyrospermum Parkii (Shea) Butter"],
  },
  tocopherol: {
    inci: "Tocopherol", common: "vitamin E", origin: "Plant", role: "Protect",
    verify: ["Dr. Adorable T-50 (Amazon): 50% tocopherols in a carrier oil. READ THE BOTTLE: if soybean, add Glycine Soja (Soybean) Oil to decl (tail) and make no soy-free statement; if sunflower, add Helianthus Annuus (Sunflower) Seed Oil."],
    decl: ["Tocopherol"],
  },
  sodiumpca: {
    inci: "Sodium PCA", common: "sodium PCA", origin: "Naturally derived", role: "Hydrate",
    verify: ["Dermaskin Labs (Amazon), composition unpublished. Read the label for preservative and concentration; any preservative must be declared."],
    decl: ["Sodium PCA"],
  },
  sclerotium: {
    inci: "Sclerotium Gum", common: "sclerotium gum", origin: "Ferment", role: "Body",
    verify: ["COSMOS status is grade-specific; check supplier grade (and that it is not an irradiated grade) before any certification claim."],
    decl: ["Sclerotium Gum"],
  },
  microsilica: {
    inci: "HDI/Trimethylol Hexyllactone Crosspolymer, Silica", common: "MicroSilica spheres", origin: "Precision-made", role: "Soft-focus",
    verify: ["Lotioncrafter MicroSilica Spheres: INCI HDI/Trimethylol Hexyllactone Crosspolymer (and) Silica per spec sheet. Open decision: keep, or switch to plain spherical Silica."],
    decl: ["HDI/Trimethylol Hexyllactone Crosspolymer", "Silica"],
  },
  hyaluronate: {
    inci: "Sodium Hyaluronate", common: "low-molecular-weight hyaluronic acid", origin: "Ferment", role: "Hydrate",
    verify: ["Confirm exact INCI on supplier CoA (Sodium Hyaluronate vs Hydrolyzed Hyaluronic Acid) and fermentation origin."],
    decl: ["Sodium Hyaluronate"],
  },
  // —— Crème Calme only ——
  rosehip: {
    inci: "Rosa Canina Seed Oil", common: "rosehip seed oil", origin: "Plant", role: "Nourish",
    verify: ["Bulk Naturals Virgin rosehip, seed-pressed Rosa canina (Chile). INCI set to Rosa Canina Seed Oil; confirm against the lot CoA and use exactly what it says."],
    decl: ["Rosa Canina Seed Oil"],
  },
  allantoin: {
    inci: "Allantoin", common: "allantoin", origin: "Nature-identical", role: "Comfort",
    verify: ["Confirm origin with supplier; 'plant-derived' only if stated in writing."],
    decl: ["Allantoin"],
  },
  betaglucan: {
    inci: "Beta Glucan, 1,2-Hexanediol, Pentylene Glycol", common: "liquid beta-glucan", origin: "Ferment", role: "Soothe",
    verify: ["Supplier lists 1,2-Hexanediol and Pentylene Glycol (not in headline INCI) — confirm against batch SDS/CoA; must be declared. Glycerin carrier adds to total glycerin."],
    decl: ["Beta Glucan", "1,2-Hexanediol", "Pentylene Glycol"],
  },
  ceramides: {
    inci: "Ceramide NP, Ceramide AP, Ceramide EOP, Phytosphingosine, Cholesterol, Sodium Lauroyl Lactylate, Phenoxyethanol, Ethylhexylglycerin, Carbomer, Xanthan Gum", common: "ceramide complex", origin: "Skin-identical", role: "Repair",
    verify: ["Lotioncrafter Ceramide Complex page + spec: preservative Phenoxyethanol and Ethylhexylglycerin; RSPO Mass Balance palm derivative. Confirm lot INCI matches.",
             "Calme must NEVER carry 'phenoxyethanol-free' or 'paraben-free' claims."],
    decl: ["Sodium Lauroyl Lactylate", "Ceramide NP", "Phenoxyethanol", "Ceramide AP", "Phytosphingosine", "Cholesterol", "Ethylhexylglycerin", "Carbomer", "Xanthan Gum", "Ceramide EOP"],
  },
  centella: {
    inci: "Centella Asiatica Extract", common: "centella asiatica (“cica”)", origin: "Plant", role: "Soothe",
    verify: ["MAYKER powder (Amazon B0F3HGSR9T). Check the bag for a carrier (e.g. maltodextrin); declare it if present."],
    decl: ["Centella Asiatica Extract"],
  },
};

/* Label order = descending by weight (>1%), any order at/below 1%. Water in raw materials folded into Aqua.
   Blends are listed as their components. Montanov / beta-glucan / ceramide component ranks are approximate. */
const creams = {
  "creme-essentielle-333": {
    slug: "creme-essentielle-333",
    name: "La Crème Essentielle", number: "N° 333", kind: "Hand & body cream",
    short: "Hand & Body Cream", sizeG: 50, sizeOz: "1.7", price: 50,
    heroes: ["squalane", "hyaluronate", "panthenol"],
    order: ["aqua", "c1315", "montanov", "isoamyl", "leucidal", "squalane", "panthenol",
            "propanediol", "glycerin", "cococaprylate", "sunflower", "amticide", "castor",
            "jojoba", "oat", "aspen", "shea", "gdl", "sodiumpca", "sclerotium",
            "tocopherol", "microsilica", "hyaluronate", "phytate", "citric"],
    castorPct: 2,
  },
  "la-creme-calme": {
    slug: "la-creme-calme",
    name: "La Crème Calme", number: "The calm", kind: "Face cream",
    short: "Face Cream", sizeG: 50, sizeOz: "1.7", price: 50,
    heroes: ["ceramides", "betaglucan", "centella"],
    order: ["aqua", "squalane", "montanov", "leucidal", "c1315", "glycerin", "isoamyl",
            "amticide", "propanediol", "cococaprylate", "panthenol", "rosehip", "castor",
            "jojoba", "sunflower", "aspen", "oat", "gdl", "sodiumpca", "sclerotium",
            "betaglucan", "ceramides", "centella", "tocopherol", "microsilica",
            "hyaluronate", "allantoin", "phytate", "citric"],
    castorPct: 2,
  },
};

// Public copy (common name, plain line, what/from/does/replaces/note) lives in data/plain.js.
const plain = require("./plain.js");
for (const id of Object.keys(ingredients)) {
  if (!plain[id]) throw new Error("data/plain.js is missing copy for: " + id);
  Object.assign(ingredients[id], plain[id]);
}
// esters are made from plant fatty acids in a lab: honest badge is "Naturally derived"
ingredients.isoamyl.origin = "Naturally derived";
ingredients.cococaprylate.origin = "Naturally derived";

module.exports = { ingredients, creams };
