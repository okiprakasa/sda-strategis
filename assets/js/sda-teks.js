/* =========================================================
   Glosarium, tanya-jawab per halaman, dan bank soal latihan.
   Glosarium otomatis menjadi kartu istilah di seluruh situs.
   t: istilah, a: nama lain/singkatan (dipisah "|"), c: kategori,
   d: arti, x: contoh/angka (opsional), go: tautan halaman (opsional)
   ========================================================= */
(function () {
  "use strict";
  const S = (window.SDA = window.SDA || {});

  S.glosCat = { hs: "Kode HS", reg: "Kebijakan", izin: "Perizinan & sistem", bb: "Batubara", sw: "Kelapa sawit", fe: "Paduan besi", lab: "Uji & mutu" };

  S.glos = [
    // ---------- kode HS ----------
    { t: "Harmonized System", a: "HS|Sistem Harmonisasi", c: "hs", d: "Daftar kode barang internasional yang disusun World Customs Organization (WCO). Dipakai lebih dari 200 negara untuk tarif, statistik, dan aturan ekspor-impor. Enam digit pertama sama di seluruh dunia.", x: "Edisi yang berlaku sekarang: HS 2022.", go: "hsdasar" },
    { t: "WCO", a: "World Customs Organization|Organisasi Kepabeanan Dunia", c: "hs", d: "Organisasi kepabeanan dunia yang menyusun dan memelihara Harmonized System, Catatan Penjelasan (Explanatory Notes), dan pendapat klasifikasi.", go: "hsdasar" },
    { t: "AHTN", a: "ASEAN Harmonised Tariff Nomenclature", c: "hs", d: "Kode 8 digit yang disepakati negara ASEAN: 6 digit HS ditambah 2 digit ASEAN. Indonesia memakainya di BTKI.", go: "hsdasar" },
    { t: "BTKI", a: "Buku Tarif Kepabeanan Indonesia|BTKI 2022", c: "hs", d: "Buku resmi kode barang dan tarif Indonesia. BTKI 2022 ditetapkan dengan PMK 26/2022 dan memuat 11.414 pos tarif 8 digit, uraian dalam bahasa Indonesia dan Inggris, serta bea masuk.", go: "hsdasar" },
    { t: "Bagian", a: "Section", c: "hs", d: "Kelompok paling besar dalam HS (21 Bagian, ditulis angka Romawi). Contoh: Bagian V Produk mineral, Bagian XV Logam tidak mulia." },
    { t: "Bab", a: "Chapter", c: "hs", d: "Dua digit pertama kode HS (97 Bab). Contoh: Bab 27 bahan bakar mineral, Bab 72 besi dan baja." },
    { t: "Pos", a: "heading", c: "hs", d: "Empat digit pertama kode HS, ditulis dengan titik di tengah. Contoh: pos 27.01 batu bara, pos 72.02 paduan fero." },
    { t: "Subpos", a: "subheading", c: "hs", d: "Enam digit kode HS (tingkat internasional terakhir). Contoh: subpos 2701.12 batu bara bitumen." },
    { t: "Pos tarif", a: "tariff line|tariff code", c: "hs", d: "Kode 8 digit di BTKI, tingkat yang dipakai di dokumen ekspor dan di lampiran peraturan. Contoh: 1511.10.00 minyak sawit mentah." },
    { t: "ex", a: "tanda ex|ex-code", c: "hs", d: "Awalan di depan pos tarif dalam peraturan, artinya hanya SEBAGIAN barang di pos tarif itu yang diatur, yaitu yang cocok dengan uraian barang di lampiran. Barang lain dengan kode yang sama tidak terkena aturan itu.", x: "ex 1511.90.20 = hanya RBDPO dan inedible RBDPO, bukan semua minyak sawit dimurnikan.", go: "hsdasar" },
    { t: "KUMHS", a: "Ketentuan Umum Menginterpretasi Harmonized System|GIR|General Interpretative Rules", c: "hs", d: "Enam aturan dasar untuk memilih kode HS. Urutannya wajib: aturan 1 (teks pos dan catatan) dulu, baru aturan berikutnya bila perlu.", go: "hscara" },
    { t: "Catatan Bab", a: "Chapter Notes|Catatan Bagian|Section Notes", c: "hs", d: "Catatan resmi di awal Bagian atau Bab yang mengikat secara hukum. Isinya definisi, batas, dan pengecualian. Contoh: Catatan 1(c) Bab 72 mendefinisikan paduan fero." },
    { t: "Catatan Subpos", a: "Subheading Notes", c: "hs", d: "Catatan resmi khusus untuk tingkat 6 digit. Contoh: Catatan Subpos 2 Bab 27 menetapkan batas batu bara bitumen (zat terbang > 14 % dan nilai kalor ≥ 5.833 kcal/kg)." },
    { t: "Catatan Penjelasan", a: "Explanatory Notes|EN", c: "hs", d: "Penjelasan resmi WCO untuk tiap pos. Tidak mengikat seperti Catatan Bab, tetapi menjadi rujukan utama tafsir HS di seluruh dunia." },
    { t: "SEN", a: "Supplementary Explanatory Notes|SEN AHTN", c: "hs", d: "Catatan penjelasan tambahan ASEAN untuk pos tarif 8 digit AHTN. Contoh: SEN 2701.12.10 menjelaskan arti coking coal." },
    { t: "WCO Trade Tools", a: "wcotradetools", c: "hs", d: "Situs resmi WCO untuk membaca nomenklatur HS, catatan, dan perbandingan antar-edisi. Sebagian isinya perlu berlangganan.", x: "https://www.wcotradetools.org/en/harmonized-system" },
    { t: "Klasifikasi barang", a: "penetapan klasifikasi", c: "hs", d: "Proses menentukan kode HS suatu barang. Di Indonesia, penetapan resmi adalah kewenangan DJBC; eksportir dapat meminta penetapan klasifikasi sebelum ekspor (advance ruling)." },

    // ---------- kebijakan ----------
    { t: "Komoditas SDA Strategis", a: "SDA Strategis|Komoditas Sumber Daya Alam Strategis", c: "reg", d: "Komoditas sumber daya alam yang ditetapkan Pemerintah dengan mempertimbangkan kepentingan nasional, stabilitas ekonomi, kebutuhan dalam negeri, dan/atau pengelolaan SDA strategis (PP 24/2026). Tahap awal: batubara, kelapa sawit, dan paduan besi.", go: "sda" },
    { t: "BUMN Ekspor", a: "", c: "reg", d: "BUMN yang mendapat penugasan khusus dari Pemerintah untuk melaksanakan ekspor Komoditas SDA Strategis. Dapat bertindak sebagai pemilik barang atau perantara tunggal, menentukan harga jual, dan menentukan margin dalam tingkat kewajaran.", go: "sda" },
    { t: "PT DSI", a: "PT Danantara Sumberdaya Indonesia|DSI|Danantara Sumberdaya Indonesia", c: "reg", d: "BUMN Ekspor yang ditugaskan melaksanakan ekspor Komoditas SDA Strategis menurut PP 24/2026.", go: "sda" },
    { t: "Perantara tunggal", a: "", c: "reg", d: "Peran BUMN Ekspor saat barang tetap milik produsen, tetapi seluruh ekspornya harus melalui BUMN Ekspor." },
    { t: "Masa transisi", a: "", c: "reg", d: "1 Juni s.d. 31 Desember 2026: pelaku usaha selain BUMN Ekspor masih dapat mengekspor melalui BUMN Ekspor dengan izin yang ada. Mulai 1 Januari 2027 ekspor hanya oleh BUMN Ekspor, kecuali pengecualian.", go: "alur" },
    { t: "Kementerian Perdagangan", a: "Kemendag", c: "reg", d: "Kementerian yang menerbitkan ketiga Permendag dan perizinan ekspor (ET, PE, Suket) melalui Direktorat Jenderal Perdagangan Luar Negeri." },
    { t: "DJBC", a: "Direktorat Jenderal Bea dan Cukai|Bea Cukai", c: "reg", d: "Instansi di Kementerian Keuangan yang menerima pemberitahuan pabean ekspor, meneliti dokumen dan barang, memungut bea keluar, dan berwenang menetapkan klasifikasi barang." },
    { t: "Bea keluar", a: "BK", c: "reg", d: "Pungutan negara atas barang ekspor tertentu, ditetapkan dengan PMK. Untuk sawit, besarnya mengikuti harga referensi." },
    { t: "BPDP", a: "Badan Pengelola Dana Perkebunan|tarif layanan BPDP|pungutan ekspor", c: "reg", d: "Badan layanan umum yang memungut tarif layanan (pungutan ekspor) atas produk sawit; dananya dipakai antara lain untuk peremajaan kebun dan program biodiesel." },
    { t: "Neraca komoditas", a: "", c: "reg", d: "Data pasokan dan kebutuhan suatu komoditas nasional yang dipakai pemerintah sebagai dasar menerbitkan izin ekspor-impor." },
    { t: "Daerah Pabean", a: "", c: "reg", d: "Wilayah Indonesia (darat, perairan, udara) serta tempat tertentu di ZEE dan landas kontinen tempat UU Kepabeanan berlaku. Ekspor = mengeluarkan barang dari Daerah Pabean." },
    { t: "KPBPB", a: "Kawasan Perdagangan Bebas dan Pelabuhan Bebas|FTZ", c: "reg", d: "Kawasan yang terpisah dari Daerah Pabean (mis. Batam). Pengeluaran Komoditas SDA Strategis dari KPBPB ke luar negeri tetap terkena ketentuan ketiga Permendag." },
    { t: "KEK", a: "Kawasan Ekonomi Khusus", c: "reg", d: "Kawasan dengan fasilitas tertentu. Pengeluaran dari KEK ke luar Daerah Pabean juga terkena ketentuan ekspor SDA Strategis." },
    { t: "Tempat Penimbunan Berikat", a: "TPB|Kawasan Berikat", c: "reg", d: "Tempat menimbun barang dengan penangguhan bea masuk (mis. Kawasan Berikat). Ekspor dari TPB juga terkena ketentuan." },
    { t: "DHE", a: "Devisa Hasil Ekspor", c: "reg", d: "Uang valuta asing hasil ekspor. Data DHE Komoditas SDA Strategis dialirkan untuk pengawasan pelaksanaan PP 24/2026." },

    // ---------- perizinan & sistem ----------
    { t: "Eksportir Terdaftar", a: "ET|ET Batubara", c: "izin", d: "Perizinan Berusaha di bidang ekspor berupa bukti pendaftaran eksportir. Wajib untuk ekspor batubara (ET Batubara) dan dipakai sebagai dokumen pelengkap pabean.", go: "pmd15" },
    { t: "Persetujuan Ekspor", a: "PE", c: "izin", d: "Izin dari Menteri Perdagangan untuk melakukan ekspor. Untuk sawit, PE terbit otomatis berbasis Hak Ekspor, berlaku untuk satu kali pemberitahuan pabean ekspor, dan masa berlaku 6 bulan (PE Program MGR).", go: "pmd16" },
    { t: "Laporan Surveyor", a: "LS", c: "izin", d: "Dokumen hasil verifikasi atau penelusuran teknis barang oleh surveyor, menyatakan barang ekspor sesuai ketentuan. Dikirim surveyor lewat INATRADE ke SINSW.", go: "dokumen" },
    { t: "Verifikasi atau Penelusuran Teknis", a: "VPTI|verifikasi teknis", c: "izin", d: "Pemeriksaan dan/atau pemastian barang (jenis, mutu/kadar, jumlah) oleh surveyor sebelum ekspor." },
    { t: "Surveyor", a: "", c: "izin", d: "Perusahaan survei yang mendapat otorisasi dari Menteri Perdagangan untuk melakukan verifikasi atau penelusuran teknis ekspor." },
    { t: "Surat Keterangan", a: "Suket", c: "izin", d: "Untuk paduan besi Lampiran II: surat yang dipegang eksportir selain BUMN Ekspor, berdasarkan konfirmasi dari BUMN Ekspor (nama eksportir, pos tarif, uraian, masa berlaku). Untuk sawit: surat keterangan bagi ekspor bukan untuk usaha (pameran, contoh, penelitian, hibah).", go: "pmd17" },
    { t: "Hak Ekspor", a: "", c: "izin", d: "Hak yang dimiliki pelaku usaha atau BUMN Ekspor sebagai dasar permohonan PE sawit. Diperoleh dari pemenuhan DMO minyak goreng MINYAKITA (Program MGR) atau partisipasi Program Percepatan.", go: "pmd16" },
    { t: "Program MGR", a: "MGR|Minyak Goreng Rakyat", c: "izin", d: "Program pemerintah menyediakan minyak goreng rakyat dengan harga di bawah atau sama dengan HET, diperoleh dari kewajiban DMO minyak goreng." },
    { t: "DMO", a: "domestic market obligation|kewajiban pasok dalam negeri", c: "izin", d: "Kewajiban memasok sebagian produksi ke pasar dalam negeri. Untuk sawit, realisasi DMO minyak goreng MINYAKITA yang dilaporkan di SIMIRAH menjadi dasar Hak Ekspor." },
    { t: "MINYAKITA", a: "", c: "izin", d: "Merek dagang minyak goreng milik Ditjen Perdagangan Dalam Negeri Kemendag, dipakai untuk Program MGR." },
    { t: "SIMIRAH", a: "", c: "izin", d: "Sistem informasi untuk menyampaikan dan menyajikan data minyak goreng rakyat, terintegrasi dengan Sistem Informasi Industri Nasional." },
    { t: "Program Percepatan", a: "", c: "izin", d: "Program percepatan penyaluran CPO, RBDPO, RBDPL, UCO, dan Residu melalui ekspor untuk menjaga harga TBS pekebun. Hak Ekspornya diatur dengan Permendag tersendiri." },
    { t: "Pengalihan Hak Ekspor", a: "", c: "izin", d: "Pemindahan Hak Ekspor RBDPL Program MGR ke BUMN Ekspor atau pelaku usaha lain melalui SINSW; ke pelaku usaha hanya sampai 31 Desember 2026." },
    { t: "Konversi Hak Ekspor", a: "", c: "izin", d: "Mengubah Hak Ekspor RBDPL Program MGR menjadi Hak Ekspor CPO, RBDPO, UCO, atau Residu, secara elektronik di SINSW." },
    { t: "Laporan realisasi", a: "laporan realisasi ekspor", c: "izin", d: "Laporan bulanan atas PE/ET/Suket, baik terealisasi maupun tidak. Untuk sawit paling lambat tanggal 15 bulan berikutnya lewat SINSW." },
    { t: "SINSW", a: "Sistem Indonesia National Single Window|INSW", c: "izin", d: "Sistem elektronik terpadu yang menyatukan dokumen kepabeanan, perizinan, karantina, dan pelabuhan. Permohonan PE dan Suket diajukan lewat SINSW." },
    { t: "LNSW", a: "Lembaga National Single Window", c: "izin", d: "Lembaga pengelola SINSW. Menjalankan validasi antara data perizinan dan pemberitahuan pabean." },
    { t: "INATRADE", a: "Sistem INATRADE", c: "izin", d: "Sistem layanan perdagangan Kemendag (inatrade.kemendag.go.id). Penerbitan ET, PE, Suket, dan penerimaan LS diproses di sini lalu diteruskan ke SINSW." },
    { t: "Sistem OSS", a: "OSS|Online Single Submission", c: "izin", d: "Sistem perizinan berusaha berbasis risiko. Data NPWP eksportir di SINSW berasal dari OSS." },
    { t: "NIB", a: "Nomor Induk Berusaha", c: "izin", d: "Identitas pelaku usaha dari OSS, dipakai di semua perizinan." },
    { t: "CEISA", a: "", c: "izin", d: "Sistem layanan kepabeanan DJBC tempat pemberitahuan pabean ekspor diproses." },
    { t: "Pemberitahuan Pabean Ekspor", a: "PEB|PPE|pemberitahuan ekspor barang", c: "izin", d: "Pernyataan eksportir kepada kantor pabean tentang barang yang akan diekspor (jenis, kode HS, jumlah, nilai, tujuan). Data izin (ET/PE/LS/Suket) dicocokkan dengan dokumen ini.", go: "dokumen" },
    { t: "Dokumen pelengkap pabean", a: "", c: "izin", d: "Dokumen yang wajib dilampirkan atau dirujuk saat menyampaikan pemberitahuan pabean, misalnya ET, PE, LS, atau Suket." },
    { t: "Kode QR", a: "quick response|QR", c: "izin", d: "Kode yang tercantum di PE dan Suket elektronik untuk memastikan keaslian dokumen." },
    { t: "IUP Operasi Produksi", a: "IUP OP|IUP", c: "izin", d: "Izin Usaha Pertambangan tahap operasi produksi, dasar bagi penambang untuk menjual hasil tambang." },
    { t: "IUPK", a: "IUPK Operasi Produksi", c: "izin", d: "Izin Usaha Pertambangan Khusus (mis. kelanjutan kontrak), termasuk IUPK sebagai kelanjutan operasi PKP2B." },
    { t: "PKP2B", a: "Perjanjian Karya Pengusahaan Pertambangan Batubara", c: "izin", d: "Kontrak batubara generasi lama; setelah berakhir dilanjutkan sebagai IUPK." },
    { t: "IUP OPK Pengangkutan dan Penjualan", a: "IUP Operasi Produksi Khusus untuk Pengangkutan dan Penjualan|Izin Pengangkutan dan Penjualan", c: "izin", d: "Izin bagi badan usaha yang membeli, mengangkut, dan menjual hasil tambang tanpa menambang sendiri (trader). BUMN Ekspor batubara dan paduan besi disyaratkan memiliki izin ini." },
    { t: "IUI", a: "Izin Usaha Industri", c: "izin", d: "Perizinan berusaha sektor perindustrian, mis. untuk smelter yang memproduksi paduan besi." },

    // ---------- batubara ----------
    { t: "Antrasit", a: "anthracite", c: "bb", d: "Batu bara peringkat tertinggi: keras, mengilap, karbon tinggi. Menurut HS: zat terbang dmmf tidak lebih dari 14 %.", x: "Kode 2701.11.00" },
    { t: "Batu bara bitumen", a: "bituminous coal|batubara bitumen", c: "bb", d: "Menurut Catatan Subpos 2 Bab 27: zat terbang dmmf > 14 % dan nilai kalor moist mmf ≥ 5.833 kcal/kg.", x: "Subpos 2701.12" },
    { t: "Coking coal", a: "batu bara kokas|metallurgical coal|batu bara metalurgi", c: "bb", d: "Batu bara bitumen yang dapat dibuat kokas untuk tanur tiup pabrik baja; ciri utamanya daya kokas (caking). BTKI versi Indonesia menulisnya 'Batu bara bahan bakar'.", x: "2701.12.10" },
    { t: "Batu bara termal", a: "steam coal|thermal coal", c: "bb", d: "Batu bara untuk dibakar menghasilkan panas/listrik. Bila bitumen masuk 2701.12.90; bila peringkat lebih rendah 2701.19.00." },
    { t: "Sub-bituminus", a: "sub-bituminous", c: "bb", d: "Peringkat batu bara di antara lignit dan bitumen. Sebagian besar batu bara ekspor Indonesia termasuk di sini; dalam HS umumnya masuk 2701.19.00." },
    { t: "Lignit", a: "lignite|batu bara coklat|brown coal|batu bara muda", c: "bb", d: "Batu bara peringkat paling rendah, kadar air bawaan tinggi, warna coklat. HS tidak memberi angka batas; praktik umum memakai klasifikasi peringkat (mis. ASTM D388).", x: "Pos 27.02" },
    { t: "Gambut", a: "peat", c: "bb", d: "Bahan tumbuhan yang terkarbonisasi sebagian, ringan dan berserat; tahap paling awal pembentukan batu bara.", x: "Pos 27.03" },
    { t: "Kokas", a: "coke|semi-kokas", c: "bb", d: "Residu padat hasil pemanasan batu bara tanpa udara. Masuk pos 27.04 dan tidak diatur Permendag 15/2026." },
    { t: "Zat terbang", a: "volatile matter|VM", c: "bb", d: "Bagian batu bara yang menguap saat dipanaskan tanpa udara (±900 °C). Makin tinggi peringkat batu bara, makin rendah zat terbangnya. Batas antrasit 14 % (dmmf)." },
    { t: "Nilai kalor", a: "calorific value|CV|GCV", c: "bb", d: "Panas yang dihasilkan bila batu bara dibakar, dalam kcal/kg. Di perdagangan dinyatakan GAR (as received), ADB (air dried), atau NAR; HS memakai basis lembap bebas mineral." },
    { t: "dmmf", a: "dry mineral-matter-free|kering bebas mineral", c: "bb", d: "Basis perhitungan seolah-olah batu bara tanpa air dan tanpa zat mineral. Dipakai Catatan Subpos 1 & 2 Bab 27 untuk zat terbang." },
    { t: "moist mmf", a: "moist mineral-matter-free|lembap bebas mineral", c: "bb", d: "Basis perhitungan nilai kalor dengan air bawaan tetap dihitung, tetapi zat mineral dikeluarkan. Dipakai untuk batas 5.833 kcal/kg." },
    { t: "GAR", a: "gross as received", c: "bb", d: "Nilai kalor kotor pada kondisi seperti diterima (termasuk seluruh kadar air). Satuan dagang batu bara Indonesia yang paling umum." },
    { t: "Aglomerasi", a: "diaglomerasi|briket|ovoid", c: "bb", d: "Memadatkan butiran halus menjadi gumpalan (briket, ovoid, pelet), dengan atau tanpa pengikat. Briket batu bara (2701.20.00) tidak diatur Permendag 15/2026." },
    { t: "Indeks muai bebas", a: "CSN|Crucible Swelling Number|FSI", c: "bb", d: "Angka yang menunjukkan seberapa besar batu bara mengembang saat dipanaskan; tanda daya kokas. Coking coal umumnya CSN 6–9." },

    // ---------- sawit ----------
    { t: "CPO", a: "Crude Palm Oil|minyak sawit mentah", c: "sw", d: "Minyak dari daging buah sawit yang belum dimurnikan, warna merah-oranye karena karotenoid. Kelompok CPO di Permendag 16/2026 juga mencakup palm mesocarp oil, red palm oil, degummed palm mesocarp oil, dan low-FFA CPO.", x: "1511.10.00" },
    { t: "RBDPO", a: "Refined, Bleached, and Deodorized Palm Oil|minyak sawit dimurnikan", c: "sw", d: "CPO yang sudah dimurnikan (degumming, pemucatan, deodorisasi), belum difraksinasi.", x: "ex 1511.90.20" },
    { t: "RBDPL", a: "Refined, Bleached, and Deodorized Palm Olein|olein|palm olein", c: "sw", d: "Fraksi cair dari RBDPO, bahan utama minyak goreng.", x: "ex 1511.90.36 / .37 / .39" },
    { t: "Super olein", a: "", c: "sw", d: "Olein hasil fraksinasi ganda dengan angka iodin lebih tinggi (umumnya ≥ 60), lebih jernih pada suhu dingin." },
    { t: "Stearin", a: "palm stearin|RBD stearin", c: "sw", d: "Fraksi padat minyak sawit. Pos tarif 1511.90.31/.32 tidak tercantum di Lampiran Permendag 16/2026." },
    { t: "Fraksinasi", a: "", c: "sw", d: "Pemisahan minyak menjadi fraksi cair (olein) dan padat (stearin) dengan pendinginan terkendali lalu penyaringan. Tidak mengubah susunan kimia, jadi tetap pos 15.11." },
    { t: "UCO", a: "Used Cooking Oil|minyak jelantah|jelantah", c: "sw", d: "Minyak goreng bekas pakai. Sudah dipanaskan berulang sehingga teroksidasi dan terpolimerisasi sebagian, dan sering campuran beberapa minyak; karena itu masuk pos 15.18.", x: "ex 1518.00.14 dst." },
    { t: "Residu", a: "residu produk turunan kelapa sawit", c: "sw", d: "Dalam Permendag 16/2026: kelompok POME oil, HAPOR, dan EFB oil, dengan pos tarif ex 2306.60.90 dan ex 2306.90.90." },
    { t: "POME oil", a: "Palm Oil Mill Effluent Oil|minyak limbah cair PKS", c: "sw", d: "Minyak yang dikutip kembali dari limbah cair pabrik kelapa sawit (fat pit dan kolam). Asam lemak bebasnya tinggi.", go: "bab15" },
    { t: "HAPOR", a: "High Acid Palm Oil Residue|PAO|palm acid oil", c: "sw", d: "Minyak residu dengan asam lemak bebas sangat tinggi (sering > 50 %), dikutip dari kolam limbah tahap lanjut." },
    { t: "EFB oil", a: "Empty Fruit Bunch Oil|minyak tandan kosong", c: "sw", d: "Minyak yang diperas dari tandan kosong sawit, kotoran dan asam lemak bebas tinggi." },
    { t: "PKS", a: "pabrik kelapa sawit|palm oil mill", c: "sw", d: "Pabrik yang mengolah tandan buah segar menjadi CPO dan inti sawit." },
    { t: "Minyak inti sawit", a: "PKO|palm kernel oil", c: "sw", d: "Minyak dari inti (biji) sawit, berbeda dari minyak daging buah. Masuk pos 15.13 dan tidak diatur Permendag 16/2026, kecuali sebagai bahan jelantah." },
    { t: "Angka iodin", a: "iodine value|bilangan iodin", c: "lab", d: "Ukuran ketidakjenuhan minyak (gram iodin per 100 g). Makin tinggi, makin cair. Dipakai membedakan pos tarif 1511.90.37 (IV 55–<60) dari .39." },
    { t: "Asam lemak bebas", a: "ALB|FFA|free fatty acid", c: "lab", d: "Asam lemak yang lepas dari trigliserida karena kerusakan minyak. CPO standar ≤ 5 %; minyak residu bisa > 50 %." },
    { t: "Trigliserida", a: "", c: "lab", d: "Bentuk utama molekul minyak dan lemak: tiga asam lemak terikat pada gliserol." },
    { t: "Denaturasi", a: "didenaturasi|inedible", c: "sw", d: "Menambahkan bahan agar minyak tidak layak dimakan. Menurut Catatan 3 Bab 15, minyak yang sekadar didenaturasi tetap di pos minyak asalnya." },

    // ---------- paduan besi ----------
    { t: "Paduan fero", a: "ferro-alloy|ferroalloy|fero alloy|paduan besi", c: "fe", d: "Menurut Catatan 1(c) Bab 72: paduan dalam bentuk pig, blok, bongkah, butir, atau bubuk, dipakai sebagai bahan tambahan pembuatan paduan lain atau deoksidan, mengandung ≥ 4 % Fe dan salah satu: > 10 % Cr, > 30 % Mn, > 3 % P, > 8 % Si, atau total > 10 % unsur lain (bukan karbon; Cu maksimum 10 %).", go: "bab72" },
    { t: "Besi pig", a: "pig iron|besi kasar", c: "fe", d: "Menurut Catatan 1(a) Bab 72: paduan besi-karbon yang tidak dapat ditempa, C > 2 %, dengan unsur lain dalam batas (Cr ≤ 10 %, Mn ≤ 6 %, P ≤ 3 %, Si ≤ 8 %, total unsur lain ≤ 10 %).", x: "Pos 72.01" },
    { t: "Besi pig paduan", a: "alloy pig iron", c: "fe", d: "Besi pig dengan Cr > 0,2 %, Cu > 0,3 %, Ni > 0,3 %, atau Al/Mo/Ti/W/V > 0,1 % (Catatan Subpos 1(a) Bab 72).", x: "7201.50.00" },
    { t: "Besi cermin", a: "spiegeleisen", c: "fe", d: "Besi pig dengan Mn > 6 % tetapi ≤ 30 %. Masuk 7201.50, bukan paduan fero." },
    { t: "Besi spons", a: "sponge iron|DRI|direct reduced iron|reduksi langsung", c: "fe", d: "Produk besi dari reduksi bijih tanpa peleburan; berpori dan kasar permukaannya.", x: "Pos 72.03" },
    { t: "Feronikel", a: "FeNi|fero nikel|ferro-nickel|fero-nikel", c: "fe", d: "Paduan besi-nikel untuk baja tahan karat. Sebagai paduan fero biner, nikel harus > 10 % (Catatan Subpos 2 Bab 72).", x: "7202.60.00" },
    { t: "NPI", a: "nickel pig iron|besi pig nikel", c: "fe", d: "Besi berkadar nikel rendah-menengah (umumnya 4–15 % Ni) hasil peleburan bijih laterit di tanur tiup atau RKEF. Kodenya bergantung pada kadar Ni dan unsur lain." },
    { t: "Luppen", a: "nugget FeNi|luppen FeNi", c: "fe", d: "Butiran besi-nikel hasil proses reduksi dalam tanur putar (rotary kiln) tanpa peleburan penuh, kemudian dipisahkan dari terak." },
    { t: "Fero-mangan", a: "FeMn|ferromanganese|fero mangan", c: "fe", d: "Paduan besi-mangan (Mn > 30 %), deoksidan dan pemberi mangan pada baja.", x: "7202.11 / 7202.19" },
    { t: "Silikomangan", a: "SiMn|fero-silikon-mangan|ferro-silico-manganese", c: "fe", d: "Paduan terner Fe-Si-Mn (Mn > 30 % dan Si > 8 %).", x: "7202.30.00" },
    { t: "Fero-kromium", a: "FeCr|ferrochrome|ferro-chromium|fero kromium", c: "fe", d: "Paduan besi-kromium (Cr > 10 %) untuk baja tahan karat.", x: "7202.41 / 7202.49" },
    { t: "Fero-silikon", a: "FeSi|ferro-silicon|fero silikon", c: "fe", d: "Paduan besi-silikon (Si > 8 %). FeSi dengan Si > 55 % masuk 7202.21.", x: "7202.21 / 7202.29" },
    { t: "Paduan biner", a: "biner|terner|kuaterner", c: "fe", d: "Catatan Subpos 2 Bab 72: paduan fero disebut biner bila hanya satu unsur paduan melewati batas minimum Catatan 1(c); terner bila dua; kuaterner bila tiga. 'Unsur lain' yang tidak dirinci masing-masing harus > 10 %." },
    { t: "RKEF", a: "Rotary Kiln Electric Furnace", c: "fe", d: "Teknologi smelter nikel: bijih laterit dikeringkan dan direduksi di tanur putar, lalu dilebur di tanur listrik menjadi feronikel/NPI." },
    { t: "Smelter", a: "", c: "fe", d: "Fasilitas pengolahan dan pemurnian bijih menjadi logam atau paduan." }
  ];

  /* ---------------- tanya-jawab per halaman ---------------- */
  S.faq = {
    mulai: [
      ["Apa isi situs ini secara singkat?", "Panduan tentang tiga komoditas yang ekspornya kini diatur sebagai Komoditas SDA Strategis (batubara, kelapa sawit, paduan besi), terutama kode HS masing-masing: mengapa barang masuk kode itu, apa batasnya dengan kode tetangga, dan dokumen apa yang diperlukan saat ekspor."],
      ["Saya awam, mulai dari mana?", "Baca halaman 'SDA Strategis & BUMN Ekspor' untuk gambaran kebijakannya, lalu 'Dasar kode HS' untuk cara membaca kode. Setelah itu pilih bab komoditas yang Anda perlukan."],
      ["Apakah kode di situs ini resmi?", "Teks pos tarif dikutip dari BTKI 2022 dan daftar kode dari lampiran Permendag. Bagian berlabel 'Analisis penyusun' adalah pendapat untuk belajar, bukan penetapan resmi. Penetapan klasifikasi adalah kewenangan DJBC."]
    ],
    sda: [
      ["Kenapa ekspor harus lewat BUMN?", "PP 24/2026 menilai sumber daya alam strategis perlu dikelola langsung oleh negara sesuai Pasal 33 UUD 1945, agar hasil dan keuntungannya optimal untuk rakyat, pasokan dalam negeri stabil, dan nilai tambah meningkat."],
      ["Apakah perusahaan swasta masih bisa ekspor?", "Sampai 31 Desember 2026 bisa, tetapi melalui BUMN Ekspor dengan izin yang ada. Mulai 1 Januari 2027 hanya BUMN Ekspor, kecuali pelaku usaha yang punya kontrak atau perjanjian dengan Pemerintah berisi investasi, divestasi, dan pengolahan/pemurnian dalam negeri, dan diputuskan dalam rapat koordinasi."],
      ["Apakah komoditas lain bisa ditambahkan?", "Bisa. PP 24/2026 Pasal 2 menyebut penetapan dilakukan bertahap; komoditas berikutnya ditetapkan lewat rapat koordinasi tingkat menteri lalu diatur dengan Permendag."]
    ],
    pmd15: [
      ["Apakah briket batubara ikut diatur?", "Tidak. Lampiran hanya memuat 2701.11.00 sampai 2701.19.00, lignit 27.02, dan gambut 27.03. Briket batubara (2701.20.00) dan kokas (27.04) tidak tercantum."],
      ["Data apa yang dicocokkan antara LS dan PEB?", "Selain masa berlaku dan NPWP, lampiran menyebut elemen tambahan yang diteliti: jumlah barang dan satuan barang."],
      ["Apa yang terjadi dengan pengaturan batubara di Permendag 23/2023?", "Pasal 52C dan pengaturan batubara di Lampiran I Permendag 23/2023 (beserta perubahannya) dicabut sejak Permendag 15/2026 berlaku."]
    ],
    pmd16: [
      ["Kenapa izin ekspor sawit bergantung pada minyak goreng dalam negeri?", "Hak Ekspor Program MGR dihitung dari realisasi DMO minyak goreng MINYAKITA yang dilaporkan di SIMIRAH. Artinya, hak mengekspor diberikan sebanding dengan kontribusi memasok minyak goreng terjangkau di dalam negeri."],
      ["Berapa lama PE berlaku?", "PE Program MGR (huruf a–e) berlaku 6 bulan sejak terbit, untuk satu kali PEB. Sisa yang tidak terealisasi tidak kembali menjadi Hak Ekspor. Masa berlaku PE Program Percepatan ditetapkan Menteri."],
      ["Apakah RBD stearin diatur?", "Tidak tercantum. Lampiran hanya memuat ex 1511.90.20 (RBDPO) dan fraksi cair 1511.90.36/.37/.39. Pos tarif stearin (1511.90.31/.32) dan fraksi minyak tidak dimurnikan (1511.90.41–.49) tidak ada di lampiran."],
      ["Kenapa PE UCO dan Residu belum bisa diajukan?", "Pasal 42: layanan PE UCO dan Residu dihentikan sementara sampai ada rapat koordinasi kementerian/lembaga di bidang pangan (Pasal 4) yang menyepakati kebijakannya, termasuk alokasi."]
    ],
    pmd17: [
      ["Apa beda Lampiran I dan Lampiran II?", "Lampiran I berisi paduan besi yang wajib Laporan Surveyor (12 baris). Lampiran II berisi paduan besi yang diatur tanpa LS (fero-silikon-kromium, fero-niobium, paduan fero lainnya), dengan kewajiban lapor ke BUMN Ekspor dan, mulai 2027, Surat Keterangan bagi eksportir non-BUMN."],
      ["Apakah ada paduan besi yang dilarang ekspor?", "Pasal 2 ayat (3): paduan besi yang dilarang ekspornya mengikuti peraturan larangan ekspor (Permendag 22/2023 dan perubahannya)."]
    ],
    hsdasar: [
      ["Kenapa kode di Indonesia 8 digit, padahal HS 6 digit?", "Enam digit pertama adalah HS internasional (WCO). Digit 7–8 ditambahkan ASEAN (AHTN) untuk rincian yang dibutuhkan negara anggota. BTKI memakai 8 digit tersebut."],
      ["Apa arti 'ex' di depan kode?", "Hanya sebagian barang di kode itu yang terkena aturan, yaitu yang cocok dengan uraian di lampiran. Contoh: ex 1511.90.20 hanya RBDPO, bukan semua minyak sawit dimurnikan."],
      ["Apakah nama dagang menentukan kode?", "Tidak. Kode ditentukan oleh sifat dan komposisi barang menurut teks pos dan catatan (KUMHS 1). 'POME oil' atau 'nickel pig iron' adalah nama dagang; kodenya bergantung hasil uji."]
    ],
    bab27: [
      ["Batu bara Indonesia masuk kode yang mana?", "Sebagian besar batu bara termal Indonesia berperingkat sub-bituminus dengan nilai kalor moist mmf di bawah 5.833 kcal/kg, sehingga umumnya 2701.19.00. Batu bara GAR tinggi bisa 2701.12.90, dan coking coal 2701.12.10. Pastikan dengan hasil uji dan konversi basis."],
      ["Kenapa nilai kalor di kontrak tidak bisa langsung dibandingkan dengan 5.833?", "Kontrak memakai GAR/ADB/NAR yang masih memuat abu (dan sebagian air), sedangkan Catatan Subpos memakai basis lembap bebas mineral. Abu tidak menghasilkan panas, jadi setelah dikeluarkan angkanya naik."]
    ],
    bab15: [
      ["Kenapa jelantah ada di enam pos tarif?", "Jelantah bisa berasal dari satu jenis minyak (sawit saja → .14, inti sawit → .19), campuran minyak nabati berbeda (.32, .38), campuran nabati dan hewani (.60), atau sisanya (.90). Lampiran mencantumkan semuanya dengan 'ex' agar hanya jelantah sawit/inti sawit yang terkena."],
      ["POME oil itu minyak, kenapa kodenya 23.06?", "Itu kode yang dipakai lampiran Permendag 16/2026. Menurut analisis penyusun, teks pos 23.06 (residu padat) dan Catatan Penjelasannya kurang cocok untuk minyak cair; lihat penjelasan lengkap di kartu kode 2306.60.90."]
    ],
    bab72: [
      ["Apakah nickel pig iron sama dengan feronikel?", "Secara dagang sering disamakan, tetapi kode HS bergantung komposisi. NPI berkadar nikel > 10 % memenuhi definisi paduan fero (7202.60). NPI berkadar nikel ≤ 10 % dengan karbon > 2 % lebih dekat ke definisi besi pig paduan (7201.50)."],
      ["Kenapa syarat lampiran memakai '% Fe', bukan kadar unsur paduannya?", "Uraian lampiran untuk beberapa paduan (FeSi, FeCr, FeMo, FeW, FeV, FeSiTi) memakai batas Fe ≥ 75 %. Ini membatasi baris tersebut pada paduan berkadar unsur paduan relatif rendah. Paduan komersial berkadar tinggi (mis. FeSi75 dengan ±75 % Si) perlu dicek apakah tercakup."]
    ],
    alur: [
      ["Siapa yang mengisi PEB setelah 2027?", "Mengikuti peraturan kepabeanan yang berlaku. Situs ini tidak memuat rancangan peraturan yang masih dibahas; periksa ketentuan terbaru dari DJBC dan Kemendag."],
      ["Apa yang diperiksa saat PEB diajukan?", "Kecocokan data izin (nomor & tanggal, pos tarif/HS, jumlah & satuan, pelabuhan muat untuk PE sawit), masa berlaku izin, dan NPWP eksportir dari OSS. Uraian barang juga diteliti."]
    ]
  };

  /* ---------------- bank soal ----------------
     q: soal, o: pilihan, a: indeks jawaban benar, e: penjelasan, t: topik */
  S.quiz = [
    { t: "Kebijakan", q: "Tiga Komoditas SDA Strategis tahap awal menurut PP 24/2026 adalah…", o: ["Batubara, nikel, timah", "Batubara, kelapa sawit, paduan besi", "Kelapa sawit, karet, kakao", "Batubara, bauksit, tembaga"], a: 1, e: "Pasal 2 ayat (3) PP 24/2026: batubara, kelapa sawit, dan ferro alloy (paduan besi)." },
    { t: "Kebijakan", q: "Mulai tanggal berapa Komoditas SDA Strategis hanya dapat diekspor oleh BUMN Ekspor (tanpa jalur transisi)?", o: ["1 Juni 2026", "31 Desember 2026", "1 Januari 2027", "1 Januari 2028"], a: 2, e: "Masa transisi berakhir 31 Desember 2026; ekspor setelahnya hanya oleh BUMN Ekspor (kecuali pengecualian)." },
    { t: "Kebijakan", q: "Pengecualian dari kewajiban ekspor oleh BUMN Ekspor dapat diberikan kepada pelaku usaha yang memiliki kontrak dengan Pemerintah yang memuat paling sedikit…", o: ["Investasi, divestasi, dan pengolahan/pemurnian dalam negeri", "Ekspor minimal 1 juta ton", "Kepemilikan kapal sendiri", "Sertifikat ISO"], a: 0, e: "Pasal 4 ayat (2) PP 24/2026 dan Pasal 8 Permendag 17/2026." },
    { t: "Kode HS", q: "Berapa digit kode HS yang sama di seluruh dunia?", o: ["2", "4", "6", "8"], a: 2, e: "Enam digit (subpos) adalah tingkat internasional WCO. Digit 7–8 adalah tambahan ASEAN (AHTN)." },
    { t: "Kode HS", q: "Arti tanda 'ex' di depan pos tarif dalam lampiran peraturan adalah…", o: ["Barang wajib diekspor", "Hanya sebagian barang di pos tarif itu yang diatur", "Pos tarif sudah dihapus", "Barang dikecualikan dari aturan"], a: 1, e: "'ex' = hanya barang yang cocok dengan uraian di lampiran." },
    { t: "Kode HS", q: "Aturan KUMHS yang harus dipakai pertama kali adalah…", o: ["Aturan 3(b) sifat utama", "Aturan 1: teks pos dan catatan", "Aturan 4: barang paling mirip", "Aturan 6: tingkat subpos"], a: 1, e: "Klasifikasi selalu dimulai dari teks pos dan Catatan Bagian/Bab (KUMHS 1)." },
    { t: "Batubara", q: "Menurut Catatan Subpos 1 Bab 27, antrasit adalah batu bara dengan zat terbang (dmmf)…", o: ["≤ 14 %", "> 14 %", "≥ 30 %", "≤ 5 %"], a: 0, e: "Antrasit: volatile matter tidak lebih dari 14 % pada basis kering bebas mineral." },
    { t: "Batubara", q: "Batas nilai kalor batu bara bitumen (moist mmf) menurut Catatan Subpos 2 Bab 27 adalah…", o: ["≥ 4.200 kcal/kg", "≥ 5.000 kcal/kg", "≥ 5.833 kcal/kg", "≥ 6.300 kcal/kg"], a: 2, e: "Bersama zat terbang dmmf > 14 %." },
    { t: "Batubara", q: "Pos tarif 2701.12.10 dalam teks Inggris BTKI adalah…", o: ["Steam coal", "Coking coal", "Lignite", "Briquettes"], a: 1, e: "Teks Indonesia 'Batu bara bahan bakar', teks Inggris 'Coking coal'. SEN AHTN menjelaskannya sebagai batu bara untuk membuat kokas." },
    { t: "Batubara", q: "Manakah yang TIDAK tercantum di Lampiran Permendag 15/2026?", o: ["Lignit diaglomerasi", "Gambut", "Briket batu bara (2701.20.00)", "Antrasit"], a: 2, e: "Briket batu bara dan kokas tidak tercantum." },
    { t: "Batubara", q: "Dokumen yang diwajibkan untuk ekspor batubara menurut Permendag 15/2026 adalah…", o: ["PE dan Hak Ekspor", "ET Batubara dan Laporan Surveyor", "Suket saja", "Tidak ada"], a: 1, e: "Lampiran mencentang ET dan LS untuk semua 8 pos tarif." },
    { t: "Batubara", q: "Masa berlaku ET Batubara untuk BUMN Ekspor adalah…", o: ["6 bulan", "1 tahun", "3 tahun (atau sesuai masa izin usaha bila lebih pendek)", "Tanpa batas"], a: 2, e: "Untuk non-BUMN Ekspor: sampai 31 Desember 2026." },
    { t: "Sawit", q: "Lima kelompok Produk Turunan Kelapa Sawit yang diatur Permendag 16/2026 adalah…", o: ["CPO, PKO, PFAD, biodiesel, gliserin", "CPO, RBDPO, RBDPL, UCO, Residu", "TBS, CPO, olein, stearin, PKE", "CPO, margarin, sabun, oleokimia, biodiesel"], a: 1, e: "Pasal 2 ayat (3)." },
    { t: "Sawit", q: "Pos tarif CPO di Permendag 16/2026 adalah…", o: ["ex 1511.10.00", "1511.10.00 (tanpa ex)", "1513.21.10", "1511.90.20"], a: 1, e: "Ditulis tanpa 'ex', jadi seluruh pos tarif 1511.10.00 diatur." },
    { t: "Sawit", q: "Olein sawit dalam jeriken 18 L (berat bersih < 25 kg) berkode…", o: ["1511.90.36", "1511.90.37", "1511.90.39", "1517.90.90"], a: 0, e: "Fraksi cair minyak dimurnikan, kemasan berat bersih ≤ 25 kg." },
    { t: "Sawit", q: "Pos tarif 1511.90.37 dibedakan dari 1511.90.39 berdasarkan…", o: ["Warna", "Angka iodin 55–<60", "Negara tujuan", "Kadar air"], a: 1, e: "Uraian .37: 'dengan nilai iodine 55 atau lebih tetapi kurang dari 60'." },
    { t: "Sawit", q: "Dasar Hak Ekspor PE Program MGR adalah…", o: ["Luas kebun", "Realisasi DMO minyak goreng MINYAKITA yang dilaporkan di SIMIRAH", "Kapasitas pabrik", "Nilai ekspor tahun lalu"], a: 1, e: "Pasal 6 ayat (3) Permendag 16/2026." },
    { t: "Sawit", q: "Berapa masa berlaku PE CPO/RBDPO/RBDPL Program MGR?", o: ["30 hari", "3 bulan", "6 bulan", "1 tahun"], a: 2, e: "Pasal 13 ayat (5): 6 bulan sejak terbit." },
    { t: "Sawit", q: "Laporan realisasi ekspor sawit wajib disampaikan paling lambat…", o: ["Tanggal 5 bulan berikutnya", "Tanggal 15 bulan berikutnya", "Akhir tahun", "Sebelum muat barang"], a: 1, e: "Pasal 23 ayat (2), melalui SINSW." },
    { t: "Sawit", q: "Menurut Catatan Penjelasan 23.06, 'oil dregs' (endapan minyak) diklasifikasikan di…", o: ["23.06", "15.22", "27.10", "38.26"], a: 1, e: "Catatan Penjelasan 23.06 mengecualikan oil dregs ke 15.22; Catatan 4 Bab 15 juga memasukkannya ke 15.22." },
    { t: "Sawit", q: "Minyak sawit dimurnikan yang didenaturasi (inedible RBDPO) tetap di pos 15.11 karena…", o: ["KUMHS 5", "Catatan 3 Bab 15", "Catatan Subpos 2 Bab 27", "Permendag menyatakannya"], a: 1, e: "Minyak yang sekadar didenaturasi diklasifikasikan bersama minyak yang tidak didenaturasi." },
    { t: "Paduan besi", q: "Kadar besi minimum agar suatu paduan dapat disebut paduan fero (Catatan 1(c) Bab 72) adalah…", o: ["2 %", "4 %", "10 %", "50 %"], a: 1, e: "Mengandung 4 % atau lebih unsur besi." },
    { t: "Paduan besi", q: "Agar dihitung sebagai fero-nikel biner, kadar nikel harus…", o: ["> 2 %", "> 4 %", "> 8 %", "> 10 %"], a: 3, e: "Catatan Subpos 2 Bab 72: 'unsur lain' yang tidak dirinci di Catatan 1(c) masing-masing harus melebihi 10 %." },
    { t: "Paduan besi", q: "Paduan Fe-Mn-Si dengan Mn 65 % dan Si 17 % berkode…", o: ["7202.11.00", "7202.21.00", "7202.30.00", "7202.99.00"], a: 2, e: "Dua unsur melewati batas (Mn > 30 %, Si > 8 %) → terner fero-silikon-mangan." },
    { t: "Paduan besi", q: "Paduan besi yang diatur TANPA Laporan Surveyor (Lampiran II Permendag 17/2026) adalah…", o: ["Feronikel", "Fero-mangan", "Fero-silikon-kromium, fero-niobium, paduan fero lainnya", "Fero-vanadium"], a: 2, e: "7202.50.00, 7202.93.00, 7202.99.00." },
    { t: "Paduan besi", q: "Besi berbentuk spons hasil reduksi bijih tanpa peleburan, yang tidak memenuhi definisi paduan fero, masuk pos…", o: ["72.01", "72.02", "72.03", "72.04"], a: 2, e: "Pos 72.03: produk fero hasil reduksi langsung dan produk besi spons lainnya." },
    { t: "Proses", q: "Elemen data yang diteliti antara PE sawit dan PEB paling sedikit meliputi…", o: ["Nomor & tanggal PE, pos tarif/HS, jumlah & satuan, pelabuhan muat", "Nama kapal saja", "Harga saja", "Nama pembeli saja"], a: 0, e: "Pasal 13 ayat (7) Permendag 16/2026; ditambah masa berlaku, uraian barang, dan NPWP." },
    { t: "Proses", q: "Laporan Surveyor dikirim ke SINSW melalui…", o: ["CEISA", "OSS", "INATRADE", "SIMIRAH"], a: 2, e: "Surveyor menyampaikan LS secara elektronik melalui INATRADE yang diteruskan ke SINSW." },
    { t: "Proses", q: "Ketentuan ekspor SDA Strategis juga berlaku untuk pengeluaran dari…", o: ["KPBPB, KEK, dan Tempat Penimbunan Berikat ke luar Daerah Pabean", "Gudang dalam negeri ke pabrik lain", "Pelabuhan ke pelabuhan dalam negeri", "Tidak ada"], a: 0, e: "Pasal 5 Permendag 15, Pasal 3 Permendag 16, Pasal 4 Permendag 17." }
  ];
})();
