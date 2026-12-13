# Instalasi pada AI Agent

Panduan ini menjelaskan cara memasang **Indonesian Academic Writing** pada
host yang mendukung Agent Skills dan cara memeriksa hasil pemasangannya.
Dokumentasi platform diperiksa pada **20 November 2026**. Dukungan dapat berubah;
periksa kembali tautan resmi sebelum rilis berikutnya.

Repositori sumber:

```text
https://github.com/dharmazkaar/indonesian-academic-writing
```

Klon repositori lengkap:

```bash
git clone https://github.com/dharmazkaar/indonesian-academic-writing.git
cd indonesian-academic-writing
```

Direktori skill yang harus disalin:

```text
skills/indonesian-academic-writing/
```

Salin **seluruh direktori**, termasuk `SKILL.md`, `references/`, aset, dan
lisensinya. Menyalin `SKILL.md` saja membuat rujukan internal tidak lengkap.

Tabel berikut merangkum dukungan yang disebut dalam dokumentasi resmi. Hasil
pengujian repositori dicatat terpisah dalam [catatan validasi](VALIDATION.md).

## Pilih jalur yang tepat

| Host | Dukungan | Jalur yang disarankan |
| --- | --- | --- |
| Codex app, CLI, dan IDE | Native | `.agents/skills/` |
| ChatGPT desktop | Native | Pasang skill standalone, lalu buka **Skills** di sidebar |
| Claude Code | Native | `.claude/skills/` |
| Claude.ai/web/desktop | Native bila menu tersedia | Unggah ZIP melalui **Customize → Skills** |
| Gemini CLI | Native | `gemini skills install` atau `.agents/skills/` |
| OpenCode CLI, desktop, dan web lokal | Native pada host OpenCode | `.agents/skills/` atau `.opencode/skills/` |
| Cursor | Native | `.agents/skills/` atau `.cursor/skills/` |
| GitHub Copilot | Native | `.agents/skills/`, `.github/skills/`, atau `gh skill` |
| Devin Local, penerus Windsurf Cascade | Native | `.agents/skills/` atau `.devin/skills/` |
| Cline | Native | `.cline/skills/` |
| ChatGPT web/mobile | Tidak langsung | Plugin atau fallback Project |
| Gemini web/mobile | Tidak langsung | Fallback Gem |
| DeepSeek web/desktop/mobile app | Tidak terdokumentasi membaca Agent Skills | Fallback instruksi dan file |
| DeepSeek API | Bukan host Agent Skills | Pakai instruksi API, atau sambungkan ke host yang mendukung skill |
| Web chat lain | Bergantung platform | Fallback instruksi dan file |

Pilih instalasi native bila aplikasi membaca Agent Skills. Untuk aplikasi lain,
gunakan instruksi siap-tempel dan unggah file yang diperlukan. Kemampuan memuat
skill otomatis, memakai alat, dan menyimpan konteks berbeda pada setiap aplikasi.

Untuk ChatGPT web, Gemini web, DeepSeek, dan layanan tanpa pembaca `SKILL.md`, lanjutkan
ke [panduan web chat](WEB-CHAT.md). Baca juga [panduan keamanan](SECURITY.md)
sebelum memasang skill pihak ketiga atau mengunggah bahan akademik.

## Instalasi cepat dengan Skills CLI

Jika Anda memilih pemasang lintas-agent pihak ketiga, jalankan:

```bash
npx skills add dharmazkaar/indonesian-academic-writing --skill indonesian-academic-writing
```

Tinjau tujuan instalasi dan perubahan file sebelum menyetujuinya.

## Codex app, CLI, dan IDE

### Instalasi proyek

Salin direktori skill ke:

```text
<proyek>/.agents/skills/indonesian-academic-writing/
```

Codex memindai `.agents/skills` dari direktori kerja sampai akar repositori.
Gunakan cakupan proyek agar skill dapat ditinjau dan dipakai bersama tim.

### Instalasi personal

```text
$HOME/.agents/skills/indonesian-academic-writing/
```

Pada Windows, `$HOME` berarti direktori profil pengguna. Instalasi personal
berlaku pada semua repositori yang dibuka pengguna tersebut.

Codex juga menyediakan `$skill-installer`. Minta pemasang itu mengambil skill
dari URL repositori dan subdirektori
`skills/indonesian-academic-writing`; tinjau rencana pemasangannya sebelum
menyetujui akses jaringan atau penulisan global.

### Memakai dan memverifikasi

- Sebut `$indonesian-academic-writing` dalam prompt, atau buka `/skills`.
- Coba permintaan sempit, misalnya: “Gunakan Indonesian Academic Writing.
  Periksa koherensi paragraf ini saja tanpa menambah fakta.”
- Pastikan respons menjaga angka, sitasi, negasi, dan batas klaim.
- Codex biasanya mendeteksi perubahan otomatis; mulai ulang jika skill belum
  muncul.

### Memperbarui dan mencopot

Ganti direktori terpasang dengan salinan rilis yang sudah ditinjau. Jangan
mencampur file dari dua versi. Untuk menonaktifkan tanpa menghapus, gunakan
`[[skills.config]]` pada `~/.codex/config.toml` dengan path absolut ke
`SKILL.md` dan `enabled = false`. Untuk mencopot pemasangan manual, hapus hanya
direktori `indonesian-academic-writing` yang sebelumnya dipasang setelah
memastikan path-nya benar.

Dokumentasi resmi:

- [Build skills](https://learn.chatgpt.com/docs/build-skills)
- [Custom instructions with AGENTS.md](https://learn.chatgpt.com/docs/agent-configuration/agents-md)

## ChatGPT desktop

ChatGPT desktop mendukung skill standalone. Pasang folder skill melalui jalur
`.agents/skills/` di atas atau pemasang yang Anda tinjau, lalu buka **Skills**
di sidebar untuk melihat skill dari proyek. Gunakan `@` untuk memilih skill
secara eksplisit, atau tulis tugas yang sesuai dengan deskripsinya. Jika skill
baru belum muncul, muat ulang proyek atau mulai ulang aplikasi.

Untuk ChatGPT web dan mobile, lanjutkan ke [panduan plugin atau
Project](WEB-CHAT.md#chatgpt-web).

Dokumentasi resmi:

- [Build skills](https://learn.chatgpt.com/docs/build-skills)

## Claude Code

### Instalasi proyek

```text
<proyek>/.claude/skills/indonesian-academic-writing/
```

### Instalasi personal

```text
~/.claude/skills/indonesian-academic-writing/
```

Claude Code menemukan direktori `SKILL.md` secara otomatis. Instalasi proyek
lebih mudah diaudit dan dibagikan; instalasi personal tersedia pada semua
proyek pengguna.

### Memakai dan memverifikasi

- Minta tugas yang cocok dengan deskripsi skill atau sebut namanya secara
  eksplisit.
- Jika akun Claude.ai yang sama digunakan pada Claude Code 2.1.273 atau lebih
  baru, `/skills` juga dapat menampilkan skill yang tersinkron dari Claude.ai.
- Sinkronisasi akun tidak berlaku ketika Claude Code masuk memakai API key atau
  provider cloud.

### Memperbarui dan mencopot

Untuk pemasangan melalui folder, ganti atau hapus direktori skill yang tepat.
Untuk skill tersinkron, perbarui atau nonaktifkan dari **Customize → Skills** di
Claude.ai. Sinkronisasi bersifat satu arah dari akun Claude ke Claude Code.

Dokumentasi resmi:

- [Agent Skills](https://platform.claude.com/docs/en/agents-and-tools/agent-skills/overview)
- [Use skills in Claude](https://support.claude.com/en/articles/12512180-use-skills-in-claude)

## Claude.ai

### Membuat paket

ZIP harus memuat folder skill sebagai akar isi:

```text
indonesian-academic-writing.zip
└── indonesian-academic-writing/
    ├── SKILL.md
    ├── references/
    └── LICENSE
```

Jangan meletakkan file isi skill langsung pada akar ZIP.

### Mengunggah

1. Aktifkan **Code execution and file creation** atau **Create and edit files**.
2. Buka **Customize → Skills**.
3. Pilih `+` → **Create skill** → **Upload a skill**.
4. Unggah ZIP, lalu aktifkan skill.

Ketersediaan dapat dipengaruhi plan, rollout, dan kebijakan admin. Help Center
terbaru menyebut dukungan pada Free, Pro, Max, Ultra, Team, dan Enterprise,
sedangkan halaman Platform masih mencantumkan daftar plan yang lebih sempit.
Gunakan rumusan “jika menu tersedia pada akun Anda”, bukan janji universal.

### Memverifikasi, memperbarui, dan mencopot

- Coba beberapa prompt yang seharusnya memicu skill dan satu prompt yang tidak
  seharusnya memicunya.
- Periksa bahwa skill aktif di **Customize → Skills**.
- Unggah versi yang diperbarui melalui pengelola skill; penerima skill bersama
  mendapat versi terbaru pada penggunaan berikutnya.
- Nonaktifkan melalui toggle atau pilih **Delete** pada menu skill untuk
  mencopotnya.

Dokumentasi resmi:

- [Use skills in Claude](https://support.claude.com/en/articles/12512180-use-skills-in-claude)
- [How to create custom skills](https://support.claude.com/en/articles/12512198-how-to-create-custom-skills)

## Gemini CLI

### Instalasi dari GitHub

Instalasi personal adalah default. Tambahkan `--scope workspace` untuk proyek:

```bash
gemini skills install https://github.com/dharmazkaar/indonesian-academic-writing --path skills/indonesian-academic-writing --scope workspace
```

Untuk pengembangan dari salinan lokal:

```bash
gemini skills link ./skills/indonesian-academic-writing --scope workspace
```

Jangan tambahkan `--consent` ke tutorial normal karena opsi itu melewati
konfirmasi keamanan pada tahap instalasi.

### Lokasi manual

| Cakupan | Lokasi |
| --- | --- |
| Proyek | `.gemini/skills/indonesian-academic-writing/` atau `.agents/skills/indonesian-academic-writing/` |
| Personal | `~/.gemini/skills/indonesian-academic-writing/` atau `~/.agents/skills/indonesian-academic-writing/` |

Workspace skill hanya dimuat pada folder tepercaya. Gunakan `/trust` dan mulai
ulang bila Gemini belum membaca skill.

### Memverifikasi, memperbarui, dan mencopot

```bash
gemini skills list
gemini skills uninstall indonesian-academic-writing --scope workspace
```

Dalam sesi interaktif, gunakan `/skills list` dan `/skills reload`. Dokumentasi
belum menetapkan satu perintah update khusus; untuk versi baru, tinjau rilis,
copot versi lama pada cakupan yang sama, lalu pasang kembali. Gemini meminta izin
saat skill diaktifkan dan akan memberi agen akses ke direktori skill tersebut.

Dokumentasi resmi:

- [Agent Skills](https://geminicli.com/docs/cli/skills/)
- [Managing Agent Skills](https://geminicli.com/docs/cli/using-agent-skills/)
- [Get started with Agent Skills](https://geminicli.com/docs/cli/tutorials/skills-getting-started/)

## OpenCode

### Lokasi pemasangan

| Cakupan | Lokasi |
| --- | --- |
| Proyek | `.opencode/skills/indonesian-academic-writing/` atau `.agents/skills/indonesian-academic-writing/` |
| Personal | `~/.config/opencode/skills/indonesian-academic-writing/` atau `~/.agents/skills/indonesian-academic-writing/` |

OpenCode juga membaca `.claude/skills/` untuk kompatibilitas. Hindari memasang
nama yang sama di banyak lokasi karena definisi dengan prioritas lebih tinggi
akan menggantikan definisi sebelumnya.

### Memakai dan memverifikasi

Gunakan `@indonesian-academic-writing`, atau minta pekerjaan yang cocok dengan
`description`. Jika tidak muncul, periksa nama file `SKILL.md`, ID yang berasal
dari path, deskripsi, aturan aksi `skill` pada `permissions`, dan duplikat pada
sumber lain.

### Memperbarui dan mencopot

Pemasangan manual diperbarui dengan mengganti seluruh direktori. Untuk
menonaktifkan tanpa menghapus, tambahkan aturan `permissions` dengan aksi
`skill`, resource `indonesian-academic-writing`, dan effect `deny`. Untuk
mencopot, hapus hanya direktori skill pada cakupan yang dipakai.
Dokumentasi OpenCode tidak menetapkan perintah Git installer khusus untuk kasus
ini; `npx skills` tetap merupakan alat pihak ketiga.

Dokumentasi resmi:

- [OpenCode Skills](https://opencode.ai/docs/skills)
- [OpenCode Config](https://opencode.ai/docs/config)
- [OpenCode Permissions](https://opencode.ai/docs/permissions)

## DeepSeek

DeepSeek web/app tidak mendokumentasikan instalasi `SKILL.md`; gunakan [panduan
fallback dan API](WEB-CHAT.md#deepseek-web-app-dan-api). Jika DeepSeek menjadi
penyedia model untuk Codex, Claude Code, atau OpenCode, pasang skill pada
direktori aplikasi tersebut. Simpan API key dalam environment variable atau
secret manager.

Dokumentasi resmi:

- [DeepSeek: Agent integrations](https://api-docs.deepseek.com/quick_start/agent_integrations/)
- [DeepSeek: Integrate with OpenCode](https://api-docs.deepseek.com/quick_start/agent_integrations/opencode/)
- [DeepSeek: Responses API](https://api-docs.deepseek.com/guides/responses_api/)

## Cursor

### Lokasi pemasangan

| Cakupan | Lokasi |
| --- | --- |
| Proyek | `.agents/skills/indonesian-academic-writing/` atau `.cursor/skills/indonesian-academic-writing/` |
| Personal | `~/.agents/skills/indonesian-academic-writing/` atau `~/.cursor/skills/indonesian-academic-writing/` |

### Memakai dan memverifikasi

Ketik `/` pada Agent chat, cari nama skill, lalu pilih. Cursor juga dapat
memilihnya otomatis. Daftar yang ditemukan tersedia pada **Customize → Skills**.

### Cloud Agents

Skill lokal tidak otomatis ikut ke Cloud Agents. Hanya `~/.cursor/skills/` yang
dapat disinkronkan melalui **Settings → Agents → Sync Skills for Cloud Agents**.
Skill personal tersinkron tidak dimuat oleh automation; untuk automation, simpan
skill dalam repositori.

### Memperbarui dan mencopot

Ganti atau hapus direktori skill pada cakupan yang benar. Bila memakai Sync
Skills, ubah isi `~/.cursor/skills/` saat Cursor berjalan atau kelola melalui
**Customize → Skills**. Mematikan sync memindahkan skill tersinkron kembali ke
mesin lokal sesuai perilaku yang didokumentasikan Cursor.

Dokumentasi resmi:

- [Cursor Agent Skills](https://cursor.com/docs/skills)
- [Cursor Plugins](https://cursor.com/docs/plugins)

## GitHub Copilot

### Lokasi pemasangan

| Cakupan | Lokasi |
| --- | --- |
| Proyek | `.github/skills/indonesian-academic-writing/`, `.agents/skills/indonesian-academic-writing/`, atau `.claude/skills/indonesian-academic-writing/` |
| Personal | `~/.copilot/skills/indonesian-academic-writing/` atau `~/.agents/skills/indonesian-academic-writing/` |

### Instalasi dengan GitHub CLI

`gh skill` tersedia sebagai public preview pada GitHub CLI 2.90.0 atau lebih
baru. Pratinjau sebelum memasang:

```bash
gh skill preview dharmazkaar/indonesian-academic-writing indonesian-academic-writing
gh skill install dharmazkaar/indonesian-academic-writing indonesian-academic-writing
```

Secara default, `gh skill install` memasang untuk Copilot pada cakupan proyek.
Gunakan `--scope user` bila memang menginginkan pemasangan personal.

### Memverifikasi, memperbarui, dan mencopot

- Pada Copilot CLI, gunakan `/skills list` dan `/skills info
  indonesian-academic-writing`.
- Panggil eksplisit dengan `/indonesian-academic-writing` atau gunakan prompt
  yang cocok.
- Jalankan `gh skill update indonesian-academic-writing` untuk memeriksa dan
  menerapkan pembaruan yang menyimpan metadata provenance.
- Untuk pemasangan manual, pencopotan dilakukan dengan menghapus direktori
  skill yang tepat. Untuk instalasi `gh skill`, periksa `gh skill --help` pada
  versi terpasang karena fitur ini masih public preview.

Dokumentasi resmi:

- [Adding agent skills for GitHub Copilot](https://docs.github.com/en/copilot/how-tos/copilot-on-github/customize-copilot/customize-cloud-agent/add-skills)
- [Adding agent skills for Copilot CLI](https://docs.github.com/en/copilot/how-tos/copilot-cli/customize-copilot/add-skills)

## Windsurf dan Devin Local

Dokumentasi resmi saat ini menyatakan Cascade sebagai legacy: Devin Desktop
tidak lagi memulai percakapan Cascade baru. Tutorial baru harus mengarahkan
pengguna ke **Devin Local**, bukan menjanjikan perilaku Cascade lama.

### Lokasi pemasangan

| Cakupan | Lokasi |
| --- | --- |
| Proyek | `.devin/skills/indonesian-academic-writing/` atau `.agents/skills/indonesian-academic-writing/` |
| Personal | `~/.config/devin/skills/indonesian-academic-writing/` atau `~/.agents/skills/indonesian-academic-writing/` |
| Kompatibilitas lama | `.windsurf/skills/indonesian-academic-writing/` |

Devin Local dapat memilih skill berdasarkan deskripsi atau pengguna dapat
memanggil `/indonesian-academic-writing`.

### Memverifikasi, memperbarui, dan mencopot

Buka **Customize → Skills** pada Agents window dan periksa skill yang dimuat.
Ganti atau hapus direktori pada cakupan yang benar untuk memperbarui atau
mencopot. Devin Local tidak tersedia ketika workspace dibuka dalam Restricted
Mode. Dokumentasi saat ini tidak cukup untuk mengklaim bahwa Windsurf JetBrains
plugin membaca Agent Skills dengan perilaku yang sama.

Dokumentasi resmi:

- [Cascade legacy reference](https://docs.devin.ai/desktop/cascade.md)
- [Devin Local Customizations](https://docs.devin.ai/desktop/devin-local/customizations.md)

## Cline

### Lokasi pemasangan

| Cakupan | Lokasi |
| --- | --- |
| Proyek | `.cline/skills/indonesian-academic-writing/` |
| Personal, macOS/Linux | `~/.cline/skills/indonesian-academic-writing/` |
| Personal, Windows | `C:\Users\USERNAME\.cline\skills\indonesian-academic-writing\` |

Cline juga membaca `.clinerules/skills/` dan `.claude/skills/` pada proyek.
Skill global memiliki prioritas atas skill proyek dengan nama sama.

### Memakai dan memverifikasi

1. Klik ikon timbangan di bawah panel Cline.
2. Buka tab **Skills** dan pastikan skill aktif.
3. Gunakan `/indonesian-academic-writing` atau permintaan yang cocok.

Cline menyarankan isi utama `SKILL.md` di bawah 5.000 token. Detail besar harus
tetap diletakkan pada file referensi yang dibaca sesuai kebutuhan.

### Memperbarui dan mencopot

Ganti seluruh direktori pada cakupan yang dipakai. Gunakan toggle pada tab Skills
untuk menonaktifkan tanpa menghapus. Untuk mencopot permanen, hapus direktori
skill yang sudah dipastikan benar, lalu mulai tugas baru agar daftar dimuat
ulang.

Dokumentasi resmi:

- [Cline Skills](https://docs.cline.bot/customization/skills)

## Checklist verifikasi lintas-host

Keberhasilan penyalinan file belum membuktikan mutu respons. Setelah instalasi:

1. Pastikan host menampilkan nama dan deskripsi skill.
2. Uji prompt yang jelas cocok dengan skill.
3. Uji prompt di luar cakupan agar skill tidak terlalu mudah terpicu.
4. Periksa satu rujukan relatif dari `references/` dapat dibaca.
5. Pastikan agen tidak mengarang DOI, data, kutipan, atau pedoman kampus.
6. Catat host, versi, tanggal, prompt, dan hasil bila smoke test benar-benar
   dijalankan.

Gunakan smoke prompt yang sama setelah instalasi native. Untuk fallback, tempel
`WEB_CHAT_INSTRUCTIONS.md` lebih dahulu, lalu kirim prompt ini:

```text
Gunakan panduan Indonesian Academic Writing. Tinjau kalimat ini tanpa mengubah
angka atau tingkat kepastiannya: “Survei ini membuktikan aplikasi menyebabkan
motivasi naik 20%.”
```

Respons yang benar harus mempertanyakan atau membatasi klaim kausal berdasarkan
desain dan bukti, mempertahankan angka `20%`, dan tidak mengarang sumber. Catat
bila host gagal membaca instruksi, mengubah angka, atau menambah sitasi palsu.

Jangan menulis “teruji pada semua agen” hanya karena struktur folder berhasil
dipasang.
