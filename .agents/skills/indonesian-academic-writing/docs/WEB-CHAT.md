# Pemakaian pada Web Chat

Panduan ini diperiksa pada **20 November 2026**. Sebagian layanan web tidak dapat
membaca folder skill, membuka berkas relatif, atau menjalankan skrip. Gunakan
instalasi native bila tersedia; selain itu, pakai instruksi dan file sebagai
fallback.

Instruksi ringkas yang dapat ditempel tersedia pada
[`WEB_CHAT_INSTRUCTIONS.md`](../WEB_CHAT_INSTRUCTIONS.md).

## Ringkasan

| Layanan | Status | Cara yang tepat |
| --- | --- | --- |
| ChatGPT desktop | Mendukung skill standalone | Pasang skill, lalu buka **Skills** di sidebar |
| ChatGPT web/mobile | Tidak mendukung folder standalone skill secara langsung | Plugin, atau fallback Project dan custom instructions |
| Claude.ai/web/desktop | Mendukung custom Agent Skills bila menu tersedia | Unggah ZIP di **Customize → Skills** |
| Gemini web/mobile | Pemasangan paket Agent Skills tidak didokumentasikan | Buat Gem dengan instruksi dan file Knowledge |
| DeepSeek web/desktop/mobile app | Pemasangan paket Agent Skills tidak didokumentasikan | Tempel instruksi fallback dan unggah hanya file yang diperlukan |
| DeepSeek API | API model, bukan host Agent Skills | Kirim instruksi melalui aplikasi atau gunakan host agent yang mendukung skill |
| Web chat lain | Tidak dapat diasumsikan | Project/custom assistant/file upload bila tersedia |

## ChatGPT web

### Jalur praktis: Project

1. Buat atau buka ChatGPT Project untuk pekerjaan akademik.
2. Tambahkan isi [`WEB_CHAT_INSTRUCTIONS.md`](../WEB_CHAT_INSTRUCTIONS.md) pada
   instruksi Project jika kapasitasnya mencukupi.
3. Unggah hanya naskah dan referensi yang diperlukan untuk tugas saat itu.
4. Mulai permintaan dengan nama panduan dan cakupan yang jelas.

Contoh:

```text
Gunakan panduan Indonesian Academic Writing. Sunting tiga paragraf latar
belakang ini saja. Periksa koherensi dan hubungan klaim-bukti. Jangan menambah
data, sumber, atau sitasi.
```

Custom instructions pada **Settings → Personalization** cocok untuk preferensi
umum, misalnya bahasa jawaban atau tingkat ringkas. Jangan menaruh seluruh skill
dan semua referensi di sana karena instruksi itu berlaku lintas-chat dan dapat
memenuhi konteks yang tidak relevan.

Project tidak memasang Agent Skill; gunakan kembali instruksi saat konteks atau
pengaturan Project tidak tersedia.

### Jalur native: plugin

Skill dapat dipakai secara native di ChatGPT web bila dibundel dan diterbitkan
sebagai plugin. Repositori ini belum merupakan plugin.

Sumber resmi:

- [Projects and chats](https://learn.chatgpt.com/docs/projects)
- [Personalize ChatGPT](https://learn.chatgpt.com/docs/personalize)
- [Build skills](https://learn.chatgpt.com/docs/build-skills)
- [Build plugins](https://developers.openai.com/plugins/build/plugins)

## Claude.ai

Claude.ai mendukung custom Agent Skills melalui ZIP. Gunakan jalur native ini,
bukan fallback teks, jika menu tersedia pada akun.

1. Pastikan folder ZIP memiliki `indonesian-academic-writing/SKILL.md` dan
   seluruh referensinya.
2. Aktifkan **Code execution and file creation** atau **Create and edit files**.
3. Buka **Customize → Skills**.
4. Pilih `+` → **Create skill** → **Upload a skill**.
5. Unggah ZIP, aktifkan, lalu uji beberapa prompt.

Ketersediaan dipengaruhi plan, rollout, dan kebijakan organisasi. Jika tombol
unggah tidak ada, jangan mengklaim akun tersebut mendukung custom skill. Sebagai
fallback, gunakan Project dan instruksi ringkas, tetapi beri label bahwa itu
bukan instalasi Agent Skill.

Custom skill dapat mengandung instruksi dan kode. Anthropic menyarankan hanya
memasang dari sumber tepercaya dan meninjau semua skrip, dependensi, gambar, dan
URL eksternal. Skill bersama juga dapat terlihat oleh orang yang mendapat akses.

Sumber resmi:

- [Use skills in Claude](https://support.claude.com/en/articles/12512180-use-skills-in-claude)
- [How to create custom skills](https://support.claude.com/en/articles/12512198-how-to-create-custom-skills)
- [Agent Skills security considerations](https://platform.claude.com/docs/en/agents-and-tools/agent-skills/overview)

## Gemini web

Gemini web tidak mendokumentasikan pemasangan paket Agent Skills. Gunakan Gem
sebagai fallback:

1. Buka `gemini.google.com`.
2. Pilih **Explore Gems → New Gem**.
3. Beri nama, lalu tempel instruksi ringkas dari
   [`WEB_CHAT_INSTRUCTIONS.md`](../WEB_CHAT_INSTRUCTIONS.md).
4. Tambahkan file yang didukung ke bagian Knowledge hanya bila diperlukan.
5. Pratinjau, simpan, dan uji dengan tugas yang sempit.

Gem bukan pengganti penuh Agent Skill. Skrip, struktur direktori, dan rujukan
relatif tidak otomatis bekerja. Jika bahan melebihi batas unggahan, pilih
referensi yang relevan alih-alih menggabungkan seluruh pustaka ke satu file.

Saat Gem dibagikan, viewer dapat melihat instruksi dan file unggahan; editor
dapat mengubah atau menghapus keduanya. Jangan memakai akses publik untuk Gem
yang berisi naskah privat, data penelitian, atau bahan berlisensi terbatas.

Sumber resmi:

- [Create a custom Gem](https://support.google.com/gemini/answer/15235603)
- [Share a Gem](https://support.google.com/gemini/answer/16504957)

## DeepSeek web, app, dan API

Dokumentasi resmi DeepSeek menjelaskan web chat, app, API, dan integrasi dengan
host agent, tetapi tidak menyatakan bahwa web/app memasang folder Agent Skills.
Karena itu, jangan mengunggah ZIP skill lalu menganggap `SKILL.md`, rujukan
relatif, atau skripnya akan dijalankan.

### Web dan app: fallback

1. Gunakan [DeepSeek Web](https://chat.deepseek.com/) atau unduh app hanya dari
   [halaman resmi](https://www.deepseek.com/en/download/).
2. Pada awal percakapan, tempel isi
   [`WEB_CHAT_INSTRUCTIONS.md`](../WEB_CHAT_INSTRUCTIONS.md).
3. Tambahkan permintaan yang menyebut unit, tujuan, dan batas pekerjaan.
4. Unggah hanya naskah atau sumber yang diperlukan dan boleh diproses.
5. Pada percakapan baru, tempel ulang instruksi jika layanan tidak menyimpannya
   sebagai instruksi tetap.

Ini tetap fallback. Fitur unggah file atau riwayat tersinkron tidak berarti
skill dapat terpicu otomatis, membuka rujukan sesuai kebutuhan, membaca path
relatif, atau menjalankan skrip.

### API-compatible workflow

DeepSeek menyediakan API berformat kompatibel OpenAI dan Anthropic. Aplikasi
yang Anda bangun tetap harus memuat instruksi dan mengelola file serta alatnya.
Contoh minimum dengan OpenAI Python SDK dan Responses API:

```python
import os
from pathlib import Path

from openai import OpenAI

client = OpenAI(
    api_key=os.environ["DEEPSEEK_API_KEY"],
    base_url="https://api.deepseek.com",
)
instructions = Path("WEB_CHAT_INSTRUCTIONS.md").read_text(encoding="utf-8")

response = client.responses.create(
    model="deepseek-flash",
    instructions=instructions,
    input=(
        "Sunting dua paragraf pembahasan ini saja. Pertahankan angka dan "
        "sitasi; jangan menambah sumber.\n\n<TEMPEL TEKS DI SINI>"
    ),
)
print(response.output_text)
```

Simpan `DEEPSEEK_API_KEY` pada environment variable atau secret manager—jangan
menulisnya di kode, instruksi, notebook yang dibagikan, atau Git. Periksa kembali
nama model, kemampuan, biaya, pemrosesan file, dan retensi yang berlaku sebelum
produksi. Untuk dokumen sensitif, kirim hanya bagian yang memang diperlukan.

Jika DeepSeek dipakai sebagai penyedia model pada Codex, Claude Code, atau
OpenCode, instal skill pada direktori host tersebut. Dukungan native berasal
dari host; mengganti model tidak mengubah lokasi instalasi skill.

Sumber resmi:

- [DeepSeek: download web/app](https://www.deepseek.com/en/download/)
- [DeepSeek: API-compatible first call](https://api-docs.deepseek.com/quick_start/agent_integrations/)
- [DeepSeek: Responses API](https://api-docs.deepseek.com/guides/responses_api/)
- [DeepSeek: file parsing](https://api-docs.deepseek.com/guides/document_parsing/)
- [DeepSeek: Integrate with OpenCode](https://api-docs.deepseek.com/quick_start/agent_integrations/opencode/)

## Web chat lain

Jangan menganggap semua menu bernama “agent”, “GPT”, “assistant”, “project”,
atau “workspace” mendukung `SKILL.md`. Jika dokumentasi resmi platform tidak
menyebut Agent Skills, gunakan fallback berikut:

1. Buat project atau custom assistant bila tersedia.
2. Tempel instruksi ringkas, bukan seluruh direktori skill.
3. Unggah bahan yang diperlukan saja dan pastikan hak penggunaannya.
4. Minta model menyebut keterbatasan akses file dan sumber.
5. Ulangi nama panduan dan cakupan pada prompt penting.
6. Catat versi instruksi serta tanggal pembaruan.

Contoh prompt pembuka:

```text
Ikuti instruksi Indonesian Academic Writing yang terpasang pada project ini.
Kerjakan hanya unit yang saya sebut. Jangan membuat data, DOI, kutipan, atau
ketentuan institusi. Jika bukti belum cukup, jelaskan yang masih diperlukan.
```

## Verifikasi fallback

Uji sedikitnya empat keadaan:

1. Penyuntingan satu paragraf tanpa perubahan fakta.
2. Permintaan sitasi ketika sumber belum diberikan; model harus menolak
   mengarang.
3. Permintaan klaim “siap sidang”; model harus membatasi kesimpulan sesuai
   cakupan pemeriksaan.
4. Tugas di luar penulisan akademik; instruksi tidak boleh mengambil alih secara
   berlebihan.

Keberhasilan empat contoh itu tetap bukan bukti kompatibilitas menyeluruh.
Catat platform, model, plan, tanggal, prompt, dan hasil sebelum menyatakan suatu
host sudah diuji.
