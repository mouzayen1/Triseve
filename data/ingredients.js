/*
 * TRISÈVE — single source of truth for every ingredient and both formulas.
 * Pages (product dossiers, /ingredients glossary, JSON-LD, declarations) are generated from this file:
 *     node scripts/build.js
 *
 * Public fields : inci, common, origin, from, does, replaces, note
 * Internal field: verify[]  → NOT rendered; printed by the build as a pre-launch checklist.
 *
 * origin labels (shown publicly, on purpose — we say what is plant, ferment, naturally derived, or lab-made):
 *   "Plant" · "Ferment" · "Naturally derived" · "Lab-made"
 *
 * Wording rules: cosmetic claims only (moisturizes, softens, conditions). Never "all natural" or "non-toxic".
 */

const ingredients = {
  aqua: {
    inci: "Aqua", common: "distilled water", origin: "Naturally derived", role: "Base",
    from: "Purified, distilled water.",
    does: "The base of the cream. Distilled so no chlorine, minerals or contaminants ride along into the formula.",
    replaces: "Tap-purified or deionized water with undisclosed additives",
    decl: ["Aqua"],
  },
  c1315: {
    inci: "C13-15 Alkane", common: "hemisqualane", origin: "Plant", role: "Slip",
    from: "Sugarcane: fermented plant sugar converted into a light, fully saturated hydrocarbon.",
    does: "A feather-light emollient that gives the cream its glide and a clean, dry-down finish. It is why the cream disappears into skin instead of sitting on it.",
    replaces: "Dimethicone and cyclomethicone (silicones)",
    note: "The name sounds industrial. It is a sugarcane-derived alkane, not mineral oil or a silicone.",
    verify: ["Confirm supplier grade is sugarcane-derived hemisqualane (e.g. Neossance Hemisqualane) and keep the spec sheet on file."],
    decl: ["C13-15 Alkane"],
  },
  montanov: {
    inci: "Arachidyl Alcohol, Behenyl Alcohol, Arachidyl Glucoside", common: "Montanov 202 emulsifier", origin: "Naturally derived", role: "Emulsify",
    from: "Plant fatty alcohols combined with a sugar-derived (glucose) surfactant.",
    does: "Holds oil and water together in one smooth, stable cream. It is a PEG-free emulsifier: no ethoxylated shortcuts.",
    replaces: "PEG-based emulsifiers (e.g. Ceteareth-20, PEG-100 stearate)",
    note: "The fatty alcohols here are waxy plant emollients, chemically unrelated to drying alcohols like ethanol.",
    verify: ["Palm status of the fatty alcohols is unconfirmed (sources conflict) — get the Seppic spec/RSPO statement before making any palm-free claim.",
             "Component ratios are unpublished; declaration order of the three components is approximate."],
    decl: ["Arachidyl Alcohol", "Behenyl Alcohol", "Arachidyl Glucoside"],
  },
  isoamyl: {
    inci: "Isoamyl Laurate", common: "plant-derived dry ester", origin: "Plant", role: "Slip",
    from: "An ester of lauric acid from the coconut / palm-kernel family and a sugar-derived alcohol.",
    does: "A light, silky emollient that gives the glide people usually get from silicones, without coating skin the same way.",
    replaces: "Dimethicone and cyclopentasiloxane (silicones)",
    verify: ["Sourcing of the lauric acid (coconut vs palm kernel) is unconfirmed — ask supplier; matters for any palm-free claim."],
    decl: ["Isoamyl Laurate"],
  },
  leucidal: {
    inci: "Lactobacillus Ferment", common: "Leucidal SF Max", origin: "Ferment", role: "Preserve",
    from: "Lactobacillus fermented in a defined medium.",
    does: "Part of a fermentation-based preservation system that keeps every jar fresh and protected, in place of parabens or phenoxyethanol.",
    replaces: "Parabens and phenoxyethanol",
    verify: ["Supplier page notes lysozyme is used to lyse the cells. Lysozyme is commonly egg-derived — confirm origin in writing with Active Micro Technologies BEFORE using 'no animal-derived' or 'halal-conscious' language.",
             "One search result listed hexylene glycol / caprylyl glycol as solvent on a sibling grade — get written INCI confirmation for Leucidal SF Max; any glycols must appear on the label."],
    decl: ["Lactobacillus Ferment"],
  },
  amticide: {
    inci: "Lactobacillus, Cocos Nucifera (Coconut) Fruit Extract", common: "AMTicide Coconut", origin: "Ferment", role: "Preserve",
    from: "Coconut fruit fermented with Lactobacillus.",
    does: "Works alongside the other ferment and the aspen extract so the formula stays fresh without parabens or phenoxyethanol.",
    replaces: "Parabens and phenoxyethanol",
    verify: ["INCI is listed as 'Proposed' by the supplier; confirm final INCI and order of the two names. Ask for written confirmation of no added preservatives/glycols."],
    decl: ["Lactobacillus", "Cocos Nucifera (Coconut) Fruit Extract"],
  },
  aspen: {
    inci: "Populus Tremuloides Bark Extract", common: "aspen bark extract", origin: "Plant", role: "Protect",
    from: "Water-extracted bark of the aspen tree.",
    does: "A plant extract that conditions skin and supports the formula's natural preservation system.",
    replaces: "Synthetic preservatives",
    note: "Aspen bark naturally contains salicylate-type compounds. If you are sensitive to salicylates, patch-test first.",
    verify: ["ECOCERT/COSMOS status unconfirmed (supplier dossier unreadable) — do not claim certification."],
    decl: ["Populus Tremuloides Bark Extract"],
  },
  gdl: {
    inci: "Gluconolactone", common: "glucono delta-lactone", origin: "Naturally derived", role: "Balance",
    from: "Made by fermenting glucose.",
    does: "A mild, skin-friendly acid that sets the cream's pH and works with the aspen extract and ferments.",
    replaces: "Harsher pH adjusters and synthetic preservative boosters",
    decl: ["Gluconolactone"],
  },
  citric: {
    inci: "Citric Acid", common: "citric acid", origin: "Ferment", role: "Balance",
    from: "Produced by fermenting plant sugars.",
    does: "A trace amount fine-tunes the final pH so the cream sits comfortably on skin.",
    replaces: "Synthetic pH adjusters",
    verify: ["Confirm supplier's citric acid is fermentation-derived."],
    decl: ["Citric Acid"],
  },
  phytate: {
    inci: "Sodium Phytate", common: "sodium phytate", origin: "Naturally derived", role: "Protect",
    from: "Phytic acid, found in rice and corn bran.",
    does: "Binds stray metal ions so the oils stay fresh and the formula stays stable.",
    replaces: "Disodium EDTA",
    decl: ["Sodium Phytate"],
  },
  squalane: {
    inci: "Squalane", common: "plant squalane", origin: "Plant", role: "Seal",
    from: "Plant-derived (olive or sugarcane), never shark.",
    does: "A stable cousin of squalene, a lipid your skin makes itself. It softens and seals in moisture without a greasy film.",
    replaces: "Mineral oil and petrolatum",
    verify: ["Confirm plant source (olive vs sugarcane) with supplier and keep the spec sheet."],
    decl: ["Squalane"],
  },
  panthenol: {
    inci: "Panthenol", common: "pro-vitamin B5", origin: "Lab-made", role: "Comfort",
    from: "Made in a lab as a nature-identical form of pro-vitamin B5. We do not call it natural.",
    does: "Helps skin hold on to water and leaves it feeling comfortable and conditioned between washes.",
    decl: ["Panthenol"],
  },
  propanediol: {
    inci: "Propanediol", common: "bio-based glycol", origin: "Naturally derived", role: "Hydrate",
    from: "Made from fermented plant sugar (corn glucose).",
    does: "A humectant and carrier that helps skin feel hydrated and helps the active ingredients spread smoothly.",
    replaces: "Propylene glycol and butylene glycol (petroleum-derived)",
    verify: ["Confirm purchased grade is the bio-based (fermentation) propanediol, not petrochemical."],
    decl: ["Propanediol"],
  },
  glycerin: {
    inci: "Glycerin", common: "vegetable glycerin", origin: "Plant", role: "Hydrate",
    from: "Plant oils. Never tallow.",
    does: "The workhorse humectant: pulls water into the top layers of skin so softness lasts past the first hour.",
    replaces: "Petroleum-derived glycols",
    verify: ["Feedstock (palm / coconut / soy / rapeseed) unconfirmed — get supplier statement for halal-conscious and palm-sourcing claims."],
    decl: ["Glycerin"],
  },
  cococaprylate: {
    inci: "Coco-Caprylate/Caprate", common: "plant-derived light ester", origin: "Plant", role: "Slip",
    from: "Fatty alcohol and fatty acids from the coconut / palm-kernel family, esterified.",
    does: "A fast-spreading, non-greasy emollient that gives a silky first touch.",
    replaces: "Dimethicone",
    verify: ["Sourcing (coconut vs palm kernel) unconfirmed — ask supplier."],
    decl: ["Coco-Caprylate/Caprate"],
  },
  sunflower: {
    inci: "Helianthus Annuus (Sunflower) Seed Oil", common: "high-linoleic sunflower oil", origin: "Plant", role: "Nourish",
    from: "Pressed sunflower seeds (a high-linoleic grade).",
    does: "Rich in linoleic acid, an essential fatty acid your skin cannot make itself. Leaves skin feeling soft and conditioned.",
    replaces: "Mineral oil",
    decl: ["Helianthus Annuus (Sunflower) Seed Oil"],
  },
  castor: {
    inci: "Ricinus Communis (Castor) Seed Oil", common: "castor oil", origin: "Plant", role: "Cushion",
    from: "Pressed castor seeds.",
    does: "A thick, glossy plant oil that adds cushion and a soft, nourished feel. Used at 2% so it enriches the cream without turning it tacky.",
    replaces: "Petrolatum and mineral oil",
    decl: ["Ricinus Communis (Castor) Seed Oil"],
  },
  jojoba: {
    inci: "Simmondsia Chinensis (Jojoba) Seed Oil", common: "jojoba oil", origin: "Plant", role: "Nourish",
    from: "Pressed seeds of the jojoba shrub.",
    does: "A liquid wax whose structure closely resembles skin's own oils, so it conditions without feeling heavy.",
    replaces: "Mineral oil",
    decl: ["Simmondsia Chinensis (Jojoba) Seed Oil"],
  },
  oat: {
    inci: "Avena Sativa (Oat) Kernel Oil", common: "oat kernel oil", origin: "Plant", role: "Comfort",
    from: "Pressed oat kernels.",
    does: "A gentle oat-derived oil traditionally used to leave dry skin feeling comforted and soft.",
    replaces: "Mineral oil",
    note: "Derived from oats. If you have an oat sensitivity, patch-test first.",
    decl: ["Avena Sativa (Oat) Kernel Oil"],
  },
  shea: {
    inci: "Butyrospermum Parkii (Shea) Butter", common: "shea butter", origin: "Plant", role: "Nourish",
    from: "The nuts of the African shea tree.",
    does: "A rich plant butter that softens and moisturizes, giving the cream its cushiony body.",
    replaces: "Petrolatum",
    decl: ["Butyrospermum Parkii (Shea) Butter"],
  },
  tocopherol: {
    inci: "Tocopherol", common: "vitamin E", origin: "Plant", role: "Protect",
    from: "Mixed tocopherols, typically from vegetable oils.",
    does: "An antioxidant that protects the plant oils in the jar from going stale, in place of synthetic BHT.",
    replaces: "BHT and BHA",
    verify: ["Confirm source (often soy) if making allergen statements."],
    decl: ["Tocopherol"],
  },
  sodiumpca: {
    inci: "Sodium PCA", common: "sodium PCA", origin: "Naturally derived", role: "Hydrate",
    from: "The sodium salt of pyroglutamic acid, derived from glutamic acid.",
    does: "A component of skin's own natural moisturizing factor. Helps skin hold on to water.",
    verify: ["The 50% solution may contain a preservative — confirm supplier INCI for the solution."],
    decl: ["Sodium PCA"],
  },
  sclerotium: {
    inci: "Sclerotium Gum", common: "sclerotium gum", origin: "Ferment", role: "Body",
    from: "A polysaccharide made by fermenting plant sugars with the fungus Sclerotium rolfsii.",
    does: "Gives the cream its body and a silky, cushioned feel without carbomer or acrylates.",
    replaces: "Carbomer and acrylate thickeners",
    verify: ["COSMOS status is grade-specific; check supplier grade (and that it is not an irradiated grade) before any certification claim."],
    decl: ["Sclerotium Gum"],
  },
  microsilica: {
    inci: "HDI/Trimethylol Hexyllactone Crosspolymer, Silica", common: "MicroSilica spheres", origin: "Lab-made", role: "Soft-focus",
    from: "Tiny engineered silica beads. Synthetic, so we do not call them natural.",
    does: "A trace of soft-focus powder that gives a smooth, velvety finish and reduces shine.",
    replaces: "Silicone elastomer powders",
    note: "Silica is a mineral and this ingredient is not a silicone.",
    verify: ["Lotioncrafter page was unreadable — confirm exact INCI of the MicroSilica product purchased (reported as HDI/Trimethylol Hexyllactone Crosspolymer + Silica)."],
    decl: ["HDI/Trimethylol Hexyllactone Crosspolymer", "Silica"],
  },
  hyaluronate: {
    inci: "Sodium Hyaluronate", common: "low-molecular-weight hyaluronic acid", origin: "Ferment", role: "Hydrate",
    from: "Made by bacterial fermentation. Never animal-derived (not from rooster combs).",
    does: "A humectant that binds many times its weight in water so skin looks and feels plumped.",
    verify: ["Confirm exact INCI on supplier CoA (Sodium Hyaluronate vs Hydrolyzed Hyaluronic Acid) and fermentation origin."],
    decl: ["Sodium Hyaluronate"],
  },
  // —— Crème Calme only ——
  rosehip: {
    inci: "Rosa Canina Fruit Oil", common: "rosehip seed oil", origin: "Plant", role: "Nourish",
    from: "Cold-pressed rosehip seeds.",
    does: "A light, fast-absorbing plant oil that leaves skin feeling soft and conditioned.",
    replaces: "Mineral oil",
    verify: ["Species/INCI varies (Rosa Canina Fruit Oil vs Rosa Rubiginosa Seed Oil) — check the CoA for the oil purchased."],
    decl: ["Rosa Canina Fruit Oil"],
  },
  allantoin: {
    inci: "Allantoin", common: "allantoin", origin: "Lab-made", role: "Comfort",
    from: "Made in a lab as a nature-identical form of a compound found in the comfrey plant. We do not call it natural.",
    does: "A soothing, skin-conditioning ingredient that leaves skin feeling smooth and calm.",
    verify: ["Confirm origin with supplier; 'plant-derived' only if stated in writing."],
    decl: ["Allantoin"],
  },
  betaglucan: {
    inci: "Beta Glucan, 1,2-Hexanediol, Pentylene Glycol", common: "liquid beta-glucan", origin: "Ferment", role: "Soothe",
    from: "Beta-glucan from mushrooms, supplied in a water and glycerin base with plant-derived glycols.",
    does: "A soothing, film-forming humectant that leaves reactive-feeling skin comfortable and moisturized.",
    verify: ["Supplier lists 1,2-Hexanediol and Pentylene Glycol (not in headline INCI) — confirm against batch SDS/CoA; must be declared. Glycerin carrier adds to total glycerin."],
    decl: ["Beta Glucan", "1,2-Hexanediol", "Pentylene Glycol"],
  },
  ceramides: {
    inci: "Ceramide NP, Ceramide AP, Ceramide EOP, Phytosphingosine, Cholesterol, Sodium Lauroyl Lactylate, Phenoxyethanol, Ethylhexylglycerin, Carbomer, Xanthan Gum", common: "ceramide complex", origin: "Lab-made", role: "Repair",
    from: "Skin-identical ceramides made by fermentation and lab synthesis. We do not call them natural.",
    does: "The same lipids found between your skin cells, the mortar in the brick-and-mortar structure of the skin barrier. Help skin feel comfortable, smooth and resilient.",
    note: "This complex is supplied pre-preserved, so it brings a small amount of phenoxyethanol and ethylhexylglycerin into the jar. They are not part of our own fermentation-based preservation system, and we list them in full. Cholesterol here is non-animal (vegetal-derived, semi-synthetic).",
    verify: ["Phenoxyethanol + Ethylhexylglycerin are disclosed on the basis of the Making Cosmetics 'Ceramide Complex' INCI and the store's existing Calme copy. Confirm the purchased product/lot INCI matches; if it is Evonik SK-Influx instead, the declaration changes (and older SK-Influx MB reportedly contains parabens).",
             "Calme must NEVER carry 'phenoxyethanol-free' or 'paraben-free' claims."],
    decl: ["Sodium Lauroyl Lactylate", "Ceramide NP", "Phenoxyethanol", "Ceramide AP", "Phytosphingosine", "Cholesterol", "Ethylhexylglycerin", "Carbomer", "Xanthan Gum", "Ceramide EOP"],
  },
  centella: {
    inci: "Centella Asiatica Extract", common: "centella asiatica (“cica”)", origin: "Plant", role: "Soothe",
    from: "Extract of the centella herb.",
    does: "The botanical behind the “cica” category: a herb long used to leave stressed-looking skin feeling settled.",
    verify: ["Powder may carry a carrier (e.g. maltodextrin) that must be declared — check spec sheet."],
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

module.exports = { ingredients, creams };
