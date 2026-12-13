# Perintah Terarah dan Pemasangannya

Perintah membantu memilih pekerjaan yang tepat: menyusun isi, menyunting paragraf,
memparafrasakan sumber, menelaah pembahasan, atau memeriksa bukti. Argumen dan
konteks pengguna menentukan cakupan akhirnya. `/buat-simpulan`, misalnya, dapat
dipakai untuk menyunting satu kalimat simpulan tanpa menulis ulang bab penutup.

Daftar lengkap yang mengikuti katalog sumber tersedia di
[katalog perintah](../skills/indonesian-academic-writing/references/commands.md).
Nama, tujuan, instruksi, dan modul tujuan dipelihara dalam
[commands/catalog.json](../commands/catalog.json).

Fitur penulisan dapat dipakai mandiri. Contoh: `/buat-paragraf deduktif, satu
paragraf dari data ini`, `/parafrase-akademik formal, panjang setara, sitasi tetap`,
`/cek-kohesi bagian ini`, `/cek-koherensi tiga paragraf berikut`, atau
`/susun-argumentasi temuan ini tanpa klaim kausal`. Pola, ragam, dan kedalaman
dipahami dari bahasa biasa; bukan opsi program yang diparsing oleh pemasang.
Rincian tersedia dalam [pilihan fitur penulisan](../skills/indonesian-academic-writing/references/writing/task-options.md).

## Pilih cara pemakaian

| Lingkungan | Cara memakai |
| --- | --- |
| Agen yang mendukung Agent Skills | Pasang skill utama; sebutkan nama skill dan tugas dalam bahasa biasa |
| Claude Code | Pemasang proyek membuat `.claude/commands/<nama>.md` dan salinan skill dalam `.claude/skills/indonesian-academic-writing/` |
| OpenCode | Pemasang proyek membuat `.opencode/commands/<nama>.md` dan salinan skill dalam `.opencode/skills/indonesian-academic-writing/` |
| Agen lain, termasuk yang belum mendukung pintasan ini | Gunakan permintaan bahasa biasa; dukungan slash command tidak diasumsikan |

OpenCode mendokumentasikan berkas perintah Markdown dan substitusi `$ARGUMENTS`.
Claude Code menggabungkan konsep perintah khusus dengan skills, tetapi tetap
mendukung berkas `.claude/commands/`. Adapter menggunakan bentuk yang didokumentasikan
tersebut. [Dokumentasi OpenCode](https://opencode.ai/docs/commands/),
[dokumentasi Claude Code](https://code.claude.com/docs/en/slash-commands).

`npx skills add ...` memasang skill utama, **bukan seluruh pintasan pada katalog**.
Pemasang berikut bersifat tambahan dan memasang semua perintah katalog beserta
salinan skill yang dibutuhkannya. Pemasangan ini tidak mengubah pengaturan global.

## Memasang pada proyek

Gunakan Python 3.10 atau lebih baru. Unduh atau klon repositori ini, lalu jalankan
perintah dari akar repositori. Ganti `../proyek-tulisan` dengan direktori proyek
yang sudah ada; beri tanda petik jika path mengandung spasi.

Tinjau terlebih dahulu tanpa menulis berkas:

```bash
python scripts/install_commands.py --agent claude-code --target "../proyek-tulisan" --dry-run
```

Pasang untuk agen yang digunakan:

```bash
python scripts/install_commands.py --agent claude-code --target "../proyek-tulisan"
python scripts/install_commands.py --agent opencode --target "../proyek-tulisan"
```

Jalankan hanya baris untuk agen tujuan, atau keduanya jika proyek memang memakai
keduanya. Buka ulang sesi agen jika daftar perintah belum dimuat ulang. Pemasang
tidak membutuhkan jaringan, paket Python tambahan, atau eksekusi shell dari bahan
pengguna. Keberhasilan penyalinan berkas tidak membuktikan bahwa suatu versi agen
telah mengenali perintah; periksa daftar perintah di agen tujuan.

## Memperbarui dan menangani benturan

- Berkas dengan isi identik dilewati; pemasangan ulang tidak mengubahnya.
- Jika ada berkas tujuan dengan isi berbeda, seluruh pemeriksaan benturan dilakukan
  sebelum penulisan dimulai dan pemasang berhenti. Tinjau atau cadangkan perubahan
  lokal sebelum memilih `--force`.
- `--force` menimpa berkas tujuan yang berbeda. Opsi ini tidak menghapus perintah
  atau berkas tambahan yang mungkin sudah ada dari versi sebelumnya.
- Symlink, junction, path yang keluar dari proyek, serta jenis berkas paket yang
  tidak diizinkan ditolak. Jika pemasangan skills CLI memakai symlink, gunakan
  proyek uji lain atau tinjau pemasangan sebelumnya; jangan menghapusnya secara buta.
- Kegagalan sistem berkas saat penulisan tetap dapat menghasilkan pemasangan parsial.
  Perbaiki penyebabnya dan jalankan ulang. Pemasang bukan transaksi atau sandbox
  untuk melindungi dari proses lain yang mengubah direktori secara bersamaan.

```bash
python scripts/install_commands.py --agent opencode --target "../proyek-tulisan" --force --dry-run
python scripts/install_commands.py --agent opencode --target "../proyek-tulisan" --force
```

## Contoh pekerjaan

```text
/tulis-bagian Sunting paragraf ketiga pembahasan ini. Jelaskan hubungan temuan dengan teori tanpa menambah hasil.
/parafrase-akademik Parafrasakan sumber ini untuk kajian pustaka; pertahankan negasi, batas populasi, dan sitasinya.
/buat-simpulan Tulis satu paragraf yang menjawab dua tujuan dari hasil terlampir. Jangan menambah saran.
/baca-sumber Baca Bab 2 buku PDF ini, buat catatan gagasan dengan halaman; jangan menyatakan seluruh buku sudah dibaca.
/rencana-visual Tentukan tabel atau gambar yang membantu pembahasan ini berdasarkan data yang tersedia.
/pilih-pedoman its-2022; gunakan ketentuan prodi saya yang terlampir jika lebih spesifik.
```

Argumen tidak memakai tata bahasa khusus seperti parser baris perintah. Tulis
permintaan biasa setelah nama perintah. Jangan menaruh kata sandi, data partisipan
sensitif, atau isi privat ke perintah pencarian publik. Jika tidak ada argumen,
agen memakai konteks yang tersedia dan meminta hanya informasi penentu yang belum ada.

## Batas pengujian

Uji otomatis memeriksa penyalinan paket, kesesuaian seluruh perintah dengan katalog,
idempotensi, pemeriksaan benturan, dan penolakan path berbahaya. Uji itu tidak
menjalankan parser atau model Claude Code/OpenCode. Penilaian isi tulisan perlu
dilakukan menggunakan [skenario perilaku](../tests/scenarios.md) pada agen tujuan.
