/*
 * TRISÈVE — common cosmetic ingredient names (INCI), for the lotion checker's photo reader.
 * When the camera misreads a word ("G1ycerin", "Propyiene Glycoi"), lc-scan.js corrects it to the
 * closest name here. It never changes the numbers in a name (PEG-40 stays PEG-40).
 * build.js adds the names from our own formulas and writes the combined list to /lc-dict.json.
 *
 * Spelling matters: a typo here would be "corrected" into the label. Use the INCI spelling.
 * Near neighbours of flagged names (Farnesene next to Farnesol, Polydecene next to Polybutene)
 * belong here too, so a real ingredient is never pulled into a flagged one.
 */
module.exports = [
  /* water, humectants, solvents */
  "Water", "Aqua", "Eau", "Aqua (Water)", "Water (Aqua)", "Aqua/Water/Eau", "Water/Aqua/Eau",
  "Glycerin", "Glycerine", "Diglycerin", "Polyglycerin-3", "Glycereth-26", "Sorbitol", "Betaine", "Sodium PCA", "Urea",
  "Hydroxyethyl Urea", "Sodium Lactate", "Lactic Acid", "Trehalose", "Panthenol", "Honey", "Mel", "Glucose", "Sucrose",
  "Fructose", "Xylitol", "Erythritol", "Inositol", "Saccharide Isomerate", "Glyceryl Glucoside", "Maltodextrin", "Dextrin",
  "Butylene Glycol", "Propylene Glycol", "Pentylene Glycol", "Hexylene Glycol", "Caprylyl Glycol", "Dipropylene Glycol",
  "Propanediol", "Methylpropanediol", "Isopentyldiol", "1,2-Hexanediol", "Ethylhexylglycerin", "Alcohol", "Alcohol Denat.",
  "Isopropyl Alcohol", "Dimethyl Isosorbide",
  "Sodium Hyaluronate", "Hyaluronic Acid", "Hydrolyzed Hyaluronic Acid", "Sodium Hyaluronate Crosspolymer",
  "Sodium Acetylated Hyaluronate", "Polyglutamic Acid", "Sodium Polyglutamate",
  "Aloe Barbadensis Leaf Juice", "Aloe Barbadensis Leaf Extract", "Aloe Barbadensis (Aloe Vera) Leaf Juice",

  /* emollients, esters, fatty alcohols, fatty acids */
  "Caprylic/Capric Triglyceride", "Coco-Caprylate", "Coco-Caprylate/Caprate", "Cetearyl Alcohol", "Cetyl Alcohol",
  "Stearyl Alcohol", "Behenyl Alcohol", "Arachidyl Alcohol", "Myristyl Alcohol", "Cetyl Esters", "Cetyl Palmitate",
  "Myristyl Myristate", "Isopropyl Myristate", "Isopropyl Palmitate", "Isopropyl Isostearate", "Ethylhexyl Palmitate",
  "Ethylhexyl Stearate", "Ethylhexyl Isononanoate", "Isononyl Isononanoate", "Cetearyl Ethylhexanoate",
  "Cetyl Ethylhexanoate", "Cetearyl Isononanoate", "C12-15 Alkyl Benzoate", "C13-15 Alkane", "C15-19 Alkane",
  "C9-12 Alkane", "Undecane", "Tridecane", "Dicaprylyl Carbonate", "Dicaprylyl Ether", "Diisopropyl Adipate",
  "Dibutyl Adipate", "Diisopropyl Sebacate", "Diethylhexyl Carbonate", "Propanediol Dicaprylate",
  "Propylene Glycol Dicaprylate/Dicaprate", "Triethylhexanoin", "Isostearyl Isostearate", "Octyldodecanol",
  "Hexyldecanol", "Neopentyl Glycol Diheptanoate", "Isoamyl Laurate", "Isoamyl Cocoate", "Heptyl Undecylenate",
  "Glyceryl Caprylate", "Glyceryl Undecylenate", "Squalane", "Squalene", "Hemisqualane", "Farnesene",
  "Hydrogenated Polydecene", "Polydecene", "Polyhydroxystearic Acid",
  "Stearic Acid", "Palmitic Acid", "Myristic Acid", "Lauric Acid", "Behenic Acid", "Isostearic Acid", "Oleic Acid",
  "Linoleic Acid", "Lanolin", "Lanolin Alcohol", "Lanolin Oil",

  /* mineral oil family (flagged) and the waxes next to it */
  "Mineral Oil", "Paraffinum Liquidum", "Paraffinum Liquidum (Mineral Oil)", "Mineral Oil (Paraffinum Liquidum)",
  "Petrolatum", "Paraffin", "Microcrystalline Wax", "Cera Microcristallina", "C13-14 Isoparaffin", "Isohexadecane",
  "Isododecane", "Isoeicosane", "Polyisobutene", "Hydrogenated Polyisobutene", "Polybutene", "Ozokerite", "Ceresin",
  "Synthetic Wax", "Cera Alba", "Beeswax", "Cera Alba (Beeswax)", "Copernicia Cerifera Cera",
  "Copernicia Cerifera (Carnauba) Wax", "Euphorbia Cerifera Cera", "Euphorbia Cerifera (Candelilla) Wax", "Candelilla Cera",
  "Rhus Verniciflua Peel Wax",

  /* plant oils and butters */
  "Simmondsia Chinensis Seed Oil", "Simmondsia Chinensis (Jojoba) Seed Oil", "Butyrospermum Parkii Butter",
  "Butyrospermum Parkii (Shea) Butter", "Shea Butter", "Theobroma Cacao Seed Butter", "Theobroma Cacao (Cocoa) Seed Butter",
  "Cocos Nucifera Oil", "Cocos Nucifera (Coconut) Oil", "Prunus Amygdalus Dulcis Oil",
  "Prunus Amygdalus Dulcis (Sweet Almond) Oil", "Helianthus Annuus Seed Oil", "Helianthus Annuus (Sunflower) Seed Oil",
  "Olea Europaea Fruit Oil", "Olea Europaea (Olive) Fruit Oil", "Olea Europaea (Olive) Oil Unsaponifiables",
  "Argania Spinosa Kernel Oil", "Persea Gratissima Oil", "Persea Gratissima (Avocado) Oil", "Rosa Canina Fruit Oil",
  "Rosa Rubiginosa Seed Oil", "Ricinus Communis Seed Oil", "Ricinus Communis (Castor) Seed Oil",
  "Macadamia Ternifolia Seed Oil", "Macadamia Integrifolia Seed Oil", "Vitis Vinifera Seed Oil",
  "Vitis Vinifera (Grape) Seed Oil", "Oenothera Biennis Oil", "Oenothera Biennis (Evening Primrose) Oil",
  "Limnanthes Alba Seed Oil", "Carthamus Tinctorius Seed Oil", "Glycine Soja Oil", "Glycine Soja (Soybean) Oil",
  "Sesamum Indicum Seed Oil", "Mangifera Indica Seed Butter", "Mangifera Indica (Mango) Seed Butter",
  "Elaeis Guineensis Oil", "Elaeis Guineensis (Palm) Oil", "Camellia Oleifera Seed Oil", "Oryza Sativa Bran Oil",
  "Hydrogenated Vegetable Oil", "Hydrogenated Castor Oil", "Hydrogenated Olive Oil", "Hydrogenated Coconut Oil",
  "Tocopherol", "Tocopheryl Acetate", "Retinol", "Retinyl Palmitate",

  /* emulsifiers */
  "Glyceryl Stearate", "Glyceryl Stearate SE", "Glyceryl Stearate Citrate", "Glyceryl Oleate", "Glyceryl Behenate",
  "Glyceryl Dibehenate", "PEG-100 Stearate", "PEG-40 Stearate", "PEG-20 Stearate", "PEG-2 Stearate",
  "PEG-40 Hydrogenated Castor Oil", "PEG-60 Hydrogenated Castor Oil", "PEG-7 Glyceryl Cocoate",
  "PEG-6 Caprylic/Capric Glycerides", "PEG-8", "PEG-20 Methyl Glucose Sesquistearate", "PEG-30 Dipolyhydroxystearate",
  "PEG-150 Distearate", "PEG-75 Lanolin", "Ceteareth-20", "Ceteareth-12", "Ceteareth-25", "Steareth-2", "Steareth-20",
  "Steareth-21", "Ceteth-20", "Laureth-4", "Laureth-7", "Laureth-23", "Polysorbate 20", "Polysorbate 60", "Polysorbate 80",
  "Sorbitan Stearate", "Sorbitan Olivate", "Sorbitan Oleate", "Sorbitan Sesquioleate", "Sorbitan Isostearate",
  "Sorbitan Laurate", "Cetearyl Olivate", "Cetearyl Glucoside", "Coco-Glucoside", "Lauryl Glucoside", "Decyl Glucoside",
  "Arachidyl Glucoside", "Methyl Glucose Sesquistearate", "Polyglyceryl-3 Methylglucose Distearate",
  "Polyglyceryl-6 Distearate", "Polyglyceryl-4 Oleate", "Polyglyceryl-2 Dipolyhydroxystearate",
  "Polyglyceryl-3 Diisostearate", "Lecithin", "Hydrogenated Lecithin", "Sodium Stearoyl Glutamate",
  "Potassium Cetyl Phosphate", "Cetyl Phosphate", "Sodium Cetearyl Sulfate", "Sucrose Stearate", "Sucrose Cocoate",
  "Inulin Lauryl Carbamate", "Sodium Stearate",

  /* pH adjusters, salts */
  "Triethanolamine", "Aminomethyl Propanol", "Sodium Hydroxide", "Potassium Hydroxide", "Tromethamine", "Arginine",
  "Citric Acid", "Sodium Citrate", "Sodium Chloride", "Magnesium Sulfate",

  /* thickeners, powders, film formers */
  "Carbomer", "Sodium Carbomer", "Acrylates/C10-30 Alkyl Acrylate Crosspolymer", "Acrylates Copolymer",
  "Sodium Acrylates Copolymer", "Sodium Polyacrylate", "Polyacrylate-13", "Polyacrylamide",
  "Ammonium Acryloyldimethyltaurate/VP Copolymer", "Hydroxyethyl Acrylate/Sodium Acryloyldimethyl Taurate Copolymer",
  "Sodium Acrylate/Sodium Acryloyldimethyl Taurate Copolymer", "Polyacrylate Crosspolymer-6", "Xanthan Gum",
  "Sclerotium Gum", "Gellan Gum", "Cyamopsis Tetragonoloba (Guar) Gum", "Guar Gum", "Cellulose Gum",
  "Hydroxyethylcellulose", "Hydroxypropyl Methylcellulose", "Microcrystalline Cellulose", "Cellulose", "Carrageenan",
  "Agar", "Algin", "Hydroxypropyl Starch Phosphate", "Aluminum Starch Octenylsuccinate", "Tapioca Starch",
  "Zea Mays Starch", "Zea Mays (Corn) Starch", "Silica", "Hydrated Silica", "Silica Dimethyl Silylate",
  "Magnesium Aluminum Silicate", "Sodium Magnesium Silicate", "Bentonite", "Kaolin", "Talc", "Mica",
  "Disteardimonium Hectorite", "Stearalkonium Hectorite", "Nylon-12", "Boron Nitride", "Polymethyl Methacrylate",
  "Lauroyl Lysine", "VP/Eicosene Copolymer", "PVP",

  /* silicones (flagged) */
  "Dimethicone", "Cyclopentasiloxane", "Cyclohexasiloxane", "Cyclotetrasiloxane", "Cyclomethicone", "Dimethiconol",
  "Amodimethicone", "Phenyl Trimethicone", "Trimethylsiloxysilicate", "Dimethicone Crosspolymer",
  "Dimethicone/Vinyl Dimethicone Crosspolymer", "Cetyl Dimethicone", "Caprylyl Methicone", "Stearyl Dimethicone",
  "Methicone", "Trisiloxane", "Disiloxane", "Methyl Trimethicone", "Polysilicone-11", "Polymethylsilsesquioxane",
  "PEG-10 Dimethicone", "PEG-12 Dimethicone", "PEG/PPG-18/18 Dimethicone",
  "Lauryl PEG-9 Polydimethylsiloxyethyl Dimethicone", "Cetyl PEG/PPG-10/1 Dimethicone",
  "Bis-PEG-18 Methyl Ether Dimethyl Silane", "Dimethicone/PEG-10/15 Crosspolymer",
  "Diphenylsiloxy Phenyl Trimethicone", "Behenoxy Dimethicone",

  /* preservatives */
  "Phenoxyethanol", "Methylparaben", "Ethylparaben", "Propylparaben", "Butylparaben", "Isobutylparaben",
  "Isopropylparaben", "Benzyl Alcohol", "Sodium Benzoate", "Potassium Sorbate", "Benzoic Acid", "Sorbic Acid",
  "Dehydroacetic Acid", "Sodium Dehydroacetate", "Chlorphenesin", "DMDM Hydantoin", "Imidazolidinyl Urea",
  "Diazolidinyl Urea", "Quaternium-15", "Methylisothiazolinone", "Methylchloroisothiazolinone", "Benzisothiazolinone",
  "Iodopropynyl Butylcarbamate", "Sodium Hydroxymethylglycinate", "2-Bromo-2-Nitropropane-1,3-Diol",
  "Caprylhydroxamic Acid", "Hydroxyacetophenone", "Phenethyl Alcohol", "Phenylpropanol", "Sodium Levulinate",
  "Sodium Anisate", "Levulinic Acid", "p-Anisic Acid", "Gluconolactone", "Sodium Gluconate", "Calcium Gluconate",
  "Leuconostoc/Radish Root Ferment Filtrate", "Lactobacillus Ferment", "Polyaminopropyl Biguanide",
  "Benzalkonium Chloride", "Benzethonium Chloride", "Chloroxylenol", "Triclosan",

  /* chelators */
  "Disodium EDTA", "Tetrasodium EDTA", "Trisodium EDTA", "Calcium Disodium EDTA",
  "Trisodium Ethylenediamine Disuccinate", "Sodium Phytate", "Phytic Acid", "Tetrasodium Glutamate Diacetate",
  "Pentasodium Pentetate", "Etidronic Acid", "Tetrasodium Etidronate",

  /* antioxidants */
  "BHT", "BHA", "Butylated Hydroxytoluene", "Butylated Hydroxyanisole", "Ascorbyl Palmitate", "Propyl Gallate",
  "Pentaerythrityl Tetra-di-t-butyl Hydroxyhydrocinnamate", "Rosmarinus Officinalis Leaf Extract",
  "Rosmarinus Officinalis (Rosemary) Leaf Extract",

  /* actives, extracts, proteins */
  "Niacinamide", "Allantoin", "Bisabolol", "Ceramide NP", "Ceramide AP", "Ceramide EOP", "Ceramide NG", "Ceramide NS",
  "Ceramide AS", "Ceramide EOS", "Ceramide 1", "Ceramide 3", "Ceramide 6 II", "Phytosphingosine", "Cholesterol",
  "Sodium Lauroyl Lactylate", "Adenosine", "Ascorbic Acid", "Sodium Ascorbyl Phosphate", "Magnesium Ascorbyl Phosphate",
  "Ascorbyl Glucoside", "3-O-Ethyl Ascorbic Acid", "Tetrahexyldecyl Ascorbate", "Salicylic Acid", "Glycolic Acid",
  "Mandelic Acid", "Azelaic Acid", "Tranexamic Acid", "Alpha-Arbutin", "Arbutin", "Kojic Acid", "Ferulic Acid",
  "Resveratrol", "Ubiquinone", "Bakuchiol", "Caffeine", "Ectoin", "Beta-Glucan", "Colloidal Oatmeal",
  "Avena Sativa Kernel Flour", "Avena Sativa (Oat) Kernel Flour", "Avena Sativa (Oat) Kernel Extract",
  "Centella Asiatica Extract", "Centella Asiatica Leaf Extract", "Madecassoside", "Asiaticoside", "Asiatic Acid",
  "Madecassic Acid", "Glycyrrhiza Glabra Root Extract", "Glycyrrhiza Glabra (Licorice) Root Extract",
  "Dipotassium Glycyrrhizate", "Camellia Sinensis Leaf Extract", "Chamomilla Recutita Flower Extract",
  "Chamomilla Recutita (Matricaria) Flower Extract", "Calendula Officinalis Flower Extract",
  "Hamamelis Virginiana Water", "Hamamelis Virginiana (Witch Hazel) Water", "Hamamelis Virginiana Leaf Extract",
  "Cucumis Sativus Fruit Extract", "Cucumis Sativus (Cucumber) Fruit Extract", "Panax Ginseng Root Extract",
  "Ginkgo Biloba Leaf Extract", "Vanilla Planifolia Fruit Extract", "Rosa Damascena Flower Water",
  "Hydrolyzed Collagen", "Hydrolyzed Wheat Protein", "Hydrolyzed Silk", "Hydrolyzed Soy Protein", "Silk Amino Acids",
  "Snail Secretion Filtrate", "Palmitoyl Tripeptide-1", "Palmitoyl Tetrapeptide-7", "Palmitoyl Pentapeptide-4",
  "Palmitoyl Tripeptide-5", "Acetyl Hexapeptide-8", "Copper Tripeptide-1", "Glutathione", "Zinc Oxide",
  "Titanium Dioxide", "Iron Oxides", "Zinc PCA", "Zinc Gluconate", "Lactobionic Acid",

  /* fragrance, essential oils, allergens (flagged) */
  "Fragrance", "Parfum", "Perfume", "Aroma", "Fragrance (Parfum)", "Parfum (Fragrance)", "Limonene", "Linalool",
  "Citronellol", "Geraniol", "Citral", "Eugenol", "Isoeugenol", "Coumarin", "Farnesol", "Benzyl Benzoate",
  "Benzyl Salicylate", "Benzyl Cinnamate", "Hexyl Cinnamal", "Cinnamal", "Cinnamyl Alcohol", "Amyl Cinnamal",
  "Amylcinnamyl Alcohol", "Anise Alcohol", "Hydroxycitronellal", "Alpha-Isomethyl Ionone",
  "Butylphenyl Methylpropional", "Evernia Prunastri Extract", "Evernia Furfuracea Extract",
  "Hydroxyisohexyl 3-Cyclohexene Carboxaldehyde", "Lavandula Angustifolia Oil", "Lavandula Angustifolia (Lavender) Oil",
  "Citrus Aurantium Dulcis Peel Oil", "Citrus Aurantium Dulcis (Orange) Peel Oil", "Citrus Limon Peel Oil",
  "Citrus Limon (Lemon) Peel Oil", "Mentha Piperita Oil", "Mentha Piperita (Peppermint) Oil",
  "Eucalyptus Globulus Leaf Oil", "Melaleuca Alternifolia Leaf Oil", "Melaleuca Alternifolia (Tea Tree) Leaf Oil",
  "Rosa Damascena Flower Oil", "Pelargonium Graveolens Oil", "Cananga Odorata Flower Oil",

  /* colours */
  "Red 40", "Red 33", "Red 4", "Yellow 5", "Yellow 6", "Blue 1", "Green 3", "FD&C Red No. 40", "FD&C Yellow No. 5",
  "FD&C Yellow No. 6", "FD&C Blue No. 1", "D&C Red No. 33", "D&C Green No. 5", "D&C Violet No. 2",

  /* sunscreen filters */
  "Avobenzone", "Octinoxate", "Octisalate", "Octocrylene", "Homosalate", "Oxybenzone", "Ethylhexyl Methoxycinnamate",
  "Ethylhexyl Salicylate", "Butyl Methoxydibenzoylmethane", "Bis-Ethylhexyloxyphenol Methoxyphenyl Triazine",
  "Ethylhexyl Triazone", "Diethylamino Hydroxybenzoyl Hexyl Benzoate",
  "Methylene Bis-Benzotriazolyl Tetramethylbutylphenol", "Phenylbenzimidazole Sulfonic Acid", "Benzophenone-3",
  "Benzophenone-4", "Polysilicone-15",

  /* conditioning agents and cleansers that turn up in lotions */
  "Behentrimonium Chloride", "Behentrimonium Methosulfate", "Cetrimonium Chloride", "Polyquaternium-10",
  "Polyquaternium-7", "Polyquaternium-51", "Guar Hydroxypropyltrimonium Chloride", "Stearamidopropyl Dimethylamine",
  "Distearyldimonium Chloride", "Cocamidopropyl Betaine", "Sodium Laureth Sulfate", "Sodium Lauryl Sulfate",
  "Sodium Cocoyl Isethionate", "Sodium Lauroyl Sarcosinate", "Disodium Laureth Sulfosuccinate",
  "Sodium Methyl Cocoyl Taurate", "Cocamide MEA", "Glycol Distearate", "Glycol Stearate", "Sodium Cocoyl Glutamate",
  "Disodium Cocoyl Glutamate",
];
