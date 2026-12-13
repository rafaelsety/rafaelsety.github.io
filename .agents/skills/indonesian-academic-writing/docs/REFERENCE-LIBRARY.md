# Perpustakaan Referensi Lokal

Direktori `referensi-indonesian-writing-style-skill/` adalah perpustakaan kerja
lokal untuk memeriksa sumber pengembangan skill. Seluruh direktori sudah
diabaikan Git. PDF di dalamnya tidak menjadi bagian paket, artefak rilis, atau
materi yang boleh diterbitkan ulang secara otomatis.

Dokumen ini membedakan empat hal yang sering tercampur:

1. sumber ditemukan;
2. teks penuh dapat diakses;
3. pengembang boleh menyimpan salinan untuk telaah;
4. pengembang boleh mendistribusikan ulang salinan tersebut.

Keempat status itu tidak sama. Tautan OA membuktikan akses baca, bukan dengan
sendirinya izin untuk memasukkan PDF ke GitHub.

## Tata letak lokal

```text
referensi-indonesian-writing-style-skill/
├─ open-access/          # teks penuh legal tanpa login; lisensi dicatat per item
├─ repository-access/    # salinan legal dari repositori, tetapi tanpa lisensi terbuka
├─ borrowed/             # catatan akses pinjam/login; jangan mengekstrak DRM
├─ metadata-only/        # metadata, DOI/ISBN, URL penerbit; tidak ada PDF penuh
└─ bibliography/         # inventaris, checksum, dan catatan verifikasi lokal
```

`open-access/` tidak berarti bebas hak cipta. Jika lisensi tidak jelas, perlakukan
berkas seperti `repository-access/`: boleh ditelaah secara lokal sesuai akses yang
sah, tetapi jangan diterbitkan ulang.

## Inventaris pada 17 November 2026

Audit menemukan 14 PDF lokal: 13 artikel pada `open-access/` dan satu buku pada
`repository-access/`. Direktori `borrowed/` dan `metadata-only/` belum berisi
berkas; `bibliography/ACCESS-NOTES.md` mencatat sumber yang tidak dapat diunduh
secara legal/otomatis. Ukuran dan SHA-256 berikut merekam kondisi saat audit;
checksum bukan bukti keaslian penerbit, tetapi membantu mendeteksi perubahan
lokal atau unduhan yang berbeda.

| Berkas relatif | Bita | SHA-256 |
| --- | ---: | --- |
| `open-access/arianto-et-al-2025-deviation-or-glocalization.pdf` | 512059 | `BCE3CA74778C0EBBD94329D8066F7367F4CC0BDE0EE30C386C0D9B679576DA75` |
| `open-access/arsyad-et-al-2020-rhetorical-problems-indonesian-lecturers.pdf` | 151956 | `23335824BD3DBBC86DA37F04ABB54D8A5B0EDC6DAFDDC72A3FFAAAE8274770DB` |
| `open-access/arsyad-et-al-2021-writing-foreign-language.pdf` | 355427 | `2147FB2D489777640BFCB2C180E18C99168AFC8EA6678F703FC839C3014B6870` |
| `open-access/arsyad-purwo-adnan-2020-argument-style-discussions.pdf` | 563154 | `6218DB8BA50C3F55060BAD0C089A51FED54F6A4BB9CC9F44837421B04924BBC5` |
| `open-access/arsyad-wardhana-2014-indonesian-ra-introductions.pdf` | 216537 | `61F0CCD4D341F2134C034A7A1A7AC76A01C50C45FBE04E5B6343AECE2E824825` |
| `open-access/depry-kurniawan-lubis-2023-disciplinary-convention.pdf` | 376551 | `22749FD078B3A2FF5E75FFB084DC4D06EC1F4E45FEA0D2C286AC93FFF2FAE00C` |
| `open-access/irawati-saukah-ruslan-2018-indonesian-authors-discussions.pdf` | 347558 | `1B598DBB2B164CED8C8C795583DC6433A1903FBF9AEE732BBE5F3E91E6C32654` |
| `open-access/pujiyanti-arsyad-arono-2018-rhetorical-structure-theses.pdf` | 437891 | `F1A201A345AE1C940460E2AEAFE15B103874E893772D6DC3269F2858A202B4F0` |
| `open-access/rahman-et-al-2025-rhetorical-structure-loi.pdf` | 672452 | `56F7B473E1C2FC2CEE0FBE97E15E5977CAC0E6507FC6A4E5886797C4EF74E42D` |
| `open-access/rahmawati-dari-2025-carving-out-a-niche.pdf` | 361936 | `0185B296CE4DAD27757F441443E0F2750FA9473EDA2B98ACD47009627998C494` |
| `open-access/samsi-mobit-saefullah-2025-rhetorical-moves-proposals.pdf` | 256365 | `2DDAA4F1340236A5035E3234CA121B1C8A44C8D5A38D8D36FD8BB8EBD7E574BD` |
| `open-access/warsidi-adnan-arsyad-2026-genre-studies-indonesian-ra-review.pdf` | 401398 | `B7FFD2563182A06315917440B0C1B5F52C7E5386700B78C7539696F1B03A3041` |
| `open-access/warsidi-adnan-maniam-2024-contrastive-rais-history.pdf` | 265714 | `0A2370523511C0E06191974166B2C4622723480D4E72EE3FDF2E76E5AEC8F826` |
| `repository-access/ahyar-2016-cermat-bahasa-indonesia.pdf` | 2159997 | `3C311599A33CB68DC1B9D0EAAB7D413AECE215DC0A65252D4C8F06B20DDFBC02` |

Daftar ini mencatat keberadaan berkas, bukan menyatakan seluruh isi telah dibaca
atau seluruh argumennya telah diterima.

## Yang dapat dan tidak dapat diunduh secara legal

### Teks penuh yang ditemukan pada sumber legal

- Artikel Arianto dkk. 2025, Arsyad dkk. 2020 dan 2021, Arsyad–Wardhana
  2014, Irawati dkk. 2018, Pujiyanti dkk. 2018, Rahman dkk. 2025,
  Rahmawati–Dari 2025, Samsi dkk. 2025, serta dua artikel Warsidi dkk.
  tersedia melalui laman jurnal, ERIC, atau repositori institusi.
- Buku Ahyar 2016 tersedia dari repositori Universitas Malikussaleh. Buku itu
  tetap menyatakan hak cipta dilindungi. Letaknya pada `repository-access/`,
  bukan `open-access/`, untuk mencegah penyamaan akses dengan izin redistribusi.

### Akses sah yang bukan unduhan publik

- Buku Melanie Pita Lestari tersedia untuk baca/pinjam melalui
  [Bintangpusnas](https://bintangpusnas.perpusnas.go.id/konten/BK60233/buku-ajar-bahasa-indonesia-untuk-studi-di-perguruan-tinggi-sebuah-pengantar-penulisan-ilmiah).
  Jangan mengakali login, batas pinjam, enkripsi, atau DRM. Simpan hanya catatan
  katalog di `borrowed/`.
- Buku Ratnaningsih tersedia sebagai pratinjau dan pembelian PDF melalui
  [UMKO Publishing](https://umkopublishing.com/book/bahasa-indonesia-di-perguruan-tinggi).
  Salinan yang dibeli tetap tidak boleh dimasukkan ke repositori publik kecuali
  lisensinya secara eksplisit mengizinkan.

### Metadata atau buku berbayar

Buku Connor, Hyland, Booth dkk., Permatasari dkk., dan Athoillah tidak ditemukan
sebagai unduhan penuh terbuka yang dapat diverifikasi. Catat DOI/ISBN serta URL
penerbit di `metadata-only/`; gunakan akses perpustakaan atau pembelian yang sah.
Jangan memakai situs unggahan ulang tanpa otorisasi hanya karena hasil pencarian
menampilkan tombol “download”.

Daftar bibliografi, tautan resmi, lisensi, dan anomali metadata tersedia di
[Landasan Ilmiah](../skills/indonesian-academic-writing/references/sources/scholarly-foundations.md).

## Kebijakan hak dan penggunaan

Sebelum menambahkan berkas, catat paling sedikit:

| Bidang | Isi minimum |
| --- | --- |
| Identitas | Judul, seluruh penulis, tahun, edisi/volume, halaman |
| Pengenal | DOI, ISBN, ERIC ID, atau URL persisten |
| Asal berkas | URL unduhan langsung dan URL landing page resmi |
| Akses | OA, repositori, pinjam/login, metadata saja, atau berbayar |
| Hak | Lisensi persis beserta versi, atau “tidak dinyatakan” |
| Verifikasi | Tanggal, pemeriksa, kecocokan judul/penulis/halaman, SHA-256 |
| Pemakaian | Klaim atau aturan skill yang dibantu sumber dan batas generalisasinya |

Gunakan prinsip berikut:

- jangan commit PDF pihak ketiga ke Git, termasuk PDF berlisensi terbuka, kecuali
  ada keputusan eksplisit bahwa redistribusi diperlukan dan seluruh syarat
  lisensi dipenuhi;
- jangan menyamakan CC BY, CC BY-SA, dan CC BY-NC; rekam versi lisensi;
- bila lisensi artikel dan kebijakan umum jurnal berbeda, ikuti pernyataan yang
  melekat pada artikel dan tandai konflik untuk pemeriksaan;
- kutip gagasan secukupnya, parafrasa dengan atribusi, dan jangan membangun
  “ringkasan” yang menggantikan buku berhak cipta;
- jangan memasukkan kredensial, cookie, token, URL sementara bertanda tangan,
  atau data akun perpustakaan ke inventaris;
- jangan menghapus nama penulis hanya karena metadata DOI, landing page, dan PDF
  berbeda. Catat anomali dan prioritaskan bukti primer yang dapat diperiksa.

## Alur penambahan dan pembaruan

1. **Temukan landing page resmi.** Prioritaskan penerbit, DOI, jurnal, ERIC,
   Perpusnas/Bintangpusnas, atau repositori institusi/penulis.
2. **Cocokkan metadata.** Periksa judul, seluruh penulis, tahun edisi atau tahun
   volume, halaman, DOI/ISBN, dan status koreksi atau retraksi.
3. **Tentukan kelas akses.** Jangan mengunduh sebelum jelas apakah sumber OA,
   repositori, pinjam/login, atau berbayar.
4. **Periksa hak.** Baca pernyataan lisensi pada artikel/PDF, bukan hanya logo
   jurnal. Bila tidak jelas, tandai `tidak dinyatakan`.
5. **Unduh tanpa mengubah isi.** Gunakan nama stabil
   `nama-tahun-judul-ringkas.pdf`. Jangan menimpa versi lama sebelum perbandingan.
6. **Validasi berkas.** Pastikan benar-benar PDF, dapat dibuka, jumlah halaman
   masuk akal, dan halaman judul cocok dengan metadata.
7. **Hitung SHA-256.** Pada PowerShell:

   ```powershell
   Get-FileHash -LiteralPath '<berkas.pdf>' -Algorithm SHA256
   ```

8. **Catat hasil.** Simpan inventaris lokal di `bibliography/` dengan tanggal,
   URL, status akses, lisensi, ukuran, checksum, dan catatan anomali.
9. **Sintesis secara kritis.** Catat klaim yang dipakai, desain/korpus sumber,
   dan batas generalisasi. Jangan menyalin isi besar ke skill.
10. **Perbarui dokumen terlacak.** Hanya bibliografi anotatif, aturan hasil
    sintesis, dan tautan resmi yang masuk ke `skills/.../references/sources/`.

## Pemeriksaan berkala

Lakukan pemeriksaan ulang sebelum rilis yang mengubah landasan ilmiah dan minimal
ketika salah satu kondisi berikut terjadi: DOI tidak lagi mengarah ke artikel,
PDF berubah checksum, jurnal mengubah lisensi, koreksi/retraksi terbit, atau edisi
buku baru digunakan.

Saat checksum berubah:

1. jangan langsung menimpa berkas lama;
2. unduh versi baru ke nama sementara;
3. bandingkan landing page, ukuran, jumlah halaman, halaman judul, dan catatan
   koreksi;
4. tentukan apakah perubahan merupakan pembaruan sah, normalisasi server, atau
   berkas yang salah;
5. catat checksum lama dan baru beserta keputusan;
6. periksa ulang semua aturan skill yang bergantung pada bagian yang berubah.

Checksum tidak menggantikan pemeriksaan bibliografis. Dua PDF dapat memuat artikel
yang sama dengan checksum berbeda karena metadata internal, kompresi, atau cap
repositori. Sebaliknya, DOI aktif tidak membuktikan bahwa PDF lokal adalah versi
yang benar.

## Pemeriksaan sebelum publikasi

Sebelum commit atau rilis, pastikan:

- `git status --short` tidak menampilkan direktori perpustakaan lokal;
- tidak ada PDF, hasil OCR, kredensial, atau path pengguna pribadi di berkas
  terlacak;
- setiap tautan unduhan memiliki landing page dan status akses yang dicatat;
- setiap aturan substantif menyebut sumber dan batasnya;
- istilah `OA`, `berlisensi terbuka`, `domain publik`, dan `boleh
  didistribusikan ulang` tidak dipakai sebagai sinonim;
- metadata yang masih konflik tetap ditandai, bukan “dirapikan” tanpa bukti.

Jika izin tidak jelas, pilihan aman adalah menyimpan metadata dan tautan resmi,
bukan PDF.
