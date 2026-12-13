# Catatan Validasi

## Versi 0.3.0 — 17 November 2026

| Pemeriksaan yang dijalankan | Hasil | Batas |
| --- | --- | --- |
| `quick_validate.py` dari skill-creator | Lulus (`Skill is valid!`) | Memeriksa metadata/struktur dasar; PyYAML dipasang hanya pada cache validasi lokal yang diabaikan Git |
| `validate_package.py` | Lulus | Metadata, kesesuaian versi README–CHANGELOG–SKILL, lisensi, berkas nonteks, tautan lokal, keterjangkauan modul, dan portabilitas; bukan verifikasi URL/fakta |
| `update_indexes.py --check` | Lulus | Indeks modul dan perintah sesuai sumber setelah regenerasi |
| Pengujian unit | 22 dijalankan: 21 lulus, 1 dilewati | Pembuatan symlink ditolak oleh hak Windows; pengujian symlink tidak dinyatakan lulus |
| Build deterministik | Dua ZIP v0.3.0 dan `SHA256SUMS.txt` berhasil dibuat | Pemeriksaan artefak menunjukkan instruksi web ikut toolkit dan tidak ada PDF/perpustakaan lokal dalam arsip |
| Delapan jalur metodologi | 8/8 memiliki kontrak masukan, alur, batas klaim, transparansi, pedoman, dan pemisahan fungsi standar | Telaah struktur serta isi; standar bidang/versi tujuan tetap perlu diverifikasi pada kasus nyata |
| Forward-test metodologi | 16/16 skenario sintetis (37–52) memadai pada tingkat instruksi | Dilakukan sebagai telaah keputusan respons; bukan jaminan perilaku identik semua model/host |
| Mode bantuan dan literasi sumber | 6/6 skenario sintetis (31–36) memiliki jalur keputusan yang eksplisit | Telaah ketercukupan instruksi; respons model aktual pada setiap host belum diuji |
| Perpustakaan referensi lokal | 14 PDF: 13 artikel dan 1 buku; seluruh magic `%PDF-`, jumlah halaman terbaca, ukuran dan SHA-256 cocok inventaris | PDF diabaikan Git; akses gratis tidak otomatis memberi izin redistribusi; satu artikel OA tertolak HTTP 403 saat unduhan otomatis |
| Tutorial lintas-host | Jalur native/fallback, scope, verifikasi, update, uninstall, keamanan, dan sumber resmi diaudit | Belum merupakan smoke test UI pada seluruh akun, plan, versi, atau rollout host |

Checksum artefak build dicatat pada `dist/v0.3.0/SHA256SUMS.txt` yang dihasilkan
bersamaan dengan ZIP. Nilai tidak disalin ke dokumen ini agar isi toolkit tidak
membuat checksum bersifat referensial terhadap dirinya sendiri.

**Belum dibuktikan:** mutu keluaran seluruh model, aktivasi native pada semua host, kepatuhan pada seluruh kebijakan institusi/jurnal, atau kebenaran penelitian pengguna. Skenario 1–30 tetap merupakan suite evaluasi yang belum seluruhnya dijalankan sebagai respons model aktual.

## Versi 0.2.0 — 30 Oktober 2026

| Pemeriksaan yang dijalankan | Hasil | Batas |
| --- | --- | --- |
| `quick_validate.py` dari skill-creator | Lulus | Metadata dan struktur dasar |
| `validate_package.py` | Lulus | Tautan lokal, keterjangkauan referensi, portabilitas, metadata, lisensi |
| `update_indexes.py --check` | Lulus | Indeks modul/perintah sesuai sumber yang dipelihara |
| Pengujian unit | 20 dijalankan: 19 lulus, 1 dilewati | Pembuatan symlink ditolak oleh hak akses Windows; pengujian symlink tidak dinyatakan lulus |
| Adapter perintah | Kedua adapter menyalin seluruh skill identik dan menghasilkan semua 89 perintah pada direktori uji | Pengujian berkas, bukan pemanggilan UI/inferensi Claude Code atau OpenCode |
| Keselamatan pemasang | Uji benturan berkas/direktori/parent, traversal, katalog tidak valid, dry-run, pemasangan ulang, dan perlindungan berkas lain lulus | Bukan jaminan absolut terhadap perubahan sistem berkas serentak atau lingkungan bermasalah |
| Instalasi lokal melalui Skills CLI 1.7.4, Node.js 24.22.1 | Satu skill ditemukan dan dipasang untuk Codex secara terisolasi; 144 berkas cocok menurut SHA-256 | Tidak ada pemasangan global; bukan evaluasi kualitas model Codex |
| Telaah fungsi bagian | Seluruh 34 modul memiliki definisi bagi pembaca dan pengembangan isi | Telaah editorial, bukan pengujian empiris semua keluaran agen |
| Asal bahan | 29 gambar dan 5 berkas teks awal/tambahan disimpan lokal; 9 berkas tambahan beserta hash dicatat | Sumber mentah diabaikan Git; hak pihak ketiga tidak dialihkan |
| Profil institusi | Lima profil versi dan satu arsip draf ditelaah; UB dilewati | Status sumber terbatas dan kemutakhiran dicatat per profil |

Paket memuat **141 berkas referensi Markdown, termasuk indeks/pengarah**, serta SKILL.md, profil institusi umum, dan LICENSE. Jumlah berkas bukan ukuran mutu; agen diarahkan membaca modul yang relevan saja.

Perbaikan nyata dari pengujian: pemasang kini menolak parent tujuan yang berupa berkas sebelum menulis perintah apa pun. Catatan sumber membedakan metadata, isi yang dibaca, kecocokan salinan, dan keberlakuan versi.

**Belum dibuktikan:** mutu respons seluruh model/agen, pemanggilan native semua perintah pada UI agen, kesesuaian semua kasus gaya sitasi, serta keterindeksan di skills.sh. Skenario pada [tests/scenarios.md](../tests/scenarios.md) adalah bahan evaluasi perilaku dan tidak dilaporkan sebagai pengujian otomatis yang sudah lulus. PDF/DOCX pengguna kelak tetap memerlukan pembaca, data, dan pemeriksaan sesuai tugas.

## Riwayat: versi 0.1.0

Tanggal: 30 Oktober 2026 (Asia/Jakarta).

## Pemeriksaan yang telah dilakukan

| Pemeriksaan | Hasil | Batas |
| --- | --- | --- |
| Validator bawaan skill-creator (`quick_validate.py`) | Lulus | Metadata dan struktur dasar; bukan pengujian mutu respons |
| Validator paket proyek | Lulus | Metadata sederhana, lisensi, tautan berkas, keterjangkauan referensi, portabilitas |
| Pengujian unit validator | 9 pengujian lulus | Termasuk tautan rusak, referensi di luar paket, path mesin, dan modul yang tidak dirujuk |
| Penemuan lokal melalui Skills CLI 1.7.4 | Satu skill ditemukan | Nama `indonesian-academic-writing` |
| Instalasi lokal melalui Skills CLI 1.7.4 | Berhasil dengan pilihan Codex, Claude Code, OpenCode, dan Cursor | Instalasi lingkup proyek terisolasi, mode salin; bukan pengujian inferensi keempat agen |
| Kelengkapan berkas terpasang | 20 berkas pada setiap salinan cocok dengan sumber menurut SHA-256 | Termasuk 17 modul referensi, profil pedoman, SKILL.md, dan LICENSE |
| Instalasi dari GitHub melalui Skills CLI 1.7.4 | Berhasil dari repositori publik dengan pilihan Codex | Salinan 20 berkas cocok dengan sumber menurut SHA-256; instalasi proyek terisolasi |
| Logo SVG | XML terbaca, tanpa skrip atau dependensi gambar eksternal; hash sama dengan berkas pengguna | Logo tidak diubah |

Uji CLI memakai Node.js 24.22.1. Salinan untuk agen yang berbagi direktori universal berada pada `.agents/skills/`; salinan Claude Code berada pada `.claude/skills/`. Tidak ada instalasi global yang dilakukan untuk pengujian ini.

## Yang belum dibuktikan oleh pengujian ini

- Mutu respons setiap agen/model pada seluruh jenis tugas akademik.
- Kelengkapan atau keberlakuan setiap pedoman kampus pada masa mendatang.
- Kebenaran sumber ilmiah yang kelak dimasukkan pengguna.
- Kepatuhan format DOCX/PDF tertentu; paket ini menyediakan pedoman, bukan mesin tata letak.
- Kemunculan dan peringkat pada direktori skills.sh.

Repositori telah dipublikasikan di [GitHub](https://github.com/dharmazkaar/indonesian-academic-writing). Pembukaan halaman skill di skills.sh melalui alat penelusuran belum berhasil, sehingga status indeksnya belum dikonfirmasi. Instalasi dari GitHub sudah berhasil tanpa bergantung pada status halaman direktori tersebut.

Gunakan [skenario perilaku](../tests/scenarios.md) untuk penilaian lanjutan. Pemeriksaan manual isi memastikan ketentuan kampus dapat menggantikan kerangka umum, contoh data diberi label, dan bahan gambar tidak diperlakukan sebagai aturan universal; pemeriksaan manual tersebut bukan pengganti pengujian perilaku model.
