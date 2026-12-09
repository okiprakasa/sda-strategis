# Peta Kode HS SDA Strategis: batubara, kelapa sawit, dan paduan besi

Situs dokumentasi interaktif (bahasa Indonesia, untuk orang awam) tentang barang yang diatur sebagai **Komoditas Sumber Daya Alam Strategis** oleh PP 24/2026 dan Permendag 15, 16, dan 17 Tahun 2026, dengan fokus utama pada **kode HS** (BTKI 2022 / AHTN 2022 / HS 2022) dan **proses ekspornya**.

## Cara membaca situs ini

- **Satu halaman per layar.** Menu kiri adalah alur belajar berurutan, dikelompokkan per bagian. Di ponsel, menu ada di tombol ☰.
- **Istilah dan kode bisa disentuh.** Istilah glosarium dan kode HS 8 digit di dalam teks diberi garis titik-titik; arahkan kursor (atau ketuk) untuk melihat artinya.
- **Pencarian** (tombol `/`) mencari halaman, subjudul, kode HS, istilah, dan tanya-jawab sekaligus.
- **Tautan langsung ke kode**: `#kode/2701.12.10` membuka Kamus kode pada pos tarif itu.

## Isi

| Bagian | Halaman |
|---|---|
| Overview | Panduan awal · Peta besar (Bagian → Bab → Pos → pos tarif) |
| A · Kebijakan | SDA Strategis & BUMN Ekspor (PP 24/2026) · Permendag 15: batubara · Permendag 16: kelapa sawit · Permendag 17: paduan besi · Perbandingan tiga Permendag |
| B · Kode HS | Dasar kode HS · Cara menentukan kode (KUMHS) · Bab 27: batubara · Bab 15 & 23: kelapa sawit · Bab 72: paduan besi · Kamus kode (35 pos tarif) · Tabel lampiran (36 baris) |
| C · Proses ekspor | Alur ekspor & para pihak · Alur per komoditas · Dokumen & pencocokan data dengan PEB |
| Tools | Cek batu bara (konversi Parr, Catatan Subpos Bab 27) · Cek paduan besi (Catatan 1(a)–(c) & Catatan Subpos Bab 72) · Cek kewajiban dokumen · Latihan soal · Glosarium |
| Appendix | Sumber & batasan · Ketentuan & penafian |

Bagian berlabel **"analisis penyusun"** (mis. pos 23.06 untuk POME oil/HAPOR, dan FeNi/NPI berkadar Ni ≤ 10 %) adalah pendapat untuk belajar, bukan penetapan DJBC. Lampiran Permendag tetap peraturan yang sah dan mengikat.

Situs ini 100% statis (HTML + CSS + JavaScript murni), tanpa build step dan tanpa dependensi eksternal.

## Struktur

```
index.html               ← semua halaman (<section class="page">, satu tampil pada satu waktu)
assets/css/style.css     ← gaya komponen dasar (tabel, kartu, callout)
assets/css/shell.css     ← tata letak, menu, kartu istilah, pencarian
assets/css/sda.css       ← komponen khusus situs ini: warna komoditas, pohon HS, kartu kode, alat bantu, alur
assets/js/sda-data.js    ← data: komoditas, peraturan, pohon HS (Bab 15/23/27/72), 36 baris lampiran, analisis 35 kode, contoh
assets/js/sda-teks.js    ← glosarium, tanya-jawab per halaman, bank soal latihan
assets/js/sda-app.js     ← menu, router, pencarian, kartu istilah, penampil data, kamus, tabel, alat bantu, kuis
assets/js/dokumen.js     ← remah roti, daftar isi halaman, tautan subjudul, lipatan bagian
unduh/                   ← naskah PDF Permendag 15, 16, 17 Tahun 2026 (salinan berkas JDIH Kemendag)
```

Halaman diisi otomatis lewat atribut di `index.html`:

| Atribut / wadah | Isi yang dibuat |
|---|---|
| `data-tree="27"` (`15`, `23`, `72`) | Pohon kode BTKI satu bab, dengan penanda Diatur / Sebagian (ex) / Tidak diatur |
| `data-rows="batubara"` (`sawit`, `besi`) | Baris lampiran Permendag untuk komoditas itu |
| `data-cards="batubara"` / `data-card="7202.60.00"` | Kartu analisis per pos tarif |
| `data-examples="sawit"` | Contoh barang di lapangan |
| `data-faq="bab27"` | Tanya-jawab dari `S.faq[id halaman]` |
| `#kamusApp`, `#tabelApp`, `#glosApp`, `#quizApp`, `#toolBB`, `#toolFE`, `#toolDok` | Aplikasi kecil di halaman masing-masing |

## Cara memperbarui

- **Baris lampiran** ada di `sda-data.js` → `rows` (`k` komoditas, `no`, `hs`, `ex`, `u` uraian lampiran, `dok` dokumen, `spec`/`form` syarat kadar dan bentuk untuk alat paduan besi).
- **Analisis kode** di `sda-data.js` → `codes["XXXX.XX.XX"]` (`why`, `cek`, `batas`, `note`).
- **Istilah** di `sda-teks.js` → `glos` (`t` istilah, `a` alias dipisah `|`, `c` kategori, `d` definisi, `x` contoh, `go` id halaman). Kartu istilah otomatis muncul di seluruh situs.
- **Tanya-jawab** di `sda-teks.js` → `faq[idHalaman]`; **soal** di `quiz`.
- **Situs pendamping** di `sda-data.js` → `ext` (alamat, daftar halaman topik, dan fungsi `code` yang memilih halaman topik untuk tiap pos tarif). Kotaknya dipasang dengan `data-ext="batubara|sawit|besi|all"` (tambah `data-compact` untuk versi satu baris); tautan di kartu kode dibuat otomatis.
- Setelah mengubah file JS/CSS, naikkan angka `?v=` di `index.html` agar browser tidak memakai versi lama dari cache.

## Melihat secara lokal & menayangkan

Buka `index.html` di browser, atau jalankan `python3 -m http.server` lalu buka `http://localhost:8000`. Untuk GitHub Pages: **Settings → Pages → Deploy from a branch**, branch `main`, folder `/ (root)`.

## Hak cipta & penafian

© 2026 Penyusun. **Hak cipta dilindungi; repositori ini tidak berlisensi terbuka** (lihat [LICENSE](LICENSE)). Isi boleh dibaca dan dikutip sebagian kecil untuk pendidikan dengan menyebut sumber, tetapi tidak boleh disalin, diubah, diterbitkan ulang, atau dipakai secara komersial tanpa izin tertulis.

Materi ini edukasi umum, bukan nasihat atau penetapan resmi, dan disajikan apa adanya tanpa jaminan. Penggunaan isinya menjadi tanggung jawab masing-masing pengguna. Ketentuan lengkap ada di halaman **Ketentuan & penafian** (`#ketentuan`).

Pengecualian: naskah PDF di folder `unduh/` adalah peraturan perundang-undangan, yang tidak dilindungi hak cipta (UU 28/2014 Pasal 42 huruf b), dan bebas diunduh serta disebarluaskan.

## Batasan

- Bukan penetapan klasifikasi resmi; penetapan klasifikasi adalah kewenangan DJBC.
- Uraian pos tarif dan ringkasan Catatan Penjelasan WCO adalah parafrase untuk awam; cocokkan dengan BTKI 2022 resmi (PMK 26/2022) dan teks WCO.
- Tidak membahas tarif bea keluar, harga referensi, dan besaran pungutan BPDP.
- Tidak memuat rancangan peraturan atau bahan rapat internal. Bila PP 24/2026 atau Permendag 15–17/2026 diubah, isi situs perlu diperbarui.

## Situs pendamping

- Batubara: [okiprakasa.github.io/batubara](https://okiprakasa.github.io/batubara/)
- Kelapa sawit (CPO dan turunannya): [okiprakasa.github.io/cpo](https://okiprakasa.github.io/cpo/)
- Paduan besi (ferro-alloy): [okiprakasa.github.io/paduan-besi](https://okiprakasa.github.io/paduan-besi/)

## Sumber utama

- PP 24/2026 tentang Tata Kelola Ekspor Komoditas Sumber Daya Alam Strategis.
- Permendag 15, 16, dan 17 Tahun 2026 (batubara, kelapa sawit, paduan besi), BN 2026 No. 347, 348, 349. Naskahnya ada di `unduh/`.
- BTKI 2022 (PMK 26/2022): uraian pos tarif dan Catatan Bab 15, 23, 27, 72.
- WCO, HS 2022 & Explanatory Notes — [wcotradetools.org](https://www.wcotradetools.org/en/harmonized-system).
- ASEAN, Supplementary Explanatory Notes (SEN) AHTN 2022.
- ASTM D388 (peringkat batu bara), ASTM D3180 / ISO 17246 (basis analisis).


## Naskah peraturan (`unduh/`)

| Berkas | Berita Negara | Halaman JDIH |
|---|---|---|
| `permendag-15-2026-batubara.pdf` | 2026 No. 347 | [JDIH Kemendag](https://jdih.kemendag.go.id/peraturan/peraturan-menteri-perdagangan-nomor-15-tahun-2026-tentang-kebijakan-dan-pengaturan-ekspor-komoditas-sumber-daya-alam-strategis-batubara) |
| `permendag-16-2026-kelapa-sawit.pdf` | 2026 No. 348 | [JDIH Kemendag](https://jdih.kemendag.go.id/peraturan/peraturan-menteri-perdagangan-republik-indonesia-nomor-16-tahun-2026-tentang-kebijakan-dan-pengaturan-ekspor-komoditas-sumber-daya-alam-strategis-kelapa-sawit-1) |
| `permendag-17-2026-paduan-besi.pdf` | 2026 No. 349 | [JDIH Kemendag](https://jdih.kemendag.go.id/peraturan/peraturan-menteri-perdagangan-nomor-17-tahun-2026-tentang-kebijakan-dan-pengaturan-ekspor-komoditas-sumber-daya-alam-strategis-paduan-besi) |

Ketiganya identik byte demi byte dengan unduhan JDIH (dicek SHA-256, Desember 2026). Kata "RANCANGAN" di halaman pertama dan kolom pengundangan yang kosong adalah bawaan berkas JDIH. Bila peraturan diubah atau dicabut, ganti berkasnya dan perbarui tautan di `index.html` (halaman `pmd15`–`pmd17`, `banding`, `sumber`).
