#!/usr/bin/env node
/*
 * test-checker.js — checks the lotion checker's matching rules (lc.js).
 *   node scripts/test-checker.js
 * build.js runs it too, so a broken rule stops the build.
 */
const path = require("path");
const assert = require("assert");
const LC = require(path.join(__dirname, "..", "lc.js"));
const { ingredients, creams } = require("../data/ingredients.js");
const checker = require("../data/checker.js");

let n = 0;
function fam(name, expected) {
  const got = LC.familiesOf(LC.norm(name));
  assert.deepStrictEqual(got, expected, `${name}: expected [${expected}] got [${got}]`);
  n++;
}

/* --- should be flagged --- */
fam("Dimethicone", ["silicones"]);
fam("Cyclopentasiloxane", ["silicones"]);
fam("Amodimethicone", ["silicones"]);
fam("Dimethiconol", ["silicones"]);
fam("Trimethylsiloxysilicate", ["silicones"]);
fam("Dimethicone 1.3%", ["silicones"]);
fam("PEG/PPG-18/18 Dimethicone", ["silicones", "peg"]);
fam("PEG-100 Stearate", ["peg"]);
fam("PEG 40 Hydrogenated Castor Oil", ["peg"]);
fam("Ceteareth-20", ["peg"]);
fam("Steareth-2", ["peg"]);
fam("Laureth-4", ["peg"]);
fam("Sodium Laureth Sulfate", ["peg"]);
fam("Polysorbate 20", ["peg"]);
fam("Methyl Gluceth-20", ["peg"]);
fam("C12-15 Pareth-9", ["peg"]);
fam("Mineral Oil", ["mineraloil"]);
fam("Paraffinum Liquidum (Mineral Oil)", ["mineraloil"]);
fam("Petrolatum", ["mineraloil"]);
fam("Paraffin", ["mineraloil"]);
fam("C13-14 Isoparaffin", ["mineraloil"]);
fam("Hydrogenated Polyisobutene", ["mineraloil"]);
fam("Microcrystalline Wax", ["mineraloil"]);
fam("Fragrance", ["fragrance"]);
fam("Parfum (Fragrance)", ["fragrance"]);
fam("Fragrance (Parfum)", ["fragrance"]);
fam("Aroma", ["fragrance"]);
fam("Linalool", ["allergens"]);
fam("Limonene", ["allergens"]);
fam("d-Limonene", ["allergens"]);
fam("Hexyl Cinnamal", ["allergens"]);
fam("Methylparaben", ["parabens"]);
fam("Sodium Propylparaben", ["parabens"]);
fam("Phenoxyethanol", ["parabens"]);
fam("DMDM Hydantoin", ["formaldehyde"]);
fam("Imidazolidinyl Urea", ["formaldehyde"]);
fam("Quaternium-15", ["formaldehyde"]);
fam("2-Bromo-2-Nitropropane-1,3-Diol", ["formaldehyde"]);
fam("Sodium Hydroxymethylglycinate", ["formaldehyde"]);
fam("Methylisothiazolinone", ["isothiazolinones"]);
fam("Methylchloroisothiazolinone", ["isothiazolinones"]);
fam("BHT", ["bht"]);
fam("BHA", ["bht"]);
fam("Butylated Hydroxytoluene", ["bht"]);
fam("Propylene Glycol", ["glycols"]);
fam("Butylene Glycol", ["glycols"]);
fam("Disodium EDTA", ["edta"]);
fam("Tetrasodium EDTA", ["edta"]);
fam("Yellow 5 (CI 19140)", ["dyes"]);
fam("CI 19140", ["dyes"]);
fam("FD&C Red No. 40", ["dyes"]);
fam("Red 40 Lake", ["dyes"]);
fam("Blue 1", ["dyes"]);
fam("Ext. D&C Violet No. 2", ["dyes"]);

/* --- should NOT be flagged --- */
for (const name of [
  "Water", "Aqua (Water, Eau)", "Glycerin", "Silica", "Sodium Silicate", "Magnesium Aluminum Silicate",
  "HDI/Trimethylol Hexyllactone Crosspolymer", "C13-15 Alkane", "Squalane", "Ethylhexylglycerin", "Ethylhexyl Palmitate",
  "Isopropyl Palmitate", "Triethanolamine", "Cetearyl Alcohol", "Polyglyceryl-3 Diisostearate", "Polyquaternium-10",
  "Polyquaternium-15", "Dipropylene Glycol", "Propylene Glycol Dicaprylate/Dicaprate", "Pentylene Glycol", "Caprylyl Glycol",
  "1,2-Hexanediol", "Titanium Dioxide (CI 77891)", "Iron Oxides (CI 77491)", "Mica", "Green Tea Extract", "Rosa Canina Seed Oil",
  "Tetrasodium Glutamate Diacetate", "Salicylic Acid", "Tocopherol", "Tocopheryl Acetate", "Sodium Benzoate", "Potassium Sorbate",
  "Lactobacillus Ferment", "Coco-Caprylate/Caprate", "Isoamyl Laurate", "Arachidyl Glucoside", "Sodium Lauroyl Lactylate",
  "Ceramide NP", "Cholesterol", "Carbomer", "Xanthan Gum", "Beta Glucan", "Cocamidopropyl Betaine", "Ozokerite",
  "Methyl Glucose Sesquistearate", "Shea Butter Ethyl Esters", "Peg Fruit", "Benzyl Alcohol",
]) fam(name, []);

/* --- splitting a pasted label --- */
function names(t) { return LC.tokenize(t).map((x) => x.raw); }
assert.deepStrictEqual(names("Ingredients: Water, 1,2-Hexanediol, Glycerin."), ["Water", "1,2-Hexanediol", "Glycerin"]); n++;
assert.deepStrictEqual(names("Aqua (Water, Eau), Fragrance (Parfum), Dimethicone"), ["Aqua (Water, Eau)", "Fragrance (Parfum)", "Dimethicone"]); n++;
assert.deepStrictEqual(names("INGREDIENTS:\nWater\nGlycerin\n• Shea Butter"), ["Water", "Glycerin", "Shea Butter"]); n++;
assert.deepStrictEqual(names("Water; Glycerin; FD&C Red No. 40"), ["Water", "Glycerin", "FD&C Red No. 40"]); n++;
assert.deepStrictEqual(names("Active Ingredient: Dimethicone 1.3%. Inactive Ingredients: Water, Glycerin"), ["Dimethicone 1.3%", "Water", "Glycerin"]); n++;
assert.deepStrictEqual(names("Water, Glycerin, May contain: CI 77891, CI 19140"), ["Water", "Glycerin", "CI 77891", "CI 19140"]); n++;
assert.deepStrictEqual(names("  ,, \n "), []); n++;

/* --- our own creams: N° 333 must come back clean; Crème Calme only shows its disclosed phenoxyethanol --- */
const decl = (slug) => creams[slug].order.flatMap((id) => ingredients[id].decl).join(", ");
const r333 = LC.analyze(decl("creme-essentielle-333"));
assert.strictEqual(r333.flagged, 0, "N° 333 should not be flagged: " + JSON.stringify(r333.families)); n++;
const rCalme = LC.analyze(decl("la-creme-calme"));
assert.deepStrictEqual(rCalme.families, [{ key: "parabens", found: ["Phenoxyethanol"] }], "Crème Calme: " + JSON.stringify(rCalme.families)); n++;
assert.strictEqual(r333.total, creams["creme-essentielle-333"].order.flatMap((id) => ingredients[id].decl).length, "N° 333 token count"); n++;

/* --- the made-up typical label --- */
const rt = LC.analyze(checker.typical);
const typicalFams = rt.families.map((f) => f.key);
assert.deepStrictEqual(typicalFams, ["silicones", "peg", "mineraloil", "fragrance", "allergens", "parabens", "formaldehyde", "edta"]); n++;
assert.strictEqual(rt.flagged, 12); n++;
assert.strictEqual(rt.total, 20); n++;

console.log(`lotion checker: ${n} checks passed`);
module.exports = { typical: { flagged: rt.flagged, families: typicalFams.length, total: rt.total } };
