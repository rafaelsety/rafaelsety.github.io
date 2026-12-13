# Pemeliharaan Panduan dan Perintah

## Sumber kebenaran

| Isi | Berkas yang disunting | Cara meneruskan perubahan |
| --- | --- | --- |
| Aturan pemilihan tugas dan prinsip inti | `skills/indonesian-academic-writing/SKILL.md` | Pertahankan sebagai pengarah ringkas; jangan salin semua modul ke sini |
| Cara menulis, menyunting, dan memparafrasakan | `references/writing/` dan `references/language/` di dalam skill | Satu berkas untuk satu keterampilan; tautkan keterampilan yang dibutuhkan bagian |
| Fungsi dan penulisan bagian akademik | `references/sections/<kelompok>/<bagian>.md` | Jelaskan tujuan, bahan, penalaran, alur paragraf, keluaran, dan batasnya |
| Pemilihan subbagian satu bab | `references/chapters/` | Susunan mengikuti templat pengguna; jangan duplikasi seluruh panduan subbagian |
| Pedoman institusi | `references/institutions/` | Satu profil per unit/versi; sertakan sumber resmi, lokator, dan status verifikasi |
| Asal bahan dan keputusan adaptasi | `references/sources/` | Tambahkan jejak bahan yang digunakan, tidak mengarang metadata |
| Nama dan instruksi perintah | [commands/catalog.json](../commands/catalog.json) | Regenerasi indeks; adapter dihasilkan saat pemasangan |
| Pemasang adapter | [scripts/install_commands.py](../scripts/install_commands.py) | Jalankan uji instalasi dan benturan sebelum rilis |
| Indeks modul dan perintah | Dihasilkan oleh [scripts/update_indexes.py](../scripts/update_indexes.py) | Jangan menyunting hasil indeks secara manual |

Path `references/` pada tabel berada di dalam direktori skill. Modul adalah teks
pedoman yang menjadi bagian paket terpasang. Isi `.validation/` merupakan hasil
kerja atau pengujian lokal dan bukan sumber untuk meregenerasi pedoman rilis.

## Menambah atau memperbaiki modul

1. Tetapkan satu masalah pengguna yang diselesaikan. Modul “pembahasan”, misalnya,
   harus menjelaskan cara menafsirkan bukti dan membangun argumen, bukan hanya
   menyediakan daftar judul subbab.
2. Jelaskan bahan minimum, pertanyaan yang dijawab, hubungan dengan bagian lain,
   langkah penulisan, serta ciri keluaran yang memadai. Bedakan prosedur bantuan
   agen dari isi yang akan dimasukkan ke naskah pengguna.
3. Gunakan contoh yang jelas statusnya. Angka hipotetis, placeholder, dan kutipan
   demonstrasi tidak boleh tampak sebagai sumber ilmiah nyata atau hasil pengguna.
4. Tautkan modul terkait secara relatif di dalam paket. Agen seharusnya dapat
   membaca modul sasaran tanpa membuka seluruh repositori atau direktori pribadi
   pengembang.
5. Jika memindah modul, perbarui semua tautan, katalog perintah, pengarah bab, dan
   peta sumber yang merujuknya. Indeks lama boleh menjadi pengarah singkat bila
   masih berguna, tetapi hindari menyimpan dua salinan isi yang harus diperbarui
   terpisah.
6. Regenerasi dan validasi menggunakan perintah di bawah.

## Menambah pedoman kampus

Catat lembaga, fakultas/prodi, jenjang, jenis naskah, tahun/edisi, status draf/final,
lokasi resmi, tanggal pemeriksaan, serta halaman cetak dan urutan halaman PDF jika
berbeda. Bedakan “tautan resmi ditemukan”, “isi sumber dibaca”, “salinan cocok”,
dan “berlaku bagi tugas pengguna”. Keempatnya bukan status yang sama.

Jangan memperbarui profil arsip secara diam-diam ketika versi baru ditemukan.
Buat profil versi baru atau catatan pembaruan dengan sumbernya, pertahankan label
versi lama, dan periksa aturan prodi yang lebih khusus. Aturan satu fakultas tidak
menjadi aturan seluruh universitas. Jika suatu rincian bertentangan atau kurang
jelas, catat masalah dan jangan membuat kepastian palsu.

## Memelihara bahan pengguna

Berkas sumber asli serta hasil OCR/ekstraksi ditempatkan di `source-materials/`.
Perpustakaan buku dan artikel pengembangan berada di
`referensi-indonesian-writing-style-skill/`. Keduanya diabaikan Git. Jangan
memasukkan PDF, transkrip, atau gambar pihak ketiga ke paket tanpa keputusan
penggunaan yang sesuai; akses gratis tidak otomatis berarti boleh didistribusikan.

Catat metadata, URL kanonik, status akses, lisensi, tanggal verifikasi, dan
checksum menurut [panduan perpustakaan referensi](REFERENCE-LIBRARY.md). Aturan
hasil sintesis yang dapat dipublikasikan ditempatkan di `references/sources/`
dalam skill dengan batas generalisasi yang jelas.

**Referensi hasil olahan dalam direktori skill harus tetap dilacak Git.** Mengabaikan
seluruh folder bernama `references` akan menghilangkan isi yang dibutuhkan agen.
Peta sumber dapat mencatat nama berkas, identitas, lokator, dan cara adaptasi tanpa
membocorkan path pribadi mesin atau data penelitian pengguna.

## Pemeriksaan sebelum rilis

```bash
python scripts/update_indexes.py
python scripts/update_indexes.py --check
python scripts/validate_package.py
python -m unittest discover -s tests -p "test_*.py"
```

Gunakan direktori sementara yang dapat ditulis saat lingkungan membatasi folder
temp sistem. Uji instalasi dilakukan pada direktori uji terpisah, bukan proyek
tulisan aktif. Periksa perubahan Git untuk memastikan bahan mentah, kredensial,
hasil ekstraksi, dan direktori uji tidak ikut dilacak.

Jalankan skenario perilaku yang relevan bila alur penulisan berubah. Simpan versi
skill, agen/model, masukan, respons, keputusan penilai, dan alasannya. Jangan
menyamakan kelulusan validator tautan atau unit test dengan bukti bahwa model
menghasilkan tulisan bermutu. Untuk distribusi, ikuti
[panduan publikasi](PUBLISHING.md).
