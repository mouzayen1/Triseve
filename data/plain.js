/*
 * TRISÈVE — public ingredient copy (what visitors read). Overrides the public fields in ingredients.js.
 * Every entry answers the same five questions in plain words:
 *   common  : the name people will see
 *   plain   : one short line, "what kind of thing is this"
 *   what    : what it is
 *   from    : where it comes from
 *   does    : why we use it
 *   replaces: what a conventional lotion uses instead (omit when there is no honest answer)
 *   note    : optional, only when something needs saying
 * origin (badge) stays in ingredients.js. Claims rule: cosmetic claims only.
 */
module.exports = {
  aqua: {
    common: "Water", plain: "Purified water, the base of the cream",
    what: "Plain distilled water. It makes up most of the cream.",
    from: "Distilled, so no chlorine or minerals ride along.",
    does: "Carries the water-loving ingredients and gives the cream its light, cool feel.",
    replaces: "Tap or deionized water",
  },
  c1315: {
    common: "Hemisqualane", plain: "A feather-light oil made from sugarcane",
    what: "A light, dry-feeling oil. On a label it reads “C13-15 Alkane”.",
    from: "Sugarcane. Plant sugar is fermented and turned into a clean, stable oil.",
    does: "Gives the cream its silky glide and a clean, dry finish, so it disappears into skin.",
    replaces: "Silicones like dimethicone and cyclomethicone, which fake silkiness by coating skin",
    note: "The label name sounds industrial. This is plant-derived. It is not mineral oil and not a silicone.",
  },
  montanov: {
    common: "Montanov 202", plain: "The emulsifier: plant fatty alcohols and sugar",
    what: "The ingredient that holds oil and water together, so the cream stays smooth and never separates. On a label: Arachidyl Alcohol, Behenyl Alcohol, Arachidyl Glucoside.",
    from: "Waxy fatty alcohols from plants, joined to a surfactant made from glucose (sugar).",
    does: "Lets us make a creamy lotion with no PEGs.",
    replaces: "PEG emulsifiers such as Ceteareth-20 or PEG-100 stearate",
    note: "The fatty alcohols here are waxy and soft. They are not the drying kind, like the alcohol in hand sanitizer.",
  },
  isoamyl: {
    common: "Isoamyl laurate", plain: "A light, silky oil made from plant fatty acids",
    what: "A thin, silky oil. It is a fatty acid joined to a plant-sugar alcohol, which is what the long name describes.",
    from: "Lauric acid from plant oils (the coconut and palm-kernel family) and an alcohol made from plant sugar, joined together in a lab.",
    does: "Gives the smooth, silicone-like glide, but it absorbs instead of coating skin.",
    replaces: "Silicones like dimethicone and cyclopentasiloxane",
  },
  cococaprylate: {
    common: "Coco-caprylate/caprate", plain: "A fast-spreading, light oil made from plant fatty acids",
    what: "A light oil, made by joining fatty acids from plant oils to a plant fatty alcohol.",
    from: "Plant oils from the coconut and palm-kernel family, joined together in a lab.",
    does: "Spreads fast and gives a silky first touch without any greasy feel.",
    replaces: "Silicones like dimethicone",
  },
  leucidal: {
    common: "Lactobacillus ferment", plain: "A fermented ingredient that helps keep the jar fresh",
    what: "A ferment made from friendly Lactobacillus bacteria (the kind in yogurt). Sold as Leucidal SF Max.",
    from: "Grown by fermentation.",
    does: "Part of our preservation system. Any cream with water in it needs one, to keep bacteria and mold out.",
    replaces: "Parabens and phenoxyethanol as the main preservative",
  },
  amticide: {
    common: "Lactobacillus and coconut fruit extract", plain: "A second ferment, made with coconut fruit",
    what: "A ferment of Lactobacillus grown on coconut fruit. Sold as AMTicide Coconut.",
    from: "Coconut fruit, fermented.",
    does: "Works with the first ferment and the aspen extract so the cream stays fresh.",
    replaces: "Parabens and phenoxyethanol as the main preservative",
  },
  aspen: {
    common: "Aspen bark extract", plain: "A plant extract that helps protect the cream",
    what: "The goodness of aspen tree bark, drawn out in water.",
    from: "The bark of the aspen tree.",
    does: "Supports the preservation system and conditions skin.",
    replaces: "Synthetic preservatives",
    note: "Aspen bark naturally contains salicylate-type compounds. If you are sensitive to salicylates, patch-test first.",
  },
  gdl: {
    common: "Gluconolactone", plain: "A gentle acid made from glucose",
    what: "A mild acid. It is used to set the cream’s pH.",
    from: "Made by fermenting glucose (plant sugar).",
    does: "Keeps the cream at a skin-friendly pH and helps the preservation system work.",
    replaces: "Harsher pH adjusters",
  },
  citric: {
    common: "Citric acid", plain: "A pinch to fine-tune the pH",
    what: "The same acid found in lemons, used in a tiny amount.",
    from: "Made by fermenting plant sugar.",
    does: "Final touch that makes the cream sit comfortably on skin.",
    replaces: "Synthetic pH adjusters",
  },
  phytate: {
    common: "Sodium phytate", plain: "Keeps the oils from going stale",
    what: "An ingredient that grabs stray metal traces, which would otherwise spoil the oils.",
    from: "Phytic acid, found in rice and corn bran.",
    does: "Keeps the oils fresh so the cream stays stable.",
    replaces: "Disodium EDTA, a synthetic that does the same job",
  },
  squalane: {
    common: "Squalane", plain: "A light, skin-like oil made from olives",
    what: "A stable, light oil. It is a close cousin of squalene, an oil your skin makes on its own.",
    from: "Olives. Never from sharks.",
    does: "Softens and seals in moisture without a greasy film.",
    replaces: "Mineral oil and petrolatum",
  },
  panthenol: {
    common: "Panthenol", plain: "Vitamin B5, made in a lab",
    what: "The form of vitamin B5 that skin can use. It attracts water and holds it.",
    from: "Made in a lab as an exact copy of the natural molecule. We do not call it natural.",
    does: "Helps skin hold on to water and feel comfortable and soft between washes.",
  },
  propanediol: {
    common: "Propanediol", plain: "A light, water-loving liquid",
    what: "A clear, light liquid that attracts water and helps other ingredients spread.",
    from: "Made in a lab. Many grades of it start from fermented plant sugar.",
    does: "Helps skin feel hydrated and helps the cream spread smoothly.",
    replaces: "Propylene glycol and butylene glycol, which are petroleum-based",
  },
  glycerin: {
    common: "Vegetable glycerin", plain: "The classic moisture magnet",
    what: "A clear, syrupy liquid that pulls water into the top layers of skin.",
    from: "Plant oils. Not animal fat.",
    does: "Keeps skin feeling soft well past the first hour.",
    replaces: "Petroleum-based glycols",
  },
  sunflower: {
    common: "Sunflower seed oil", plain: "A nourishing oil rich in linoleic acid",
    what: "Oil pressed from sunflower seeds. We use the high-linoleic kind.",
    from: "Cold-pressed, unrefined sunflower seeds.",
    does: "Linoleic acid is a fatty acid skin cannot make itself. It conditions and softens.",
    replaces: "Mineral oil",
  },
  castor: {
    common: "Castor oil", plain: "A thick, glossy plant oil",
    what: "A rich oil pressed from castor beans.",
    from: "Pressed castor seeds.",
    does: "Adds cushion and a soft, nourished feel. We use 2%, enough to enrich without turning tacky.",
    replaces: "Petrolatum, which gives a similar cushion by sitting on top of skin",
  },
  jojoba: {
    common: "Jojoba oil", plain: "A liquid wax that feels like skin’s own oils",
    what: "A light, golden liquid wax from a desert shrub.",
    from: "Pressed seeds of the jojoba shrub.",
    does: "Its structure is close to skin’s own oils, so it softens without feeling heavy.",
    replaces: "Mineral oil",
  },
  oat: {
    common: "Oat kernel oil", plain: "A comforting oil taken from oats",
    what: "A gentle oil taken from oat kernels.",
    from: "Extracted from oat kernels, unrefined.",
    does: "Leaves dry skin feeling soft and comforted.",
    replaces: "Mineral oil",
    note: "Derived from oats. If you have an oat sensitivity, patch-test first.",
  },
  shea: {
    common: "Shea butter", plain: "A rich plant butter",
    what: "A creamy butter from the nuts of the shea tree.",
    from: "The nuts of the African shea tree.",
    does: "Softens and moisturizes, and gives the cream its cushioned body.",
    replaces: "Petrolatum",
  },
  tocopherol: {
    common: "Vitamin E (tocopherol)", plain: "An antioxidant that keeps the oils fresh",
    what: "Vitamin E, a natural antioxidant.",
    from: "Mixed tocopherols, usually from vegetable oils.",
    does: "Protects the plant oils in the jar from going stale.",
    replaces: "BHT and BHA, synthetic antioxidants",
  },
  sodiumpca: {
    common: "Sodium PCA", plain: "A part of skin’s own moisturizing system",
    what: "A salt that skin naturally makes as part of its own natural moisturizing factor.",
    from: "Made from glutamic acid, an amino acid.",
    does: "Helps skin hold on to water.",
  },
  sclerotium: {
    common: "Sclerotium gum", plain: "A thickener made by fermentation",
    what: "A gentle thickener. It is a sugar-based gum.",
    from: "Made by fermenting plant sugar with a fungus (Sclerotium rolfsii).",
    does: "Gives the cream body and a silky, cushioned feel.",
    replaces: "Carbomer and acrylate thickeners as the main thickener",
  },
  microsilica: {
    common: "MicroSilica spheres", plain: "A soft-focus powder for a velvety finish",
    what: "Tiny, soft beads made of silica on a polyurethane base. On a label: HDI/Trimethylol Hexyllactone Crosspolymer and Silica.",
    from: "Made in a lab. We do not call it natural.",
    does: "A trace of it gives a smooth, velvety finish and less shine.",
    replaces: "Silicone elastomer powders",
    note: "It is not a silicone.",
  },
  hyaluronate: {
    common: "Hyaluronic acid", plain: "A sugar molecule that holds a lot of water",
    what: "Hyaluronic acid, in the form of sodium hyaluronate. It holds many times its weight in water.",
    from: "Made by bacterial fermentation. Never from animals.",
    does: "Helps skin look and feel plump and hydrated.",
  },
  // —— Crème Calme only ——
  rosehip: {
    common: "Rosehip seed oil", plain: "A light, fast-absorbing plant oil",
    what: "Oil pressed from rosehip seeds.",
    from: "Cold-pressed rosehip seeds.",
    does: "Leaves skin feeling soft and conditioned without a heavy finish.",
    replaces: "Mineral oil",
  },
  allantoin: {
    common: "Allantoin", plain: "A soothing skin conditioner, made in a lab",
    what: "A gentle, soothing ingredient. It is an exact copy of a compound found in the comfrey plant.",
    from: "Made in a lab. We do not call it natural.",
    does: "Leaves skin feeling smooth and calm.",
  },
  betaglucan: {
    common: "Beta-glucan", plain: "A soothing, moisture-binding sugar from mushrooms",
    what: "A moisture-binding sugar from mushrooms. It arrives mixed with water, glycerin and two plant-derived glycols, which are listed on the label as 1,2-Hexanediol and Pentylene Glycol.",
    from: "Mushrooms.",
    does: "Soothes and moisturizes, and leaves reactive-feeling skin comfortable.",
  },
  ceramides: {
    common: "Ceramide complex", plain: "The fats that sit between your skin cells, rebuilt in a lab",
    what: "Ceramides are fats that fill the gaps between skin cells. This blend also holds cholesterol, phytosphingosine and a thickener.",
    from: "Made by fermentation and lab synthesis. We do not call it natural.",
    does: "Helps skin feel comfortable, smooth and resilient.",
    note: "This blend arrives pre-preserved, so it brings a small amount of phenoxyethanol and ethylhexylglycerin, plus a trace of carbomer and xanthan gum. We list all of them.",
  },
  centella: {
    common: "Centella asiatica extract", plain: "The herb behind “cica” skincare",
    what: "An extract of the centella herb, known as “cica” in skincare.",
    from: "The centella plant.",
    does: "Leaves stressed-looking skin feeling calm and settled.",
  },
};
