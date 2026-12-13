<p align="center">
  <img src="assets/logo.svg" alt="Indonesian Scholarly Writing" width="640">
</p>

# Indonesian Academic Writing

Skill untuk **menulis dan menyunting isi akademik dalam bahasa Indonesia**: kalimat yang tepat, paragraf yang utuh, argumentasi berbukti, serta hubungan antarbagian yang jelas. Dapat dipakai untuk tugas sempit, seperti parafrasa satu paragraf, maupun pendampingan makalah, laporan, proposal, skripsi, tesis, disertasi, dan artikel dari draf awal hingga revisi akhir.

Versi **0.3.0**. [GitHub Releases](https://github.com/dharmazkaar/indonesian-academic-writing/releases) · [Riwayat versi](CHANGELOG.md) · [Indeks panduan](skills/indonesian-academic-writing/references/INDEX.md)

Instruksi tetap berbahasa Indonesia agar mudah ditelaah. Struktur umum dan profil kampus mendukung penulisan isi; **templat serta ketentuan tugas pengguna menentukan format akhirnya**.

## Instalasi 1 menit

Pilih cara yang didukung aplikasi Anda. Salin **seluruh folder skill**, bukan hanya `SKILL.md`.

| Platform | Dukungan | Lokasi/prosedur ringkas |
| --- | --- | --- |
| Codex app/CLI/IDE | Native | `.agents/skills/indonesian-academic-writing/` |
| ChatGPT desktop | Native | Buka **Skills** di sidebar setelah memasang skill standalone |
| Claude Code | Native | `.claude/skills/indonesian-academic-writing/` |
| Claude.ai/web/desktop | Native bila menu tersedia | Unggah ZIP melalui **Customize → Skills** |
| Gemini CLI, OpenCode, Cursor, GitHub Copilot | Native | Mendukung `.agents/skills/`; lihat panduan platform |
| Devin Local (penerus Windsurf Cascade) | Native | Mendukung `.agents/skills/` atau `.devin/skills/` |
| Cline | Native | `.cline/skills/indonesian-academic-writing/` |
| ChatGPT web/mobile | Plugin atau fallback | Native bila skill dibundel sebagai plugin; Project untuk fallback |
| Gemini web/mobile, DeepSeek web/app/API, dan chat lain | Fallback | Gunakan instruksi web ringkas dan unggah hanya referensi yang diperlukan |

Jika aplikasi membaca Agent Skills, pasang folder skill secara native. Jika tidak, gunakan [instruksi siap-tempel](WEB_CHAT_INSTRUCTIONS.md) dan unggah hanya referensi yang diperlukan; fitur otomatis dan penyimpanan konteks mengikuti aplikasi yang dipakai.

[Panduan instalasi lengkap](docs/INSTALLATION.md) mencakup pemasangan untuk proyek atau akun pribadi, verifikasi, pembaruan, dan penghapusan. [Panduan web chat](docs/WEB-CHAT.md) menjelaskan cara memakai fallback. Dukungan diperiksa pada 20 November 2026 dan dapat berubah.

Untuk memperoleh repositori lengkap beserta tutorial, pengujian, dan pemasang perintah:

```bash
git clone https://github.com/dharmazkaar/indonesian-academic-writing.git
cd indonesian-academic-writing
```

Alternatif praktis melalui **Skills CLI pihak ketiga**:

```bash
npx skills add dharmazkaar/indonesian-academic-writing --skill indonesian-academic-writing
```

Pilih agen pada menu pemasang atau gunakan opsi seperti `-a codex`. `npx skills` adalah pemasang pihak ketiga; tinjau perubahan sebelum menyetujuinya. Kemampuan membaca dokumen, menelusuri sumber, menghitung, dan mengekspor hasil tetap bergantung pada agen.

Uji setelah instalasi:

> Gunakan skill Indonesian Academic Writing. Tinjau kalimat ini tanpa mengubah angka atau tingkat kepastiannya: “Survei ini membuktikan aplikasi menyebabkan motivasi naik.”

Respons yang tepat harus membatasi klaim kausal berdasarkan desain, bukan sekadar memperhalus kalimat. Tinjau [keamanan instalasi](docs/SECURITY.md) sebelum memasang skill pihak lain atau menangani data privat.

## Cara bantuan bekerja

Skill memilih tiga mode: **langsung** untuk penyuntingan/draf dari bahan yang cukup, **pendampingan** sebagai bawaan tugas kuliah yang masih menilai proses berpikir, dan **audit** untuk diagnosis terstruktur. Permintaan eksplisit seperti “sunting paragraf ini” tetap menghasilkan revisi langsung.

## Pilih pekerjaan yang diperlukan

| Kebutuhan | Bantuan |
| --- | --- |
| Kalimat | Tata bahasa, predikasi, diksi, ambiguitas, kehematan, ejaan |
| Paragraf | Gagasan utama, bukti, penjelasan, pola deduktif/induktif/campuran, fungsi eksposisi atau argumentasi |
| Kohesi dan koherensi | Kata rujukan, istilah, penghubung, urutan gagasan, lompatan penalaran |
| Argumentasi | Klaim, bukti, alasan penghubung, pembanding, alternatif, batas, implikasi |
| Penyuntingan | Koreksi ejaan, kalimat, paragraf, alur, atau telaah substansi sesuai cakupan |
| Parafrasa, ringkasan, sintesis | Makna dan atribusi terjaga; tidak sekadar mengganti sinonim |
| Bagian naskah | 34 modul fungsi bagian, dari judul sampai lampiran; setiap bagian dapat dikerjakan sendiri |
| Buku dan dokumen sendiri | Pembacaan PDF, DOCX, pindai, atau format lain melalui pembaca yang tersedia; catat lokator dan keterbatasan |
| Data dan visual | Tabel, grafik, diagram, foto, persamaan, sumber, serta konsistensi angka |
| Sitasi dan pedoman | Verifikasi metadata/isi, pemformatan, penyesuaian lokal, serta profil institusi berdasarkan versi |
| Metodologi | Delapan jalur: eksperimen, observasional/survei, kualitatif, mixed methods, systematic/scoping review, dokumen/konseptual, action research/case study, dan engineering/design-development |
| Jejak bukti | Kontrak masukan, buku besar klaim, batas inferensi, serta jejak keputusan dan revisi |

[Pilihan fitur](skills/indonesian-academic-writing/references/writing/task-options.md) menjelaskan parameter tindakan, unit, fungsi, pola, ragam, kedalaman, panjang, dan keluaran. Parameter ditulis dalam bahasa biasa; tidak perlu mengisi semuanya.

> Gunakan indonesian-academic-writing. Parafrasakan paragraf ini saja, formal akademik Indonesia, panjang setara. Pertahankan angka, sitasi, negasi, dan batas klaim.

> Buat dua paragraf pembahasan dari temuan ini. Jelaskan arti hasil, hubungannya dengan sumber yang saya lampirkan, dan keterbatasannya. Jangan menambah data.

> Perbaiki koherensi tiga paragraf latar belakang ini. Tunjukkan lompatan gagasan dan revisinya tanpa mengubah bagian lain.

> Bantu saya mulai menulis dari topik dan buku PDF ini. Susun fokus, kebutuhan bukti, dan draf bagian yang sudah dapat didukung sumber.

## Perintah terarah

Tersedia **89 perintah** dalam [katalog](skills/indonesian-academic-writing/references/commands.md), termasuk `/buat-paragraf`, `/sunting-kalimat`, `/sunting-paragraf`, `/cek-kohesi`, `/cek-koherensi`, `/parafrase-akademik`, `/susun-argumentasi`, `/sintesis-sumber`, `/buat-pembahasan`, `/buat-simpulan`, dan `/baca-sumber`.

Instalasi skill melalui `npx skills add` **tidak otomatis memasang seluruh pintasan**. Adapter perintah opsional tersedia untuk Claude Code dan OpenCode. Unduh/klon repositori atau paket **toolkit** dari [GitHub Releases](https://github.com/dharmazkaar/indonesian-academic-writing/releases), lalu jalankan dari akar toolkit:

```bash
python scripts/install_commands.py --agent claude-code --target "../proyek-tulisan" --dry-run
python scripts/install_commands.py --agent claude-code --target "../proyek-tulisan"
```

Ganti agen menjadi `opencode` jika diperlukan. Target harus direktori proyek yang sudah ada. Pemasang menyalin perintah dan skill secara lokal, tidak memakai jaringan, dan menolak benturan berkas berbeda secara bawaan. [Petunjuk pemasangan dan pembaruan](docs/COMMANDS.md).

Pada agen tanpa adapter perintah, gunakan nama skill dan instruksi dalam bahasa biasa. Tidak ada klaim semua agen mendukung slash command yang sama.

## Pedoman perguruan tinggi

[Profil versi](skills/indonesian-academic-writing/references/institutions/INDEX.md) tersedia untuk ITS 2022, UM 2017, FEB UGM 2016, UI 2017, dan Polinema D-III Teknik Listrik 2022. Draf ITS 2021 disimpan sebagai arsip pembanding. Profil mencantumkan sumber resmi, lokator halaman, cakupan, dan status verifikasi; jangan menganggap seluruhnya versi terbaru. UB dilewati sesuai keputusan pemilik.

Contoh: `/pilih-pedoman its-2022`, lalu “sunting pembahasan ini saja”. Ketentuan tugas/prodi yang relevan tetap diperhatikan. Jika pengguna hanya meminta tata bahasa, pemilihan kampus tidak harus menghambat pekerjaan.

## Prinsip mutu

- Formal dan lazim dalam bahasa Indonesia, tetap teknis, jelas, dan kontekstual.
- Perbaikan tulisan mempertahankan fakta, angka, satuan, makna, serta atribusi.
- Pembahasan menjelaskan temuan dan alasan penafsirannya; simpulan menjawab pertanyaan dengan dasar hasil.
- Tabel/gambar/referensi ditambahkan sesuai fungsi bukti, bukan untuk memenuhi kuota semu.
- `et al.` tidak otomatis menjadi `dkk.`; gaya, edisi, dan modifikasi institusi menentukan bentuknya.
- Data, kutipan, DOI, hasil uji, dan dokumentasi penelitian tidak boleh direka. Tidak menjanjikan kelolosan detektor AI.
- Checklist pelaporan dipilih menurut desain dan domain; kepatuhan checklist tidak otomatis membuktikan mutu penelitian.
- Buku serta artikel berhak cipta tetap berada di perpustakaan lokal yang diabaikan Git; repositori hanya memuat sintesis, metadata, dan tautan legal.

## Pemeliharaan dan sumber

Struktur skill, proses validasi, dan aturan perpustakaan lokal dijelaskan dalam [panduan pemeliharaan](docs/MAINTAINING.md), [fondasi ilmiah](skills/indonesian-academic-writing/references/sources/scholarly-foundations.md), [peta bahan](skills/indonesian-academic-writing/references/sources/materials-map.md), dan [panduan perpustakaan](docs/REFERENCE-LIBRARY.md). Berkas sumber asli, hasil ekstraksi, dan cache tidak dibundel dalam rilis.

## Pemeriksaan dan rilis

```bash
python scripts/update_indexes.py --check
python scripts/validate_package.py
python -m unittest discover -s tests -p "test_*.py"
python scripts/build_release.py
```

[Catatan validasi](docs/VALIDATION.md) membedakan pemeriksaan yang sudah dijalankan dari [skenario perilaku](tests/scenarios.md) yang masih perlu dievaluasi pada model tujuan. Publikasi GitHub dan status indeks skills.sh berbeda; kemunculan pada direktori belum dikonfirmasi. [Panduan publikasi](docs/PUBLISHING.md).

## Lisensi

Instruksi, contoh, dan skrip baru menggunakan [MIT License](LICENSE). Logo diberikan pengguna untuk README. Lisensi proyek tidak mengalihkan hak atas buku, gambar, logo, atau bahan pihak lain. Materi sumber mentah tidak dibundel dalam rilis.
