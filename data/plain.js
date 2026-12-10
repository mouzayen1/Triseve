/*
 * TRISÈVE — public ingredient copy (what visitors read). Overrides the public fields in ingredients.js.
 * Written for someone who has never read an ingredient label. Short sentences, everyday words,
 * and any chemistry word explained the moment it appears.
 *
 *   common  : the name people will see
 *   plain   : one short line, "what kind of thing is this"
 *   what    : what it is
 *   from    : where it comes from
 *   does    : why we use it (what it does for your skin, or for the cream)
 *   avoid   : key in data/avoid.js — the conventional ingredient this replaces, with the reason
 *   note    : optional, only when something needs saying
 * origin (badge) stays in ingredients.js. Claims rule: cosmetic claims only.
 */
module.exports = {
  aqua: {
    common: "Water", plain: "Purified water, the base of the cream",
    what: "Plain water, distilled so it is pure. Every cream is mostly water. On a label it is called “Aqua”.",
    from: "Distilled water. Distilling removes the chlorine and minerals found in tap water.",
    does: "It carries the ingredients that hydrate your skin and makes the cream feel light and fresh, not heavy.",
  },
  c1315: {
    common: "Hemisqualane", plain: "A feather-light oil made from sugarcane",
    what: "A very light oil that feels dry, not greasy. On a label it is called “C13-15 Alkane”.",
    from: "Sugarcane. The sugar is fermented, like brewing, and turned into a clean, stable oil.",
    does: "This is what makes the cream glide on like silk and then vanish into your skin with no greasy film.",
    avoid: "silicones",
    note: "The label name sounds like a chemical, but it is made from a plant. It is not mineral oil and it is not a silicone.",
  },
  montanov: {
    common: "Montanov 202", plain: "The emulsifier: what keeps the cream from separating",
    what: "Oil and water do not mix on their own. An emulsifier holds them together so the cream stays smooth. On a label: Arachidyl Alcohol, Behenyl Alcohol, Arachidyl Glucoside.",
    from: "Waxy plant fats, joined to a gentle cleanser-type ingredient made from glucose (sugar).",
    does: "It lets us make a rich, stable cream without PEGs. It also leaves a soft, cushioned feel of its own.",
    avoid: "peg",
    note: "“Alcohol” here does not mean the drying kind in hand sanitizer. Fatty alcohols are waxy and soft, and they condition skin.",
  },
  isoamyl: {
    common: "Isoamyl laurate", plain: "A light, silky oil made from plant fatty acids",
    what: "A thin, silky oil. The long name just describes how it is built: a fatty acid from plant oil joined to an alcohol made from plant sugar.",
    from: "Lauric acid from plant oils (the coconut and palm-kernel family) and an alcohol made from fermented sugar. The two are then joined together.",
    does: "It gives the smooth slip people expect from silicones. The difference is that it sinks in and softens skin instead of coating it.",
    avoid: "silicones",
  },
  cococaprylate: {
    common: "Coco-caprylate/caprate", plain: "A fast-spreading, light oil made from plant fatty acids",
    what: "A very light oil that spreads easily. It is built from fatty acids and a fatty alcohol that both come from plant oils.",
    from: "Plant oils from the coconut and palm-kernel family. The parts are then joined together.",
    does: "It helps the cream spread in one pass and gives that silky first touch, with no greasy after-feel.",
    avoid: "silicones",
  },
  leucidal: {
    common: "Lactobacillus ferment", plain: "A fermented ingredient that keeps the jar fresh",
    what: "A ferment made with Lactobacillus, the same family of friendly bacteria used to make yogurt. Its trade name is Leucidal SF Max.",
    from: "Fermentation. The bacteria are grown, then filtered out, and the liquid they leave behind is the ingredient.",
    does: "Any cream that contains water can grow bacteria and mold, so it must be preserved. This ferment is the main part of our preservation system.",
    avoid: "parabens",
  },
  amticide: {
    common: "Lactobacillus and coconut fruit extract", plain: "A second ferment, made with coconut fruit",
    what: "Coconut fruit fermented with Lactobacillus. Its trade name is AMTicide Coconut.",
    from: "Coconut fruit and fermentation.",
    does: "It protects the cream against mold and yeast, and works side by side with the first ferment and the aspen bark extract.",
    avoid: "parabens",
  },
  aspen: {
    common: "Aspen bark extract", plain: "A tree-bark extract that helps protect the cream",
    what: "An extract made by soaking aspen tree bark in water.",
    from: "The bark of the aspen tree.",
    does: "It is the third part of our preservation system, and it leaves skin feeling smooth.",
    avoid: "parabens",
    note: "Aspen bark naturally contains salicylates, relatives of the active part of aspirin. If you are sensitive to salicylates, patch-test first.",
  },
  gdl: {
    common: "Gluconolactone", plain: "A gentle acid made from sugar",
    what: "A very mild acid. Your skin is naturally slightly acidic, and a cream should match it.",
    from: "Made by fermenting glucose, a plant sugar.",
    does: "It sets the cream to a skin-friendly acidity (pH), which keeps skin comfortable and helps our preservation system work.",
  },
  citric: {
    common: "Citric acid", plain: "A pinch to fine-tune the acidity",
    what: "The acid that makes lemons sour. We use a tiny amount.",
    from: "Made by fermenting plant sugar.",
    does: "It is the final adjustment that brings the cream to the right acidity (pH) for skin.",
  },
  phytate: {
    common: "Sodium phytate", plain: "Keeps the oils in the jar from going stale",
    what: "Water and plant ingredients carry tiny traces of metals, and those traces make oils go stale faster. This ingredient locks them up.",
    from: "Phytic acid, which is found naturally in rice and corn bran.",
    does: "It keeps the cream fresh and stable for longer.",
    avoid: "edta",
  },
  squalane: {
    common: "Squalane", plain: "A light, skin-like oil made from olives",
    what: "A light, stable oil. It is almost identical to squalene, an oil your own skin makes to keep itself soft.",
    from: "Olives. Squalane used to be taken from shark liver. Ours never is.",
    does: "Because it is so close to skin’s own oil, it sinks in easily, softens, and seals in moisture without feeling greasy.",
    avoid: "mineraloil",
  },
  panthenol: {
    common: "Panthenol", plain: "Pro-vitamin B5, a skin-care classic",
    what: "Pro-vitamin B5. It turns into vitamin B5 in your skin, and it attracts water and holds on to it.",
    from: "Nature-identical: made to match vitamin B5 exactly, so it is pure and the same in every jar.",
    does: "It helps skin hold on to water, so it feels comfortable and soft between washes.",
  },
  propanediol: {
    common: "Propanediol", plain: "A light liquid that pulls water into skin",
    what: "A clear, light liquid. It is a humectant, which means it attracts water. It also helps the other ingredients spread evenly.",
    from: "Precision-made for purity. Many grades of it start from fermented plant sugar.",
    does: "It helps your skin feel hydrated and helps the cream go on smoothly.",
    avoid: "glycols",
  },
  glycerin: {
    common: "Vegetable glycerin", plain: "The classic moisture magnet",
    what: "A clear, syrupy liquid. It is a humectant, which means it pulls water into the top layers of your skin and holds it there.",
    from: "Plant oils. Not animal fat.",
    does: "It is the reason your skin still feels soft hours after you apply the cream.",
    avoid: "glycols",
  },
  sunflower: {
    common: "Sunflower seed oil", plain: "A nourishing oil rich in linoleic acid",
    what: "Oil pressed from sunflower seeds. We use the kind that is high in linoleic acid.",
    from: "Sunflower seeds, cold-pressed and unrefined.",
    does: "Linoleic acid is a fatty acid your skin needs but cannot make itself. This oil supplies it and leaves skin soft and conditioned.",
    avoid: "mineraloil",
  },
  castor: {
    common: "Castor oil", plain: "A thick, glossy plant oil",
    what: "A rich, thick oil pressed from castor beans.",
    from: "Pressed castor seeds.",
    does: "It adds cushion and a soft, nourished feel. We use 2%: enough to enrich the cream, not enough to make it sticky.",
    avoid: "mineraloil",
  },
  jojoba: {
    common: "Jojoba oil", plain: "A liquid wax that feels like skin’s own oils",
    what: "A golden liquid from the seeds of a desert shrub. Technically it is a wax, not an oil, and it is very close to the oil your skin makes.",
    from: "Pressed seeds of the jojoba shrub.",
    does: "Because it is so similar to skin’s own oil, it softens without feeling heavy.",
    avoid: "mineraloil",
  },
  oat: {
    common: "Oat kernel oil", plain: "A comforting oil taken from oats",
    what: "A gentle oil taken from the kernels of oats.",
    from: "Oat kernels, unrefined.",
    does: "It leaves dry skin feeling soft and comforted.",
    avoid: "mineraloil",
    note: "It comes from oats. If you have an oat sensitivity, patch-test first.",
  },
  shea: {
    common: "Shea butter", plain: "A rich plant butter",
    what: "A creamy butter from the nuts of the shea tree.",
    from: "The nuts of the African shea tree.",
    does: "It softens and moisturizes dry skin, and it gives the cream its rich, cushioned feel.",
    avoid: "mineraloil",
  },
  tocopherol: {
    common: "Vitamin E (tocopherol)", plain: "An antioxidant that keeps the oils fresh",
    what: "Vitamin E. It is an antioxidant, which means it stops oils reacting with air and going stale.",
    from: "Vegetable oils.",
    does: "It protects the plant oils in the jar so the cream stays fresh.",
    avoid: "bht",
  },
  sodiumpca: {
    common: "Sodium PCA", plain: "A part of skin’s own moisturizing system",
    what: "A water-holding molecule that healthy skin makes for itself. It is part of what scientists call skin’s “natural moisturizing factor”.",
    from: "Made from glutamic acid, an amino acid (a building block of protein).",
    does: "It tops up what skin already uses to hold on to water.",
  },
  sclerotium: {
    common: "Sclerotium gum", plain: "A natural thickener made by fermentation",
    what: "A gum made of sugars. It thickens the cream, the way cornstarch thickens a sauce.",
    from: "Made by fermenting plant sugar with a fungus called Sclerotium rolfsii.",
    does: "It gives the cream its body and a silky, cushioned feel.",
  },
  microsilica: {
    common: "MicroSilica spheres", plain: "A soft-focus powder for a velvety finish",
    what: "Microscopic, soft, round beads. They are silica (the mineral in sand) on a polyurethane base. On a label: HDI/Trimethylol Hexyllactone Crosspolymer and Silica.",
    from: "Precision-made, so every bead is the same size and shape. That uniformity is what gives the smooth finish.",
    does: "A tiny amount gives the cream its velvety, soft-matte finish and reduces shine.",
    note: "Silica is not silicone. They sound alike, but silica is a mineral and silicones are synthetic oils and rubbers.",
  },
  hyaluronate: {
    common: "Hyaluronic acid", plain: "A molecule that holds many times its weight in water",
    what: "A water-holding sugar molecule that your skin makes naturally. On a label it is called “Sodium Hyaluronate”.",
    from: "Made by fermentation with bacteria. It is never taken from animals.",
    does: "It holds water at the skin’s surface, so skin looks and feels plump and hydrated.",
  },
  // —— Crème Calme only ——
  rosehip: {
    common: "Rosehip seed oil", plain: "A light, fast-absorbing plant oil",
    what: "Oil pressed from the seeds inside rosehips, the fruit of the wild rose.",
    from: "Rosehip seeds, cold-pressed.",
    does: "It absorbs quickly and leaves skin soft and conditioned, with no heavy finish.",
    avoid: "mineraloil",
  },
  allantoin: {
    common: "Allantoin", plain: "A soothing skin conditioner, identical to the one in comfrey",
    what: "A gentle, soothing ingredient. It is an exact copy of a compound found in the comfrey plant.",
    from: "Nature-identical: the same molecule the comfrey plant makes, produced pure. That way you get the soothing part without the rest of the plant.",
    does: "It leaves skin feeling smooth and calm.",
  },
  betaglucan: {
    common: "Beta-glucan", plain: "A soothing, moisture-holding sugar from mushrooms",
    what: "A sugar molecule from mushrooms that holds water and forms a light, comforting layer on skin. It comes dissolved in water, glycerin and two moisture-holding liquids, which the label lists as 1,2-Hexanediol and Pentylene Glycol.",
    from: "Mushrooms.",
    does: "It moisturizes and leaves skin that feels reactive calm and comfortable.",
  },
  ceramides: {
    common: "Ceramide complex", plain: "The same fats that sit between your skin cells",
    what: "Picture your skin as a brick wall. The cells are the bricks, and ceramides are the mortar between them. This blend supplies ceramides along with cholesterol and phytosphingosine, two other fats found in that mortar.",
    from: "Skin-identical: made by fermentation and careful synthesis to match the ceramides already in your skin, so skin recognizes them.",
    does: "It helps skin feel comfortable, smooth and resilient.",
    note: "This blend comes already preserved, so it brings a small amount of phenoxyethanol and ethylhexylglycerin into Crème Calme, plus a trace of the thickeners carbomer and xanthan gum. We list every one of them.",
  },
  centella: {
    common: "Centella asiatica extract", plain: "The herb behind “cica” skincare",
    what: "An extract of centella, a leafy herb also called gotu kola. In skincare it is known as “cica”.",
    from: "The centella plant.",
    does: "It leaves stressed-looking skin feeling calm and settled.",
  },
};
