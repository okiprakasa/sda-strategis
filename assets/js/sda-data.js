/* =========================================================
   Data inti: komoditas, peraturan, pohon kode HS (BTKI 2022),
   36 baris lampiran Permendag 15, 16, 17 Tahun 2026, dan
   analisis klasifikasi per pos tarif.
   Semua teks uraian pos tarif diambil dari BTKI 2022 (PMK 26/2022).
   ========================================================= */
(function () {
  "use strict";
  const S = (window.SDA = window.SDA || {});

  /* ---------------- komoditas ---------------- */
  S.kom = {
    batubara: {
      name: "Batubara", reg: "pmd15", bab: ["27"], page: "bab27", alur: "pmd15",
      short: "Batu bara, lignit, dan gambut (Bab 27)",
      what: "Bahan bakar padat dari tumbuhan purba yang terkubur jutaan tahun. Makin tua dan makin dalam, makin tinggi kandungan karbon dan nilai kalornya: gambut → lignit → batubara sub-bituminus → bituminus → antrasit.",
      dok: "Eksportir Terdaftar (ET) Batubara + Laporan Surveyor (LS)"
    },
    sawit: {
      name: "Kelapa sawit", reg: "pmd16", bab: ["15", "23"], page: "bab15", alur: "pmd16",
      short: "CPO, RBDPO, olein, minyak jelantah, residu (Bab 15 & 23)",
      what: "Minyak dari daging buah sawit beserta beberapa produk turunannya. Yang diatur hanya lima kelompok: CPO, RBDPO, RBDPL (olein), UCO (jelantah), dan Residu (POME oil, HAPOR, EFB oil).",
      dok: "Persetujuan Ekspor (PE) berbasis Hak Ekspor"
    },
    besi: {
      name: "Paduan besi", reg: "pmd17", bab: ["72"], page: "bab72", alur: "pmd17",
      short: "Fero-alloy: FeNi, FeMn, SiMn, FeCr, dan lainnya (Bab 72)",
      what: "Logam campuran besi dengan unsur lain dalam kadar tinggi (nikel, mangan, kromium, silikon, dll.). Dipakai sebagai bahan tambahan saat membuat baja, misalnya baja tahan karat.",
      dok: "Laporan Surveyor (Lampiran I) atau Surat Keterangan dari BUMN Ekspor (Lampiran II)"
    }
  };

  /* ---------------- peraturan ---------------- */
  S.regs = {
    pp24: { short: "PP 24/2026", name: "Peraturan Pemerintah Nomor 24 Tahun 2026 tentang Tata Kelola Ekspor Komoditas Sumber Daya Alam Strategis", tgl: "Ditetapkan & diundangkan 20 Mei 2026 (LN 2026 No. 58); berlaku 1 Juni 2026", page: "sda" },
    pmd15: { short: "Permendag 15/2026", name: "Peraturan Menteri Perdagangan Nomor 15 Tahun 2026 tentang Kebijakan dan Pengaturan Ekspor Komoditas SDA Strategis Batubara", tgl: "Ditetapkan 29 Mei 2026; berlaku 1 Juni 2026", page: "pmd15", kom: "batubara" },
    pmd16: { short: "Permendag 16/2026", name: "Peraturan Menteri Perdagangan Nomor 16 Tahun 2026 tentang Kebijakan dan Pengaturan Ekspor Komoditas SDA Strategis Kelapa Sawit", tgl: "Ditetapkan 29 Mei 2026; berlaku 1 Juni 2026", page: "pmd16", kom: "sawit" },
    pmd17: { short: "Permendag 17/2026", name: "Peraturan Menteri Perdagangan Nomor 17 Tahun 2026 tentang Kebijakan dan Pengaturan Ekspor Komoditas SDA Strategis Paduan Besi", tgl: "Ditetapkan 29 Mei 2026; berlaku 1 Juni 2026", page: "pmd17", kom: "besi" }
  };

  /* ---------------- dokumen perizinan ---------------- */
  S.dokType = {
    ET: { name: "Eksportir Terdaftar", d: "Bukti pendaftaran eksportir (Perizinan Berusaha di bidang ekspor). Untuk batubara: ET Batubara, berlaku sampai 3 tahun untuk BUMN Ekspor." },
    PE: { name: "Persetujuan Ekspor", d: "Izin dari Menteri Perdagangan untuk satu kali pemberitahuan pabean ekspor, dengan jumlah, pos tarif, pelabuhan muat, dan negara tujuan tertentu. Berlaku 6 bulan (PE Program MGR)." },
    LS: { name: "Laporan Surveyor", d: "Hasil pemeriksaan teknis barang oleh surveyor yang ditetapkan Menteri, dikirim lewat INATRADE ke SINSW. Wajib dilampirkan pada pemberitahuan pabean ekspor." },
    SUKET: { name: "Surat Keterangan", d: "Paduan besi Lampiran II: surat keterangan berdasarkan konfirmasi dari BUMN Ekspor bagi eksportir selain BUMN Ekspor (mulai 1 Januari 2027). Tidak terikat satu transaksi." },
    BUMN: { name: "Hanya lewat BUMN Ekspor", d: "Ekspor dilakukan oleh atau melalui BUMN Ekspor (PT Danantara Sumberdaya Indonesia), sesuai PP 24/2026." }
  };

  /* ---------------- bagian & bab ---------------- */
  S.sections = {
    III: { id: "Lemak dan minyak hewani, nabati atau mikroba serta produk disosiasinya; lemak olahan yang dapat dimakan; malam hewani atau malam nabati", en: "Animal, vegetable or microbial fats and oils and their cleavage products; prepared edible fats; animal or vegetable waxes", wco: "03" },
    IV: { id: "Bahan makanan olahan; minuman, alkohol dan cuka; tembakau dan pengganti tembakau dipabrikasi; produk mengandung nikotin", en: "Prepared foodstuffs; beverages, spirits and vinegar; tobacco and manufactured tobacco substitutes; nicotine products", wco: "04" },
    V: { id: "Produk mineral", en: "Mineral products", wco: "05" },
    XV: { id: "Logam tidak mulia dan barang dari logam tidak mulia", en: "Base metals and articles of base metal", wco: "15" }
  };
  S.chapters = {
    "15": { sec: "III", id: "Lemak dan minyak hewani, nabati atau mikroba serta produk disosiasinya; lemak olahan yang dapat dimakan; malam hewani atau malam nabati", en: "Animal, vegetable or microbial fats and oils and their cleavage products; prepared edible fats; animal or vegetable waxes", kom: "sawit" },
    "23": { sec: "IV", id: "Residu dan sisa dari industri makanan; makanan hewan olahan", en: "Residues and waste from the food industries; prepared animal fodder", kom: "sawit" },
    "27": { sec: "V", id: "Bahan bakar mineral, minyak mineral dan produk sulingannya; zat mengandung bitumen; malam mineral", en: "Mineral fuels, mineral oils and products of their distillation; bituminous substances; mineral waxes", kom: "batubara" },
    "72": { sec: "XV", id: "Besi dan baja", en: "Iron and steel", kom: "besi" }
  };

  /* ---------------- pohon kode (BTKI 2022) ----------------
     [kode, tingkat, uraian ID, uraian EN, tanda]
     tingkat: 1 pos (4 digit), 2 grup tanpa nomor / subpos, 3 & 4 lebih dalam
     kode kosong ("") = baris berjudul tanpa nomor (bertanda strip)
     tanda: "in" seluruhnya diatur, "ex" sebagian diatur, "out" tidak diatur (pembanding)  */
  S.tree = {
    "27": [
      ["27.01", 1, "Batu bara; briket, ovoid dan bahan bakar padat semacam itu dibuat dari batu bara.", "Coal; briquettes, ovoids and similar solid fuels manufactured from coal."],
      ["", 2, "- Batu bara, dihancurkan maupun tidak, tetapi tidak diaglomerasi :", "- Coal, whether or not pulverised, but not agglomerated :"],
      ["2701.11.00", 3, "- - Antrasit", "- - Anthracite", "in"],
      ["2701.12", 3, "- - Batu bara bitumen :", "- - Bituminous coal :"],
      ["2701.12.10", 4, "- - - Batu bara bahan bakar", "- - - Coking coal", "in"],
      ["2701.12.90", 4, "- - - Lain-lain", "- - - Other", "in"],
      ["2701.19.00", 3, "- - Batu bara lainnya", "- - Other coal", "in"],
      ["2701.20.00", 2, "- Briket, ovoid dan bahan bakar padat semacam itu dibuat dari batu bara", "- Briquettes, ovoids and similar solid fuels manufactured from coal", "out"],
      ["27.02", 1, "Lignit, diaglomerasi maupun tidak, tidak termasuk jet.", "Lignite, whether or not agglomerated, excluding jet."],
      ["2702.10.00", 2, "- Lignit, dihancurkan maupun tidak, tetapi tidak diaglomerasi", "- Lignite, whether or not pulverised, but not agglomerated", "in"],
      ["2702.20.00", 2, "- Lignit diaglomerasi", "- Agglomerated lignite", "in"],
      ["27.03", 1, "Gambut (termasuk serasah gambut), diaglomerasi maupun tidak.", "Peat (including peat litter), whether or not agglomerated."],
      ["2703.00.10", 2, "- Gambut, dipadatkan menjadi bentuk bal maupun tidak, tetapi tidak diaglomerasi", "- Peat, whether or not compressed into bales, but not agglomerated", "in"],
      ["2703.00.20", 2, "- Gambut diaglomerasi", "- Agglomerated peat", "in"],
      ["27.04", 1, "Kokas dan semi-kokas dari batu bara, dari lignit atau dari gambut, diaglomerasi maupun tidak; retort karbon.", "Coke and semi-coke of coal, of lignite or of peat, whether or not agglomerated; retort carbon."],
      ["2704.00.10", 2, "- Kokas dan semi kokas dari batu bara", "- Coke and semi-coke of coal", "out"],
      ["2704.00.20", 2, "- Kokas dan semi kokas dari lignit atau dari gambut", "- Coke and semi-coke of lignite or of peat", "out"],
      ["2704.00.30", 2, "- Retort carbon", "- Retort carbon", "out"]
    ],
    "15": [
      ["15.11", 1, "Minyak kelapa sawit dan fraksinya, dimurnikan maupun tidak, tetapi tidak dimodifikasi secara kimia.", "Palm oil and its fractions, whether or not refined, but not chemically modified."],
      ["1511.10.00", 2, "- Minyak mentah", "- Crude oil", "in"],
      ["1511.90", 2, "- Lain-lain :", "- Other :"],
      ["1511.90.20", 3, "- - Minyak dimurnikan", "- - Refined oil", "ex"],
      ["", 3, "- - Fraksi dari minyak dimurnikan :", "- - Fractions of refined oil :"],
      ["", 4, "- - - Fraksi padat :", "- - - Solid fractions :"],
      ["1511.90.31", 5, "- - - - Dengan nilai iodine 30 atau lebih, tetapi kurang dari 40", "- - - - With iodine value 30 or more, but less than 40", "out"],
      ["1511.90.32", 5, "- - - - Lain-lain", "- - - - Other", "out"],
      ["", 4, "- - - Fraksi cair :", "- - - Liquid fractions :"],
      ["1511.90.36", 5, "- - - - Dalam kemasan dengan berat bersih tidak melebihi dari 25 kg", "- - - - In packing of a net weight not exceeding 25 kg", "ex"],
      ["1511.90.37", 5, "- - - - Lain-lain, dengan nilai iodine 55 atau lebih, tetapi kurang dari 60", "- - - - Other, with iodine value 55 or more, but less than 60", "ex"],
      ["1511.90.39", 5, "- - - - Lain-lain", "- - - - Other", "ex"],
      ["", 3, "- - Fraksi dari minyak tidak dimurnikan :", "- - Fractions of unrefined oil :"],
      ["1511.90.41", 4, "- - - Fraksi padat", "- - - Solid fractions", "out"],
      ["1511.90.42", 4, "- - - Lain-lain, dalam kemasan dengan berat bersih tidak melebihi dari 25 kg", "- - - Other, with packing of a net weight not exceeding 25 kg", "out"],
      ["1511.90.49", 4, "- - - Lain-lain", "- - - Other", "out"],
      ["15.18", 1, "Lemak dan minyak hewani, nabati atau mikroba serta fraksinya, dipanaskan, dioksidasi, didehidrasi, disulfurisasi, ditiup, dipolimerisasi dengan panas dalam hampa udara atau dalam gas inert atau dimodifikasi secara kimia lainnya, tidak termasuk dari pos 15.16; olahan atau campuran yang tidak dapat dimakan dari lemak atau minyak hewani, nabati atau mikroba atau dari fraksi lemak atau minyak yang berbeda dalam Bab ini, tidak dirinci atau termasuk dalam pos lainnya.", "Animal, vegetable or microbial fats and oils and their fractions, boiled, oxidised, dehydrated, sulphurised, blown, polymerised by heat in vacuum or in inert gas or otherwise chemically modified, excluding those of heading 15.16; inedible mixtures or preparations of animal, vegetable or microbial fats or oils or of fractions of different fats or oils of this Chapter, not elsewhere specified or included."],
      ["", 2, "- Lemak dan minyak hewani, nabati, atau mikroba serta fraksinya, dipanaskan, dioksidasi, … atau dimodifikasi secara kimia lainnya, tidak termasuk dari pos 15.16 :", "- Animal, vegetable or microbial fats and oils and their fractions, boiled, oxidised, … or otherwise chemically modified, excluding those of heading 15.16 :"],
      ["1518.00.12", 3, "- - Lemak dan minyak hewani", "- - Animal fats and oils", "out"],
      ["1518.00.14", 3, "- - Minyak kacang tanah, kacang kedelai, kelapa sawit atau kelapa", "- - Ground-nut, soya-bean, palm or coconut oil", "ex"],
      ["1518.00.15", 3, "- - Minyak biji rami dan fraksinya", "- - Linseed oil and its fractions", "out"],
      ["1518.00.16", 3, "- - Minyak zaitun dan fraksinya", "- - Olive oil and its fractions", "out"],
      ["1518.00.19", 3, "- - Lain-lain", "- - Other", "ex"],
      ["1518.00.20", 2, "- Campuran atau olahan yang tidak dapat dimakan dari lemak atau minyak hewani atau dari fraksi lemak atau minyak hewani yang berbeda", "- Inedible mixtures or preparations of animal fats or oils or of fractions of different animal fats or oils", "out"],
      ["", 2, "- Campuran atau olahan yang tidak dapat dimakan dari lemak atau minyak nabati atau dari fraksi lemak atau minyak nabati yang berbeda :", "- Inedible mixtures or preparations of vegetable fats or oils or of fractions of different vegetable fats or oils :"],
      ["1518.00.32", 3, "- - Dari minyak kelapa sawit atau olein kernel kelapa sawit, dinetralkan, dijernihkan, dan dihilangkan baunya (NBD) atau dimurnikan, dijernihkan, dan dihilangkan baunya (RBD)", "- - Of palm oil or palm kernel olein, neutralised, bleached and deodorised (NBD) or refined, bleached and deodorised (RBD)", "ex"],
      ["1518.00.33", 3, "- - Dari biji rami", "- - Of linseed", "out"],
      ["1518.00.34", 3, "- - Dari buah zaitun", "- - Of olives", "out"],
      ["1518.00.35", 3, "- - Dari kacang tanah", "- - Of ground-nuts", "out"],
      ["1518.00.36", 3, "- - Dari kacang kedelai atau kelapa", "- - Of soya beans or coconuts", "out"],
      ["1518.00.37", 3, "- - Dari biji kapas", "- - Of cotton seeds", "out"],
      ["1518.00.38", 3, "- - Dari buah kelapa sawit atau kernel kelapa sawit, lainnya", "- - Of the fruit of the oil palm or of palm kernels, other", "ex"],
      ["1518.00.39", 3, "- - Lain-lain", "- - Other", "out"],
      ["1518.00.60", 2, "- Olahan atau campuran yang tidak dapat dimakan dari lemak atau minyak hewani atau fraksinya dan lemak atau minyak nabati atau fraksinya", "- Inedible mixtures or preparations of animal fats or oils or of fractions thereof and vegetable fats or oils or fractions thereof", "ex"],
      ["1518.00.90", 2, "- Lain-lain", "- Other", "ex"]
    ],
    "23": [
      ["23.06", 1, "Bungkil dan residu padat lainnya, ditumbuk maupun tidak atau berbentuk pelet, hasil dari ekstraksi lemak atau minyak nabati atau mikroba selain dari pos 23.04 atau 23.05.", "Oil-cake and other solid residues, whether or not ground or in the form of pellets, resulting from the extraction of vegetable or microbial fats or oils, other than those of heading 23.04 or 23.05."],
      ["2306.10.00", 2, "- Dari biji kapas  (… 2306.20 s.d. 2306.50: biji rami, bunga matahari, lobak/colza, kelapa)", "- Of cotton seeds (… linseed, sunflower, rape/colza, coconut)", "out"],
      ["2306.60", 2, "- Dari biji atau kernel kelapa sawit :", "- Of palm nuts or kernels :"],
      ["2306.60.10", 3, "- - Ditumbuk atau dalam bentuk pelet", "- - Ground or in the form of pellets", "out"],
      ["2306.60.90", 3, "- - Lain-lain", "- - Other", "ex"],
      ["2306.90", 2, "- Lain-lain :", "- Other :"],
      ["2306.90.10", 3, "- - Dari jagung", "- - Of maize (corn) germ", "out"],
      ["2306.90.90", 3, "- - Lain-lain", "- - Other", "ex"]
    ],
    "72": [
      ["72.01", 1, "Besi pig dan besi cermin (spiegeleisen) dalam bentuk pig, blok atau bentuk asal lainnya.", "Pig iron and spiegeleisen in pigs, blocks or other primary forms."],
      ["7201.10.00", 2, "- Besi pig bukan paduan mengandung fosfor 0,5 % atau kurang menurut beratnya", "- Non-alloy pig iron containing by weight 0.5 % or less of phosphorus", "out"],
      ["7201.20.00", 2, "- Besi pig bukan paduan mengandung fosfor lebih dari 0,5 % menurut beratnya", "- Non-alloy pig iron containing by weight more than 0.5 % of phosphorus", "out"],
      ["7201.50.00", 2, "- Besi pig paduan; besi cermin (spiegeleisen)", "- Alloy pig iron; spiegeleisen", "out"],
      ["72.02", 1, "Paduan fero.", "Ferro-alloys."],
      ["", 2, "- Fero-mangan :", "- Ferro-manganese :"],
      ["7202.11.00", 3, "- - Mengandung karbon lebih dari 2 % menurut beratnya", "- - Containing by weight more than 2 % of carbon", "ex"],
      ["7202.19.00", 3, "- - Lain-lain", "- - Other", "ex"],
      ["", 2, "- Fero-silikon :", "- Ferro-silicon :"],
      ["7202.21.00", 3, "- - Mengandung silikon lebih dari 55 % menurut beratnya", "- - Containing by weight more than 55 % of silicon", "out"],
      ["7202.29.00", 3, "- - Lain-lain", "- - Other", "ex"],
      ["7202.30.00", 2, "- Fero-silikon-mangan", "- Ferro-silico-manganese", "ex"],
      ["", 2, "- Fero-kromium :", "- Ferro-chromium :"],
      ["7202.41.00", 3, "- - Mengandung karbon lebih dari 4 % menurut beratnya", "- - Containing by weight more than 4 % of carbon", "ex"],
      ["7202.49.00", 3, "- - Lain-lain", "- - Other", "ex"],
      ["7202.50.00", 2, "- Fero-silikon-kromium", "- Ferro-silico-chromium", "in"],
      ["7202.60.00", 2, "- Fero-nikel", "- Ferro-nickel", "ex"],
      ["7202.70.00", 2, "- Fero-molibdenum", "- Ferro-molybdenum", "ex"],
      ["7202.80.00", 2, "- Fero-tungsten dan fero-silikon-tungsten", "- Ferro-tungsten and ferro-silico-tungsten", "ex"],
      ["", 2, "- Lain-lain :", "- Other :"],
      ["7202.91.00", 3, "- - Fero-titanium dan fero-silikon-titanium", "- - Ferro-titanium and ferro-silico-titanium", "ex"],
      ["7202.92.00", 3, "- - Fero-vanadium", "- - Ferro-vanadium", "ex"],
      ["7202.93.00", 3, "- - Fero-niobium", "- - Ferro-niobium", "in"],
      ["7202.99.00", 3, "- - Lain-lain", "- - Other", "in"],
      ["72.03", 1, "Produk fero diperoleh dengan reduksi langsung dari bijih besi dan produk besi spons lainnya, dalam bentuk bongkah, pelet atau semacamnya; besi yang mempunyai kemurnian sekurang-kurangnya 99,94 % menurut beratnya, dalam bentuk bongkah, pelet atau semacamnya.", "Ferrous products obtained by direct reduction of iron ore and other spongy ferrous products, in lumps, pellets or similar forms; iron having a minimum purity by weight of 99.94 %, in lumps, pellets or similar forms."],
      ["7203.10.00", 2, "- Produk besi yang diperoleh dengan reduksi langsung dari bijih besi", "- Ferrous products obtained by direct reduction of iron ore", "out"],
      ["7203.90.00", 2, "- Lain-lain", "- Other", "out"]
    ]
  };

  /* ---------------- 36 baris lampiran ----------------
     k: komoditas, no: nomor baris di lampiran, hs: pos tarif, ex: bertanda "ex",
     u: uraian barang di lampiran, dok: dokumen, lamp: lampiran ke-, jenis/pe/sat: khusus sawit */
  const PE_SAWIT = (k) => [`PE ${k} untuk Program MGR`, "PE Produk Turunan Kelapa Sawit untuk Program Percepatan"];
  S.rows = [
    // Permendag 15/2026: semua baris ET + LS
    { k: "batubara", no: 1, hs: "2701.11.00", ex: false, u: "Antrasit", dok: ["ET", "LS"] },
    { k: "batubara", no: 2, hs: "2701.12.10", ex: false, u: "Batu bara bahan bakar (teks Inggris BTKI: coking coal)", dok: ["ET", "LS"] },
    { k: "batubara", no: 3, hs: "2701.12.90", ex: false, u: "Batu bara bitumen lain-lain", dok: ["ET", "LS"] },
    { k: "batubara", no: 4, hs: "2701.19.00", ex: false, u: "Batu bara lainnya", dok: ["ET", "LS"] },
    { k: "batubara", no: 5, hs: "2702.10.00", ex: false, u: "Lignit, dihancurkan maupun tidak, tetapi tidak diaglomerasi", dok: ["ET", "LS"] },
    { k: "batubara", no: 6, hs: "2702.20.00", ex: false, u: "Lignit diaglomerasi", dok: ["ET", "LS"] },
    { k: "batubara", no: 7, hs: "2703.00.10", ex: false, u: "Gambut, dipadatkan menjadi bentuk bal maupun tidak, tetapi tidak diaglomerasi", dok: ["ET", "LS"] },
    { k: "batubara", no: 8, hs: "2703.00.20", ex: false, u: "Gambut diaglomerasi", dok: ["ET", "LS"] },
    // Permendag 16/2026: PE
    { k: "sawit", no: 1, hs: "1511.10.00", ex: false, g: "CPO", u: "Minyak Sawit Mentah/Crude Palm Oil; Minyak Daging Buah Kelapa Sawit/Palm Mesocarp Oil; Minyak Sawit Merah/Red Palm Oil; Degummed Palm Mesocarp Oil; Minyak Sawit Rendah Asam Lemak Bebas/Low Free Fatty Acid Crude Palm Oil", dok: ["PE"], pe: PE_SAWIT("CPO"), sat: "KGM" },
    { k: "sawit", no: 2, hs: "1511.90.20", ex: true, g: "RBDPO", u: "Refined, Bleached, and Deodorized Palm Oil; Inedible Refined Bleached Deodorized Palm Oil", dok: ["PE"], pe: PE_SAWIT("RBDPO"), sat: "KGM" },
    { k: "sawit", no: 3, hs: "1511.90.36", ex: true, g: "RBDPL", u: "Refined, Bleached, and Deodorized Palm Olein; Super Olein; Minyak Goreng Kemasan", dok: ["PE"], pe: PE_SAWIT("RBDPL"), sat: "KGM" },
    { k: "sawit", no: 4, hs: "1511.90.37", ex: true, g: "RBDPL", u: "Refined, Bleached, and Deodorized Palm Olein", dok: ["PE"], pe: PE_SAWIT("RBDPL"), sat: "KGM" },
    { k: "sawit", no: 5, hs: "1511.90.39", ex: true, g: "RBDPL", u: "Refined, Bleached, and Deodorized Palm Olein; Super Olein", dok: ["PE"], pe: PE_SAWIT("RBDPL"), sat: "KGM" },
    { k: "sawit", no: 6, hs: "1518.00.14", ex: true, g: "UCO", u: "Minyak Jelantah/Used Cooking Oil dari minyak kelapa sawit atau kernel kelapa sawit dan fraksinya", dok: ["PE"], pe: PE_SAWIT("UCO"), sat: "KGM" },
    { k: "sawit", no: 7, hs: "1518.00.19", ex: true, g: "UCO", u: "Minyak Jelantah/Used Cooking Oil dari minyak kelapa sawit atau kernel kelapa sawit dan fraksinya", dok: ["PE"], pe: PE_SAWIT("UCO"), sat: "KGM" },
    { k: "sawit", no: 8, hs: "1518.00.32", ex: true, g: "UCO", u: "Minyak Jelantah/Used Cooking Oil", dok: ["PE"], pe: PE_SAWIT("UCO"), sat: "KGM" },
    { k: "sawit", no: 9, hs: "1518.00.38", ex: true, g: "UCO", u: "Minyak Jelantah/Used Cooking Oil", dok: ["PE"], pe: PE_SAWIT("UCO"), sat: "KGM" },
    { k: "sawit", no: 10, hs: "1518.00.60", ex: true, g: "UCO", u: "Minyak Jelantah/Used Cooking Oil", dok: ["PE"], pe: PE_SAWIT("UCO"), sat: "KGM" },
    { k: "sawit", no: 11, hs: "1518.00.90", ex: true, g: "UCO", u: "Minyak Jelantah/Used Cooking Oil", dok: ["PE"], pe: PE_SAWIT("UCO"), sat: "KGM" },
    { k: "sawit", no: 12, hs: "2306.60.90", ex: true, g: "Residu", u: "Palm Oil Mill Effluent Oil; High Acid Palm Oil Residue; Minyak Tandan Kosong Kelapa Sawit/Empty Fruit Bunch Oil", dok: ["PE"], pe: PE_SAWIT("Residu"), sat: "KGM" },
    { k: "sawit", no: 13, hs: "2306.90.90", ex: true, g: "Residu", u: "Palm Oil Mill Effluent Oil; High Acid Palm Oil Residue; Minyak Tandan Kosong Kelapa Sawit/Empty Fruit Bunch Oil", dok: ["PE"], pe: PE_SAWIT("Residu"), sat: "KGM" },
    // Permendag 17/2026 Lampiran I: LS
    { k: "besi", lamp: "I", no: 1, hs: "7202.11.00", hs2: "7202.19.00", ex: true, u: "Fero mangan dengan kadar ≥ 60% Mn", dok: ["LS"], spec: { Mn: [">=", 60] } },
    { k: "besi", lamp: "I", no: 2, hs: "7202.29.00", ex: true, u: "Logam paduan (alloy) fero silikon dengan kadar ≥ 75% Fe", dok: ["LS"], spec: { Fe: [">=", 75] } },
    { k: "besi", lamp: "I", no: 3, hs: "7202.30.00", ex: true, u: "Fero silikon mangan dengan kadar ≥ 60% Mn", dok: ["LS"], spec: { Mn: [">=", 60] } },
    { k: "besi", lamp: "I", no: 4, hs: "7202.41.00", hs2: "7202.49.00", ex: true, u: "Logam paduan (alloy) fero kromium dengan kadar ≥ 75% Fe", dok: ["LS"], spec: { Fe: [">=", 75] } },
    { k: "besi", lamp: "I", no: 5, hs: "7202.60.00", ex: true, u: "Fero Nikel (FeNi) dalam bentuk bongkahan (lumps), dalam bentuk ingot, dengan kadar ≥ 8% Ni", dok: ["LS"], spec: { Ni: [">=", 8] }, form: "lump" },
    { k: "besi", lamp: "I", no: 6, hs: "7202.60.00", ex: true, u: "Luppen FeNi, Nugget FeNi, Spon FeNi (Sponge FeNi) dengan kadar ≥ 4% Ni", dok: ["LS"], spec: { Ni: [">=", 4] }, form: "luppen" },
    { k: "besi", lamp: "I", no: 7, hs: "7202.60.00", ex: true, u: "Luppen FeNi, Nugget FeNi, Spon FeNi (Sponge FeNi) dengan kadar 2% ≤ Ni < 4%, dan kadar ≥ 75% Fe", dok: ["LS"], spec: { Ni: ["range", 2, 4], Fe: [">=", 75] }, form: "luppen" },
    { k: "besi", lamp: "I", no: 8, hs: "7202.70.00", ex: true, u: "Fero molibdenum dengan kadar ≥ 75% Fe", dok: ["LS"], spec: { Fe: [">=", 75] } },
    { k: "besi", lamp: "I", no: 9, hs: "7202.80.00", ex: true, u: "Logam paduan (alloy) fero-tungsten dan ferosilikon-tungsten dengan kadar ≥ 75% Fe", dok: ["LS"], spec: { Fe: [">=", 75] } },
    { k: "besi", lamp: "I", no: 10, hs: "7202.91.00", ex: true, u: "Fero titanium dengan kadar ≥ 65% Ti", dok: ["LS"], spec: { Ti: [">=", 65] } },
    { k: "besi", lamp: "I", no: 11, hs: "7202.91.00", ex: true, u: "Fero-silikon-titanium dengan kadar ≥ 75% Fe", dok: ["LS"], spec: { Fe: [">=", 75] } },
    { k: "besi", lamp: "I", no: 12, hs: "7202.92.00", ex: true, u: "Fero-vanadium dengan kadar ≥ 75% Fe", dok: ["LS"], spec: { Fe: [">=", 75] } },
    // Permendag 17/2026 Lampiran II: tanpa LS
    { k: "besi", lamp: "II", no: 1, hs: "7202.50.00", ex: false, u: "Fero-silikon-kromium", dok: ["BUMN", "SUKET"] },
    { k: "besi", lamp: "II", no: 2, hs: "7202.93.00", ex: false, u: "Fero-niobium", dok: ["BUMN", "SUKET"] },
    { k: "besi", lamp: "II", no: 3, hs: "7202.99.00", ex: false, u: "Fero alloy (paduan besi) lainnya", dok: ["BUMN", "SUKET"] }
  ];

  /* ---------------- analisis per pos tarif ----------------
     why: alasan barang masuk kode ini (berurutan dari Bab ke pos tarif)
     cek: hal yang perlu dibuktikan / diuji
     batas: [kondisi, kode lain, alasan] untuk barang yang mirip tetapi masuk kode lain
     note: catatan penyusun (analisis, bukan ketentuan resmi) */
  S.codes = {
    "2701.11.00": {
      why: ["Bab 27 mencakup bahan bakar mineral padat alami, termasuk batu bara (Catatan Penjelasan Bab 27).", "Pos 27.01 untuk batu bara dan antrasit, belum diaglomerasi atau sudah (briket).", "Grup '- Batu bara, dihancurkan maupun tidak, tetapi tidak diaglomerasi': dalam bentuk curah biasa, boleh sudah digiling halus.", "Subpos 2701.11 'Antrasit': Catatan Subpos 1 Bab 27 → zat terbang (volatile matter) tidak lebih dari 14 % pada basis kering bebas mineral (dmmf)."],
      cek: ["Zat terbang (volatile matter) basis kering bebas mineral (dry, mineral-matter-free) ≤ 14 %", "Bentuk: curah/serbuk, bukan briket"],
      batas: [["Zat terbang dmmf > 14 %", "2701.12 / 2701.19", "Bukan antrasit menurut Catatan Subpos 1."], ["Dibuat briket/ovoid", "2701.20.00", "Sudah diaglomerasi; kode ini tidak tercantum di Lampiran Permendag 15/2026."]],
      note: "Indonesia hampir tidak memproduksi antrasit dalam jumlah besar; kode ini lebih sering muncul untuk impor."
    },
    "2701.12.10": {
      why: ["Pos 27.01, grup batu bara tidak diaglomerasi.", "Subpos 2701.12 'batu bara bitumen': Catatan Subpos 2 Bab 27 → zat terbang dmmf > 14 % DAN nilai kalor (basis lembap bebas mineral, moist mmf) ≥ 5.833 kcal/kg.", "Pos tarif AHTN 2701.12.10: teks Inggris 'Coking coal'. SEN AHTN 2022 menjelaskan: batu bara bitumen yang dipakai membuat kokas untuk tanur tiup, ciri utamanya daya kokas (caking ability)."],
      cek: ["Zat terbang dmmf > 14 %", "Nilai kalor moist mmf ≥ 5.833 kcal/kg", "Sifat kokas: Crucible Swelling Number (CSN/FSI) tinggi, fluiditas Gieseler (SEN memberi kisaran CSN ±6–9,5)"],
      batas: [["Batu bara bitumen untuk pembakaran (steam/thermal coal)", "2701.12.90", "Tidak punya sifat kokas; masuk 'lain-lain'."], ["Nilai kalor moist mmf < 5.833 kcal/kg", "2701.19.00", "Bukan bitumen menurut Catatan Subpos 2."], ["Sudah dibuat kokas", "2704.00.10", "Kokas adalah produk olahan; tidak diatur Permendag 15/2026."]],
      note: "Perhatikan teks BTKI versi Indonesia menulis 'Batu bara bahan bakar', padahal teks Inggrisnya 'Coking coal' (batu bara kokas, untuk pembuatan baja). Batu bara 'bahan bakar' untuk pembangkit listrik justru masuk 2701.12.90. Saat membaca pos tarif ini, pegang teks Inggris dan SEN AHTN."
    },
    "2701.12.90": {
      why: ["Pos 27.01, grup batu bara tidak diaglomerasi.", "Subpos 2701.12 batu bara bitumen (zat terbang dmmf > 14 % dan nilai kalor moist mmf ≥ 5.833 kcal/kg).", "Pos tarif .90 'Lain-lain': batu bara bitumen yang bukan coking coal, misalnya batu bara termal untuk PLTU dan industri."],
      cek: ["Zat terbang dmmf > 14 %", "Nilai kalor moist mmf ≥ 5.833 kcal/kg", "Tidak memenuhi karakter coking coal"],
      batas: [["Punya daya kokas (coking coal)", "2701.12.10", "Pos tarif khusus coking coal."], ["Nilai kalor moist mmf < 5.833 kcal/kg", "2701.19.00", "Batu bara lainnya (mis. sub-bituminus)."]],
      note: "Nilai kalor di kontrak dagang biasanya GAR (as received) atau ADB (air dried). Nilai itu harus dikonversi ke basis lembap bebas mineral (moist mmf) sebelum dibandingkan dengan 5.833 kcal/kg. Batu bara GAR 6.000-an umumnya lolos; GAR 4.200 umumnya tidak. Pakai alat Cek batu bara untuk menghitungnya."
    },
    "2701.19.00": {
      why: ["Pos 27.01, grup batu bara tidak diaglomerasi.", "Subpos 2701.19 'Batu bara lainnya': batu bara yang bukan antrasit dan bukan bitumen. Dalam praktik ini batu bara peringkat rendah-menengah (sub-bituminus) dengan nilai kalor moist mmf < 5.833 kcal/kg."],
      cek: ["Zat terbang dmmf > 14 %", "Nilai kalor moist mmf < 5.833 kcal/kg", "Bukan lignit (batu bara coklat) menurut peringkat batubara"],
      batas: [["Nilai kalor moist mmf ≥ 5.833 kcal/kg", "2701.12", "Batu bara bitumen."], ["Lignit / batu bara coklat", "2702.10.00", "Pos 27.02 khusus lignit."]],
      note: "HS tidak memberi angka batas antara 'batu bara lainnya' (2701.19) dan lignit (27.02). Catatan Penjelasan hanya menyebut lignit sebagai bahan bakar di antara batu bara dan gambut. Praktik umum memakai klasifikasi peringkat seperti ASTM D388 (lignit: nilai kalor moist mmf di bawah ±4.611 kcal/kg atau 8.300 Btu/lb). Kedua kode sama-sama diatur Permendag 15/2026, jadi perbedaannya tidak mengubah kewajiban ET dan LS, tetapi tetap harus tepat di dokumen."
    },
    "2702.10.00": {
      why: ["Pos 27.02 'Lignit, tidak termasuk jet'. Catatan Penjelasan: lignit (batu bara coklat) adalah bahan bakar di antara batu bara dan gambut, didehidrasi, digiling, atau diaglomerasi maupun tidak.", "Subpos 2702.10: belum diaglomerasi."],
      cek: ["Peringkat batubara: lignit (nilai kalor rendah, kadar air bawaan tinggi, warna coklat)", "Tidak diaglomerasi"],
      batas: [["Jet (lignit keras yang dipoles untuk perhiasan)", "2530.90", "Dikeluarkan dari 27.02 oleh teks pos."], ["Lignit dibriket", "2702.20.00", "Sudah diaglomerasi."]]
    },
    "2702.20.00": {
      why: ["Pos 27.02 lignit.", "Subpos 2702.20 'Lignit diaglomerasi': lignit yang dipadatkan menjadi briket atau pelet, dengan atau tanpa pengikat."],
      cek: ["Bahan dasar lignit", "Bentuk briket/pelet/teraglomerasi"],
      batas: [["Lignit curah", "2702.10.00", "Belum diaglomerasi."]]
    },
    "2703.00.10": {
      why: ["Pos 27.03 'Gambut (termasuk serasah gambut)'. Catatan Penjelasan: gambut terbentuk dari bahan tumbuhan yang terkarbonisasi sebagian, ringan dan berserat; dipakai sebagai bahan bakar, alas kandang, atau perbaikan tanah.", "Pos tarif .10: gambut biasa atau dipadatkan dalam bal, tidak diaglomerasi."],
      cek: ["Bahan: gambut (boleh campuran gambut + pasir/tanah liat bila sifat utama dari gambut)", "Tidak diaglomerasi"],
      batas: [["Serat gambut untuk tekstil", "Bagian XI", "Dikeluarkan oleh Catatan Penjelasan 27.03."], ["Pot atau lembaran isolasi dari gambut", "Bab 68", "Barang jadi dari gambut."]]
    },
    "2703.00.20": {
      why: ["Pos 27.03 gambut.", "Pos tarif .20 'Gambut diaglomerasi' (briket gambut)."],
      cek: ["Bahan gambut", "Teraglomerasi"],
      batas: [["Gambut tidak diaglomerasi", "2703.00.10", ""]]
    },

    "1511.10.00": {
      why: ["Bab 15: lemak dan minyak nabati. Catatan Penjelasan 15.11: minyak sawit diperoleh dari daging buah (pulp) kelapa sawit, dibedakan dari minyak inti sawit (15.13).", "Pos 15.11: minyak sawit dan fraksinya, dimurnikan atau tidak, tetapi tidak dimodifikasi secara kimia.", "Subpos 1511.10 'Minyak mentah': Catatan Penjelasan Subpos 1511.10 merujuk 1507.10. Minyak mentah boleh sudah didekantasi, disentrifugasi, disaring, atau di-degumming, asalkan warna, bau, dan rasanya tidak berubah dan tidak dipucatkan dengan adsorpsi."],
      cek: ["Sumber: daging buah (mesokarp), bukan inti", "Belum dipucatkan (bleaching) / dideodorisasi; warna merah-oranye pekat karotenoid", "Tidak dimodifikasi secara kimia (tidak dihidrogenasi, tidak diinteresterifikasi)"],
      batas: [["Sudah dipucatkan dengan tanah pemucat atau dideodorisasi", "1511.90.20", "Tidak lagi 'mentah'."], ["Asam lemak bebas sangat dominan (mis. acid oil)", "3823.19", "Catatan 1(e) Bab 15 mengeluarkan asam lemak industri."], ["Minyak inti sawit mentah (CPKO)", "1513.21", "Bukan minyak sawit; tidak diatur Permendag 16/2026."]],
      note: "Kelompok CPO menurut Permendag 16/2026 meliputi CPO, palm mesocarp oil, red palm oil, degummed palm mesocarp oil, dan low-FFA CPO. Kodenya ditulis tanpa 'ex', artinya seluruh pos tarif 1511.10.00 diatur."
    },
    "1511.90.20": {
      why: ["Pos 15.11 minyak sawit.", "Subpos 1511.90 'Lain-lain': yang tidak lagi mentah.", "Pos tarif .20 'Minyak dimurnikan': minyak utuh (belum difraksinasi) yang sudah dimurnikan, umumnya RBD (refined, bleached, deodorized)."],
      cek: ["Sudah melalui pemurnian (degumming, bleaching, deodorisasi/netralisasi)", "Belum difraksinasi menjadi olein/stearin", "Tidak dimodifikasi secara kimia"],
      batas: [["Fraksi cair (olein)", "1511.90.36/.37/.39", "Sudah difraksinasi."], ["Fraksi padat (stearin) dimurnikan", "1511.90.31/.32", "Pos tarif ini TIDAK tercantum di Lampiran Permendag 16/2026."], ["Hanya dinetralkan/dipucatkan sebagian lalu dijual sebagai 'NBPO'/'DBPO'", "1511.90.20", "Tetap 'dimurnikan' karena sudah tidak mentah; cek apakah uraian lampiran (RBDPO) mencakupnya."]],
      note: "Tanda 'ex' berarti hanya sebagian barang di pos tarif ini yang diatur: RBDPO dan inedible RBDPO. Minyak sawit dimurnikan dengan nama lain (mis. NBDPO) tetap berkode 1511.90.20 tetapi belum tentu termasuk uraian lampiran. Inedible RBDPO tetap di 15.11: Catatan 3 Bab 15 menyatakan minyak yang sekadar didenaturasi diklasifikasikan bersama minyak yang tidak didenaturasi."
    },
    "1511.90.36": {
      why: ["Pos 15.11, subpos 1511.90.", "Grup '- - Fraksi dari minyak dimurnikan' → '- - - Fraksi cair' (olein).", "Pos tarif .36: dalam kemasan dengan berat bersih tidak melebihi 25 kg (mis. minyak goreng kemasan, jeriken)."],
      cek: ["Fraksi cair dari minyak sawit dimurnikan", "Berat bersih per kemasan ≤ 25 kg"],
      batas: [["Curah atau kemasan > 25 kg, angka iodin 55–<60", "1511.90.37", "Super olein umumnya di sini."], ["Curah atau kemasan > 25 kg, angka iodin lain", "1511.90.39", ""], ["Dicampur minyak nabati lain (blended cooking oil)", "1517.90", "Campuran minyak berbeda yang dapat dimakan."]],
      note: "Minyak goreng kemasan masuk uraian lampiran. Perhatikan bahwa minyak goreng MINYAKITA untuk pasar dalam negeri adalah dasar Hak Ekspor (DMO), bukan barang yang diekspor."
    },
    "1511.90.37": {
      why: ["Pos 15.11 → fraksi cair dari minyak dimurnikan.", "Pos tarif .37: bukan dalam kemasan ≤ 25 kg, dengan angka iodin (iodine value, IV) 55 atau lebih tetapi kurang dari 60."],
      cek: ["Fraksi cair dimurnikan", "Kemasan > 25 kg atau curah", "Angka iodin 55 ≤ IV < 60 (metode AOCS Cd 1d-92 / ISO 3961)"],
      batas: [["IV ≥ 60 atau < 55", "1511.90.39", ""], ["Kemasan ≤ 25 kg", "1511.90.36", "Kemasan didahulukan dalam urutan pos tarif."]],
      note: "Lampiran hanya menyebut RBD palm olein untuk baris ini, sedangkan super olein (IV ≥ 60) tercantum di .36 dan .39. Olein ganda (double fractionated) dengan IV 60–62 masuk .39."
    },
    "1511.90.39": {
      why: ["Pos 15.11 → fraksi cair dari minyak dimurnikan.", "Pos tarif .39 'Lain-lain': olein curah/kemasan besar dengan angka iodin di luar 55–<60 (umumnya IV ≥ 60, super olein; atau olein IV < 55)."],
      cek: ["Fraksi cair dimurnikan", "Kemasan > 25 kg atau curah", "Angka iodin bukan 55–<60"],
      batas: [["IV 55–<60", "1511.90.37", ""], ["Fraksi cair dari minyak tidak dimurnikan (crude olein)", "1511.90.42/.49", "Tidak tercantum di Lampiran Permendag 16/2026."]]
    },
    "1518.00.14": {
      why: ["Pos 15.18 bagian pertama: minyak nabati yang dipanaskan, dioksidasi, dipolimerisasi, atau dimodifikasi secara kimia lain (bukan 15.16).", "Minyak jelantah sudah dipanaskan berulang pada ±160–190 °C sehingga sebagian teroksidasi dan terpolimerisasi.", "Pos tarif .14 'Minyak kacang tanah, kacang kedelai, kelapa sawit atau kelapa': jelantah dari satu jenis minyak, yaitu minyak sawit."],
      cek: ["Asal minyak: sawit saja (bukan campuran minyak berbeda)", "Bukti sudah dipakai menggoreng: ALB naik, senyawa polar total (TPC), polimer, angka peroksida/anisidin", "Bebas air dan kotoran berlebihan"],
      batas: [["Jelantah dari minyak inti sawit (PKO) saja", "1518.00.19", "PKO tidak disebut di .14."], ["Campuran jelantah dari minyak berbeda", "1518.00.32 / .38 / .60 / .90", "Bagian kedua pos 15.18 (campuran tidak dapat dimakan)."], ["Jelantah sudah diproses jadi biodiesel", "3826.00", "Sudah menjadi ester metil; tidak diatur Permendag 16/2026."]],
      note: "Catatan Penjelasan 15.18 bagian (B) memberi contoh 'used deep-frying oil' sebagai campuran yang tidak dapat dimakan. Karena itu UCO bisa jatuh di beberapa pos tarif 15.18 tergantung asal dan campurannya; Permendag 16/2026 mencantumkan enam pos tarif sekaligus dengan tanda 'ex'."
    },
    "1518.00.19": {
      why: ["Pos 15.18 bagian pertama (dipanaskan/dioksidasi).", "Pos tarif .19 'Lain-lain': minyak nabati selain kacang tanah, kedelai, sawit, kelapa, biji rami, zaitun. Untuk lingkup Permendag 16/2026 ini adalah jelantah dari minyak inti sawit (PKO) atau fraksinya."],
      cek: ["Asal: minyak inti sawit/fraksinya (mis. palm kernel olein)", "Satu jenis minyak, sudah dipakai menggoreng"],
      batas: [["Jelantah minyak sawit (daging buah)", "1518.00.14", ""], ["Campuran minyak berbeda", "1518.00.38 dst.", ""]]
    },
    "1518.00.32": {
      why: ["Pos 15.18 bagian kedua: campuran atau olahan yang TIDAK DAPAT DIMAKAN dari minyak nabati atau dari fraksi minyak yang berbeda.", "Pos tarif .32: dari minyak sawit atau olein inti sawit yang NBD atau RBD."],
      cek: ["Campuran fraksi/minyak yang berbeda (mis. olein sawit + olein inti sawit)", "Tidak layak pangan", "Bahan asal NBD/RBD"],
      batas: [["Campuran sawit/inti sawit yang bukan NBD/RBD", "1518.00.38", ""], ["Satu jenis minyak saja, didenaturasi", "Pos minyak asalnya (15.11/15.13)", "Catatan 3 Bab 15."]]
    },
    "1518.00.38": {
      why: ["Pos 15.18 bagian kedua (campuran tidak dapat dimakan dari minyak nabati berbeda).", "Pos tarif .38 'Dari buah kelapa sawit atau kernel kelapa sawit, lainnya': campuran jelantah sawit dan inti sawit yang tidak memenuhi .32."],
      cek: ["Campuran minyak sawit dan/atau inti sawit (dan fraksinya) bekas pakai", "Tidak dapat dimakan"],
      batas: [["Campuran dengan minyak nabati lain (kedelai, kelapa, dll.)", "1518.00.39 atau .90", "Pos tarif .39 tidak tercantum di lampiran; cek komposisi."], ["Campuran dengan lemak hewani", "1518.00.60", ""]]
    },
    "1518.00.60": {
      why: ["Pos 15.18 bagian kedua.", "Pos tarif .60: campuran tidak dapat dimakan dari lemak HEWANI dan minyak NABATI. Contohnya jelantah dari penggorengan yang juga menggoreng daging, sesuai contoh Catatan Penjelasan."],
      cek: ["Ada lemak hewani dalam campuran (mis. dari analisis kolesterol/profil asam lemak)", "Komponen nabati dari sawit/inti sawit"],
      batas: [["Tanpa lemak hewani", "1518.00.14/.19/.32/.38", ""]]
    },
    "1518.00.90": {
      why: ["Pos 15.18, pos tarif sisa '- Lain-lain' pada tingkat satu strip: untuk barang 15.18 yang tidak masuk pos tarif sebelumnya."],
      cek: ["Pastikan tidak masuk .12–.60 terlebih dahulu (KUMHS 1 dan 6)"],
      batas: [["Bisa ditentukan asal dan campurannya", "Pos tarif yang lebih spesifik", "Pos tarif 'lain-lain' hanya bila yang spesifik tidak cocok."]]
    },
    "2306.60.90": {
      why: ["Lampiran Permendag 16/2026 menempatkan POME oil, HAPOR, dan EFB oil di ex 2306.60.90 dan ex 2306.90.90.", "Teks pos 23.06: bungkil dan RESIDU PADAT hasil ekstraksi minyak nabati. Subpos 2306.60: dari biji atau kernel kelapa sawit."],
      cek: ["Wujud barang: padat (bungkil/residu) atau cair (minyak)?", "Asal: dari inti/kernel atau dari daging buah dan limbah cair PKS?", "Komposisi: trigliserida, asam lemak bebas, air, kotoran"],
      batas: [["Minyak residu dengan trigliserida dominan", "1511.10.00", "Masih minyak sawit kasar menurut sifatnya (analisis penyusun)."], ["Minyak residu dengan asam lemak bebas dominan", "3823.19.90", "Catatan 1(e) Bab 15 (analisis penyusun)."], ["Endapan/kerak minyak (oil foots, dregs)", "1522.00", "Catatan 4 Bab 15; Catatan Penjelasan 23.06 mengeluarkan 'oil dregs' ke 15.22."], ["Bungkil inti sawit (PKE) tumbuk/pelet", "2306.60.10", "Tidak diatur Permendag 16/2026."]],
      note: "Ini kode yang paling perlu diperhatikan. Permendag mengatur perizinan dan menyebut pos tarif sebagai rujukan, sedangkan klasifikasi barang tetap ditentukan menurut BTKI dan KUMHS (kewenangan DJBC). POME oil, HAPOR, dan EFB oil berwujud minyak, berasal dari daging buah dan limbah cair, bukan dari inti sawit. Menurut teks pos 23.06 (residu padat) dan Catatan Penjelasannya, barang cair seperti ini sulit masuk 23.06; secara teks lebih dekat ke 15.11, 38.23, atau 15.22 tergantung hasil uji. Bila hasil klasifikasi berbeda dari kode di lampiran, kesesuaian antara PE dan PEB perlu dikoordinasikan dengan Kemendag dan DJBC sebelum ekspor."
    },
    "2306.90.90": {
      why: ["Lampiran Permendag 16/2026 juga menempatkan POME oil, HAPOR, dan EFB oil di ex 2306.90.90.", "Subpos 2306.90 'Lain-lain': residu padat ekstraksi minyak nabati selain yang dirinci (bukan dari inti sawit, kelapa, dll.). Pos tarif .10 khusus lembaga jagung; .90 sisanya."],
      cek: ["Wujud (padat/cair), asal, dan komposisi, sama seperti 2306.60.90"],
      batas: [["Residu padat dari daging buah sawit (mis. solid decanter kering)", "2306.90.90", "Cocok dengan teks pos bila memang residu padat."], ["Minyak residu (cair)", "1511.10.00 / 3823.19.90 / 1522.00", "Lihat analisis di 2306.60.90."]],
      note: "Kode ini lebih cocok untuk residu padat dari daging buah sawit (bukan dari inti). Untuk minyak residu cair, lihat catatan di 2306.60.90."
    },

    "7202.11.00": {
      why: ["Bab 72 Sub-bab I: bahan primer besi dan baja.", "Pos 72.02 'Paduan fero': Catatan 1(c) Bab 72 → paduan berbentuk pig/blok/bongkah/butir/bubuk, dipakai sebagai bahan tambahan pembuatan paduan lain atau deoksidan, mengandung ≥ 4 % Fe dan salah satu: > 10 % Cr, > 30 % Mn, > 3 % P, > 8 % Si, atau total > 10 % unsur lain (bukan karbon; tembaga maksimum 10 %).", "Subpos fero-mangan: hanya Mn yang melewati batas minimum (Catatan Subpos 2: paduan biner).", "Subpos 7202.11: karbon > 2 % (high-carbon FeMn)."],
      cek: ["Mn > 30 % (dan untuk lampiran: ≥ 60 % Mn)", "Fe ≥ 4 %", "Si ≤ 8 % (jika Si > 8 % → fero-silikon-mangan)", "C > 2 %"],
      batas: [["C ≤ 2 % (medium/low-carbon FeMn)", "7202.19.00", ""], ["Si > 8 % juga", "7202.30.00", "Paduan terner Si-Mn."], ["Mn 6–30 % dan C > 2 % (spiegeleisen)", "7201.50.00", "Catatan 1(b) Bab 72."]]
    },
    "7202.19.00": {
      why: ["Pos 72.02, fero-mangan (biner Mn).", "Subpos 7202.19 'Lain-lain': karbon ≤ 2 % (medium- atau low-carbon ferromanganese)."],
      cek: ["Mn ≥ 60 % (lampiran)", "C ≤ 2 %"],
      batas: [["C > 2 %", "7202.11.00", ""]]
    },
    "7202.29.00": {
      why: ["Pos 72.02 paduan fero; fero-silikon (biner Si: hanya Si > 8 % yang melewati batas).", "Subpos 7202.29 'Lain-lain': Si tidak lebih dari 55 %."],
      cek: ["Si > 8 % dan ≤ 55 %", "Fe ≥ 75 % (uraian lampiran)", "Mn ≤ 30 %, Cr ≤ 10 %"],
      batas: [["Si > 55 % (mis. FeSi75, FeSi65)", "7202.21.00", "Tidak tercantum di Lampiran Permendag 17/2026."], ["Mn > 30 % juga", "7202.30.00", ""]],
      note: "Uraian lampiran berbunyi '≥ 75% Fe' (besi), bukan '≥ 75% Si'. Fero-silikon komersial yang umum (FeSi75, ±75 % Si) berkode 7202.21.00 dan tidak tercantum di lampiran. Dengan Fe ≥ 75 %, kadar Si paling banyak sekitar 25 %, sehingga konsisten dengan 7202.29."
    },
    "7202.30.00": {
      why: ["Pos 72.02 paduan fero.", "Subpos 7202.30 'Fero-silikon-mangan': paduan terner karena dua unsur (Mn > 30 % dan Si > 8 %) melewati batas minimum Catatan 1(c) (Catatan Subpos 2 Bab 72)."],
      cek: ["Mn > 30 % (lampiran: ≥ 60 %)", "Si > 8 % (SiMn umumnya 14–20 % Si)"],
      batas: [["Si ≤ 8 %", "7202.11/.19", "Fero-mangan biner."]]
    },
    "7202.41.00": {
      why: ["Pos 72.02; fero-kromium (biner Cr: Cr > 10 %).", "Subpos 7202.41: karbon > 4 % (high-carbon ferrochrome/charge chrome)."],
      cek: ["Cr > 10 %", "Fe ≥ 75 % (uraian lampiran)", "C > 4 %", "Si ≤ 8 %"],
      batas: [["C ≤ 4 %", "7202.49.00", ""], ["Si > 8 % juga", "7202.50.00", "Fero-silikon-kromium (Lampiran II)."]],
      note: "Ferrochrome komersial umumnya berkadar Cr 50–70 % sehingga Fe-nya jauh di bawah 75 %. Dengan syarat '≥ 75% Fe', hanya paduan Fe-Cr berkadar kromium relatif rendah (sekitar 10–25 % Cr) yang memenuhi uraian lampiran."
    },
    "7202.49.00": {
      why: ["Pos 72.02; fero-kromium.", "Subpos 7202.49 'Lain-lain': karbon ≤ 4 % (medium/low-carbon ferrochrome)."],
      cek: ["Cr > 10 %", "Fe ≥ 75 %", "C ≤ 4 %"],
      batas: [["C > 4 %", "7202.41.00", ""]]
    },
    "7202.50.00": {
      why: ["Pos 72.02.", "Subpos 7202.50 'Fero-silikon-kromium': paduan terner (Cr > 10 % dan Si > 8 %)."],
      cek: ["Cr > 10 %", "Si > 8 %"],
      batas: [["Si ≤ 8 %", "7202.41/.49", "Fero-kromium biner."]],
      note: "Lampiran II: ekspor tanpa Laporan Surveyor. Seluruh pos tarif diatur (tanpa 'ex')."
    },
    "7202.60.00": {
      why: ["Pos 72.02 paduan fero, bila memenuhi Catatan 1(c) Bab 72: Fe ≥ 4 % dan total unsur lain (di luar Cr, Mn, P, Si, karbon) > 10 %.", "Subpos 7202.60 'Fero-nikel': nikel satu-satunya unsur yang melewati batas. Menurut Catatan Subpos 2 Bab 72, 'unsur lain' harus masing-masing > 10 % untuk dihitung, jadi FeNi biner = Ni > 10 %.", "Catatan Penjelasan 75.01: fero-nikel yang dimurnikan dipakai hampir semata-mata di industri baja dan diklasifikasikan sebagai paduan fero di 72.02, dengan tunduk pada Catatan 1(c) Bab 72."],
      cek: ["Ni (dan total unsur lain) > 10 % agar memenuhi definisi paduan fero", "Bentuk: bongkah/ingot/shot (baris 5) atau luppen/nugget/spons (baris 6–7)", "Belerang: fero-nikel tidak murni dengan S ≥ 0,5 % yang perlu dimurnikan dulu masuk 75.01 (Catatan Penjelasan 75.01)", "Kadar Ni sesuai uraian lampiran (≥ 8 %, ≥ 4 %, atau 2–4 % dengan Fe ≥ 75 %)"],
      batas: [["Ni ≤ 10 % dan total unsur lain ≤ 10 %, C > 2 %, hasil peleburan (mis. nickel pig iron kadar rendah)", "7201.50.00", "Memenuhi definisi besi pig (Catatan 1(a)); Ni > 0,3 % menjadikannya besi pig paduan (Catatan Subpos 1(a))."], ["Luppen/spons hasil reduksi langsung yang tidak memenuhi definisi paduan fero", "7203.10.00", "Produk besi reduksi langsung (Catatan Penjelasan 72.03)."], ["Fero-nikel dengan S ≥ 0,5 % yang belum dapat langsung dipakai di industri baja", "7501.20", "Produk antara metalurgi nikel (Catatan Penjelasan 75.01)."], ["Paduan Fe-Ni yang dapat ditempa, bukan bahan tambahan", "72.18–72.29 atau Bab 75", "Dikecualikan Catatan Penjelasan 72.02 (d)."]],
      note: "Inilah pos dengan potensi beda paling besar. Lampiran Permendag 17/2026 memakai ex 7202.60.00 untuk FeNi berkadar Ni ≥ 8 %, ≥ 4 %, bahkan 2–<4 %. Menurut Catatan 1(c) dan Catatan Subpos 2 Bab 72, paduan dengan Ni ≤ 10 % (tanpa unsur lain yang besar) tidak memenuhi definisi paduan fero, sehingga secara teks HS lebih dekat ke besi pig paduan (7201.50) bila hasil peleburan dengan C > 2 %, atau produk reduksi langsung (7203.10) bila berupa luppen/spons. Penetapan tetap menunggu hasil uji komposisi dan keputusan DJBC. Lihat alat Cek paduan fero."
    },
    "7202.70.00": {
      why: ["Pos 72.02; subpos 7202.70 'Fero-molibdenum': Mo (unsur lain) > 10 % dan satu-satunya unsur yang melewati batas."],
      cek: ["Mo > 10 %", "Fe ≥ 75 % (uraian lampiran)"],
      batas: [["Mo ≤ 10 % dan tidak ada unsur lain > 10 %", "Bukan paduan fero", "Cek definisi besi pig / baja paduan."]],
      note: "FeMo komersial umumnya berkadar Mo 60–75 %. Uraian lampiran '≥ 75% Fe' hanya cocok untuk paduan berkadar Mo sekitar 10–25 %."
    },
    "7202.80.00": {
      why: ["Pos 72.02; subpos 7202.80: fero-tungsten (W > 10 %) dan fero-silikon-tungsten (W > 10 % dan Si > 8 %)."],
      cek: ["W > 10 %", "Fe ≥ 75 % (uraian lampiran)"],
      batas: [["Tanpa W > 10 %", "Subpos lain 72.02", ""]]
    },
    "7202.91.00": {
      why: ["Pos 72.02, grup '- Lain-lain'.", "Subpos 7202.91: fero-titanium (Ti > 10 %) dan fero-silikon-titanium (Ti > 10 % dan Si > 8 %)."],
      cek: ["Ti > 10 % (baris 10: ≥ 65 % Ti)", "Untuk FeSiTi (baris 11): Si > 8 % dan Fe ≥ 75 %"],
      batas: [["Ti ≤ 10 %", "Subpos lain", ""]],
      note: "Satu pos tarif, dua baris lampiran: fero-titanium berkadar tinggi (≥ 65 % Ti) dan fero-silikon-titanium dengan Fe ≥ 75 %."
    },
    "7202.92.00": {
      why: ["Pos 72.02 grup '- Lain-lain'; subpos 7202.92 'Fero-vanadium': V > 10 %."],
      cek: ["V > 10 %", "Fe ≥ 75 % (uraian lampiran)"],
      batas: [["V ≤ 10 %", "Bukan fero-vanadium", ""]],
      note: "FeV komersial (FeV50, FeV80) berkadar V tinggi; uraian lampiran dengan Fe ≥ 75 % hanya mencakup FeV berkadar vanadium rendah."
    },
    "7202.93.00": {
      why: ["Pos 72.02 grup '- Lain-lain'; subpos 7202.93 'Fero-niobium': Nb > 10 %."],
      cek: ["Nb > 10 %"],
      batas: [],
      note: "Lampiran II: tanpa Laporan Surveyor; mulai 1 Januari 2027 hanya BUMN Ekspor atau pemegang Surat Keterangan."
    },
    "7202.99.00": {
      why: ["Pos 72.02 grup '- Lain-lain'; subpos 7202.99 sisa: paduan fero yang tidak masuk subpos sebelumnya, misalnya fero-silikon-magnesium, fero-silikon-kalsium, fero-boron, fero-fosfor, atau paduan dengan kombinasi unsur yang tidak dirinci."],
      cek: ["Memenuhi definisi paduan fero (Catatan 1(c))", "Kombinasi unsur tidak cocok dengan subpos 7202.11–7202.93"],
      batas: [],
      note: "Lampiran II: tanpa Laporan Surveyor. Seluruh pos tarif diatur."
    }
  };

  /* contoh barang sehari-hari untuk tiap kelompok (untuk orang awam) */
  S.examples = {
    batubara: [["Batu bara termal GAR 4.200–5.000", "2701.19.00 (umumnya)", "PLTU di Tiongkok, India"], ["Batu bara termal GAR 6.000+", "2701.12.90", "PLTU, semen"], ["Coking coal (Kalimantan Tengah)", "2701.12.10", "Pabrik kokas & baja"], ["Lignit / batu bara muda", "2702.10.00", "PLTU mulut tambang"]],
    sawit: [["CPO curah di kapal tanker", "1511.10.00", "Refinery di India, Tiongkok"], ["RBD palm oil", "1511.90.20", "Industri pangan"], ["Minyak goreng jeriken 18 L", "1511.90.36", "Pasar eceran"], ["Super olein curah IV 60–62", "1511.90.39", "Minyak goreng"], ["Jelantah dari restoran", "1518.00.xx", "Bahan baku biodiesel/SAF"], ["POME oil dari kolam limbah PKS", "ex 2306.60.90 / ex 2306.90.90 (lampiran)", "Bahan baku biofuel"]],
    besi: [["Feronikel shot/ingot Ni 18–25 %", "7202.60.00", "Baja tahan karat"], ["Nickel pig iron (NPI) Ni 8–12 %", "7202.60.00 / 7201.50.00 (lihat analisis)", "Baja tahan karat"], ["Silikomangan (SiMn)", "7202.30.00", "Deoksidan baja"], ["High-carbon ferromanganese", "7202.11.00", "Pembuatan baja"]]
  };

  /* situs pendamping (pendalaman per komoditas) */
  S.ext = {
    batubara: {
      url: "https://okiprakasa.github.io/batubara/", name: "Peta Produk Batubara",
      about: "pembentukan dan peringkat batu bara, mutu dan uji laboratorium, sampling, konversi basis, produk hilir, dan kode HS Bab 27",
      pages: [["pembentukan", "Pembentukan & peringkat"], ["mutu", "Komponen & mutu"], ["jenis", "Termal vs metalurgi"], ["subpos", "Kalkulator subpos 27.01"], ["konversi", "Konversi basis & satuan"], ["sampling", "Sampling batubara"], ["ujilab", "Uji laboratorium"], ["kamus", "Kamus HS"]],
      code: (c) => (c === "2701.12.10" ? "jenis" : c.startsWith("2701") ? "subpos" : "pembentukan")
    },
    sawit: {
      url: "https://okiprakasa.github.io/cpo/", name: "Peta Produk Sawit",
      about: "buah dan CPO, pabrik kelapa sawit, refinery, olein dan RBDPO, minyak residu PKS, produk turunan, dan kode HS",
      pages: [["bahan", "Mengenal buah & CPO"], ["pks", "Di pabrik kelapa sawit"], ["pabrikref", "Di refinery"], ["mentah", "Mentah vs dimurnikan"], ["olahan", "Olein & RBDPO"], ["residu", "Minyak residu PKS"], ["ujilab", "Uji laboratorium"], ["kamus", "Kamus HS"]],
      code: (c) => (c === "1511.10.00" ? "mentah" : c.startsWith("1511") ? "olahan" : c.startsWith("2306") ? "residu" : "kamus")
    },
    besi: {
      url: "https://okiprakasa.github.io/paduan-besi/", name: "Peta Paduan Besi",
      about: "apa itu paduan fero, cara membuatnya, pohon industri, NPI vs feronikel, kasus sulit, uji laboratorium, dan kode HS Bab 72",
      pages: [["apa", "Apa itu paduan fero"], ["pembuatan", "Cara membuat"], ["penentu", "Penentu pos/subpos 72.02"], ["nikel", "Nikel: NPI vs feronikel"], ["batas", "Kasus sulit & batas pos"], ["ujilab", "Uji laboratorium"], ["kamus", "Kamus HS"]],
      code: (c) => (c === "7202.60.00" ? "nikel" : "penentu")
    }
  };
})();
