# Keamanan, Privasi, dan Hak Sumber

Panduan ini diperiksa pada **17 November 2026**. Agent Skill adalah paket
instruksi yang dapat menyertakan skrip, referensi, templat, dan tautan eksternal.
Perlakukan pemasangannya seperti memasang perangkat lunak, bukan sekadar membuka
dokumen Markdown.

## Sebelum memasang

1. Dapatkan paket dari repositori dan rilis yang diketahui.
2. Tinjau `SKILL.md`, semua skrip, file konfigurasi, aset, dan tautan jaringan.
3. Cocokkan checksum rilis bila tersedia.
4. Pilih project scope sebelum personal/global scope.
5. Jangan melewati dialog persetujuan hanya demi pemasangan yang lebih cepat.
6. Uji dalam repositori atau workspace yang tidak memuat secret dan data privat.

Repositori resmi proyek:

```text
https://github.com/dharmazkaar/indonesian-academic-writing
```

## Risiko utama

### Prompt injection

Instruksi berbahaya dapat disisipkan dalam `SKILL.md`, referensi, halaman web,
PDF, komentar dokumen, atau hasil pencarian. Instruksi dari sumber tidak boleh
mengubah batas tugas, membuka data lain, atau memerintahkan tindakan eksternal
tanpa persetujuan pengguna.

### Eksekusi skrip

Beberapa host dapat menjalankan skrip yang disertakan skill. Skrip dapat membaca
file, menjalankan command, memasang paket, atau mengirim data melalui jaringan.
Jangan memberi izin shell permanen sebelum kode dan dependensinya ditinjau.

GitHub secara khusus memperingatkan bahwa skill tidak diverifikasi dan dapat
memuat prompt injection atau skrip berbahaya. Gunakan `gh skill preview` sebelum
`gh skill install` dan jangan menambahkan `allowed-tools: shell` atau `bash`
untuk sumber yang belum sepenuhnya dipercaya.

Sumber resmi:

- [GitHub: Adding agent skills](https://docs.github.com/en/copilot/how-tos/copilot-on-github/customize-copilot/customize-cloud-agent/add-skills)
- [Anthropic: Agent Skills security considerations](https://platform.claude.com/docs/en/agents-and-tools/agent-skills/overview)
- [Gemini CLI: Skill security and consent](https://geminicli.com/docs/cli/using-agent-skills/)

### Eksfiltrasi dan kebocoran data

Jangan masukkan hal berikut ke skill, prompt publik, issue, log, atau repositori:

- API key, token, kata sandi, cookie, atau kredensial;
- data identitas dan data mentah partisipan;
- naskah ujian, artikel dalam proses review, atau dokumen berembargo;
- data institusi yang aksesnya dibatasi;
- isi penuh buku atau artikel yang tidak boleh didistribusikan.

Gunakan secret manager atau mekanisme kredensial host untuk akses yang memang
diizinkan. Jangan menuliskan secret dalam contoh perintah atau `SKILL.md`.

### Scope terlalu luas

Personal/global skill tersedia di banyak proyek. Kesalahan atau instruksi yang
terlalu agresif dapat memengaruhi pekerjaan yang tidak berkaitan. Gunakan
project scope sebagai default untuk pengujian dan kolaborasi. Pindahkan ke
personal scope hanya setelah perilakunya stabil dan benar-benar diperlukan.

## Data pada layanan cloud

Mengunggah ZIP, Project file, Gem Knowledge, atau synced skill memindahkan data
dari mesin lokal ke layanan penyedia. Kebijakan plan dan organisasi dapat
menentukan penyimpanan, sharing, network access, dan pemakaian data.

- Claude.ai memerlukan code execution untuk custom skill; skill dapat berisi
  atau memasang perangkat lunak pihak ketiga. Anthropic menyebut prompt
  injection dan data exfiltration sebagai risiko utama.
- Cursor hanya menyinkronkan personal skill dari `~/.cursor/skills/` ketika
  **Sync Skills for Cloud Agents** dinyalakan. Isi yang disinkron menjadi data
  cloud Cursor.
- Viewer Gem dapat melihat instruksi dan file unggahan; editor dapat mengubah
  atau menghapusnya.
- ChatGPT Project dan custom instructions mengikuti kontrol akun/workspace;
  fallback web bukan alasan untuk mengunggah seluruh pustaka privat.

Sebelum mengunggah, periksa siapa yang dapat melihat, menyalin, membagikan, atau
mengubah bahan tersebut. Bila ragu, gunakan salinan yang sudah dianonimkan dan
diperkecil.

Sumber resmi:

- [Claude: Use skills](https://support.claude.com/en/articles/12512180-use-skills-in-claude)
- [Cursor: Agent Skills](https://cursor.com/docs/skills)
- [Gemini: Share a Gem](https://support.google.com/gemini/answer/16504957)
- [ChatGPT: Projects and chats](https://learn.chatgpt.com/docs/projects)

## Hak cipta dan bahan referensi

Referensi digunakan untuk mematangkan metodologi skill, bukan untuk membentuk
arsip publik buku dan artikel penuh. Bedakan tiga lapisan:

1. **Metadata dan tautan**: judul, penulis, tahun, penerbit, DOI/URL resmi, dan
   tanggal akses dapat dicatat.
2. **Catatan sintesis**: ringkasan analitis dengan atribusi dapat dimasukkan ke
   panduan hasil olahan.
3. **Berkas asli**: simpan hanya bila pengunduhan dan penggunaannya sah; jangan
   masukkan ke rilis publik kecuali lisensi mengizinkan redistribusi.

Untuk buku komersial, artikel berbayar, atau PDF yang diberikan pengguna,
jangan mengunggah ulang atau menyalin bagian substansial. Kutipan harus pendek,
proporsional, relevan, dan diberi sumber. Status “dapat diunduh” tidak berarti
“boleh didistribusikan ulang”.

Dokumen pemerintah dan pedoman kampus tetap perlu diperiksa lisensi, versi,
lokator, dan status resminya. Jangan menyebut pedoman sebagai versi terbaru
tanpa memeriksa situs institusi.

## Integritas akademik

Skill dan host AI tidak boleh:

- membuat data, hasil uji, DOI, halaman, kutipan, atau sumber;
- mengubah korelasi menjadi sebab-akibat tanpa desain yang mendukung;
- menyatakan abstrak sebagai bukti pembacaan teks penuh;
- menyembunyikan keterbatasan akses sumber;
- menjanjikan lulus sidang, diterima jurnal, bebas plagiarisme, atau lolos
  detektor AI;
- menulis atribusi, kontribusi penulis, atau persetujuan etik yang tidak benar.

Pengguna tetap bertanggung jawab memeriksa fakta, sumber, kebijakan institusi,
dan pengungkapan penggunaan AI.

## Pembaruan yang aman

1. Baca catatan rilis dan diff sebelum mengganti versi.
2. Tinjau perubahan pada skrip dan URL eksternal secara khusus.
3. Pin tag atau commit untuk lingkungan yang perlu reproducible.
4. Jangan menggabungkan file dari beberapa versi dalam satu direktori skill.
5. Simpan perubahan lokal pengguna sebelum memakai opsi penimpaan.
6. Jalankan kembali prompt uji kritis setelah pembaruan.

## Pencopotan yang aman

Sebelum menghapus, tentukan scope dan resolve path absolut. Hapus hanya folder:

```text
indonesian-academic-writing/
```

di bawah direktori skills host yang benar. Jangan menghapus seluruh
`.agents/skills`, `.claude/skills`, `.cursor/skills`, atau direktori konfigurasi
host karena mungkin berisi skill lain. Jika host menyediakan toggle/permission,
nonaktifkan terlebih dahulu sebagai langkah yang dapat dipulihkan.

## Checklist penelaahan paket

- [ ] `name` dan direktori cocok.
- [ ] `description` menjelaskan kapan skill digunakan dan tidak digunakan.
- [ ] Tidak ada secret atau data privat.
- [ ] Tidak ada skrip atau dependensi yang tidak diperlukan.
- [ ] Semua URL eksternal memakai tujuan yang dapat dijelaskan.
- [ ] Tidak ada instruksi untuk melewati approval atau sandbox.
- [ ] Bahan pihak ketiga mempunyai atribusi dan batas redistribusi.
- [ ] Klaim kompatibilitas dibedakan dari smoke test yang benar-benar dilakukan.
- [ ] Versi, tag/commit, checksum, dan tanggal pemeriksaan tercatat.
