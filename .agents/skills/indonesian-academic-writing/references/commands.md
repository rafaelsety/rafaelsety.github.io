# Katalog Perintah

<!-- Dihasilkan oleh scripts/update_indexes.py dari commands/catalog.json. -->

Perintah adalah pintasan ke panduan isi, bukan pengganti penalaran, data, atau
templat. Semua perintah dapat dipersempit ke dokumen, bab, subbab, paragraf, atau
butir. Nama perintah tidak mengharuskan agen menulis seluruh bagian jika pengguna
hanya meminta revisi kecil.

Argumen ditulis bebas: sasaran, mode bantuan, bahan, pedoman, panjang, dan bentuk
keluaran. Gunakan konteks yang sudah tersedia dan tanyakan hanya informasi yang
menentukan hasil. Contoh:

- `/buat-simpulan satu paragraf dari hasil ini, tanpa menambah saran`
- `/tulis-bagian sunting paragraf kedua 2.3; pertahankan angka dan makna`
- `/baca-sumber buku.pdf bab 4 untuk membantu landasan teori`
- `/pilih-pedoman its-2022 untuk laporan tugas akhir ini`

Pemasangan melalui skills CLI memasang skill utama. Pintasan native memerlukan
adapter tambahan yang tersedia untuk Claude Code dan OpenCode di repositori.
Pada agen lain, gunakan nama skill dan permintaan bahasa biasa; jangan menganggap
semua agen mengenali sintaks `/nama-perintah`.

Seluruh perintah mengikuti [cakupan pekerjaan](workflows/scoped-writing.md) dan
[batas sumber serta alat](integrity/source-boundaries.md).

| Perintah | Fungsi | Modul |
| --- | --- | --- |
| `/akademik` | Pilih bantuan akademik sesuai bahan dan sasaran | [Panduan](workflows/scoped-writing.md) |
| `/buat-makalah` | Susun makalah kajian | [Panduan](documents/coursework.md) |
| `/buat-laporan-praktikum` | Susun laporan praktikum | [Panduan](documents/activity-reports.md) |
| `/buat-laporan-kuliah` | Susun tugas atau laporan mata kuliah | [Panduan](documents/coursework.md) |
| `/buat-laporan-proyek` | Susun laporan proyek/perancangan | [Panduan](documents/activity-reports.md) |
| `/buat-laporan-magang` | Susun laporan magang/pkl | [Panduan](documents/activity-reports.md) |
| `/buat-proposal` | Susun proposal penelitian | [Panduan](documents/proposal.md) |
| `/buat-tugas-akhir` | Susun tugas akhir | [Panduan](documents/final-project.md) |
| `/buat-skripsi` | Susun skripsi | [Panduan](documents/final-project.md) |
| `/buat-tesis` | Susun tesis | [Panduan](documents/graduate-research.md) |
| `/buat-disertasi` | Susun disertasi | [Panduan](documents/graduate-research.md) |
| `/buat-artikel-ilmiah` | Susun artikel ilmiah | [Panduan](documents/article.md) |
| `/buat-judul` | Susun atau perbaiki judul penelitian | [Panduan](sections/awal/judul.md) |
| `/buat-abstrak` | Susun atau perbaiki abstrak | [Panduan](sections/awal/abstrak.md) |
| `/buat-kata-kunci` | Susun atau perbaiki kata kunci | [Panduan](sections/awal/kata-kunci.md) |
| `/buat-latar-belakang` | Susun atau perbaiki latar belakang | [Panduan](sections/pendahuluan/latar-belakang.md) |
| `/buat-identifikasi-masalah` | Susun atau perbaiki identifikasi masalah | [Panduan](sections/pendahuluan/identifikasi-masalah.md) |
| `/buat-batasan-masalah` | Susun atau perbaiki batasan dan ruang lingkup | [Panduan](sections/pendahuluan/batasan-masalah.md) |
| `/buat-rumusan-masalah` | Susun atau perbaiki rumusan masalah dan pertanyaan penelitian | [Panduan](sections/pendahuluan/rumusan-masalah.md) |
| `/buat-tujuan-penelitian` | Susun atau perbaiki tujuan penelitian | [Panduan](sections/pendahuluan/tujuan-penelitian.md) |
| `/buat-manfaat-penelitian` | Susun atau perbaiki manfaat penelitian | [Panduan](sections/pendahuluan/manfaat-penelitian.md) |
| `/buat-sistematika-penulisan` | Susun atau perbaiki sistematika penulisan | [Panduan](sections/pendahuluan/sistematika-penulisan.md) |
| `/buat-penelitian-terdahulu` | Susun atau perbaiki penelitian terdahulu | [Panduan](sections/kajian/penelitian-terdahulu.md) |
| `/buat-celah-penelitian` | Susun atau perbaiki celah penelitian dan posisi kajian | [Panduan](sections/kajian/celah-penelitian.md) |
| `/buat-landasan-teori` | Susun atau perbaiki landasan teori dan konsep | [Panduan](sections/kajian/landasan-teori.md) |
| `/buat-kerangka-berpikir` | Susun atau perbaiki kerangka berpikir | [Panduan](sections/kajian/kerangka-berpikir.md) |
| `/buat-hipotesis` | Susun atau perbaiki hipotesis atau dugaan penelitian | [Panduan](sections/kajian/hipotesis.md) |
| `/buat-definisi-operasional` | Susun atau perbaiki definisi konseptual dan operasional | [Panduan](sections/kajian/definisi-operasional.md) |
| `/buat-desain-penelitian` | Susun atau perbaiki pendekatan dan desain penelitian | [Panduan](sections/metode/desain-penelitian.md) |
| `/buat-unit-dan-pemilihan` | Susun atau perbaiki unit kajian dan pemilihan data | [Panduan](sections/metode/unit-dan-pemilihan.md) |
| `/buat-jenis-dan-sumber-data` | Susun atau perbaiki jenis dan sumber data | [Panduan](sections/metode/jenis-dan-sumber-data.md) |
| `/buat-pengumpulan-data` | Susun atau perbaiki teknik dan prosedur pengumpulan data | [Panduan](sections/metode/pengumpulan-data.md) |
| `/buat-instrumen` | Susun atau perbaiki instrumen dan perangkat penelitian | [Panduan](sections/metode/instrumen.md) |
| `/buat-analisis-data` | Susun atau perbaiki teknik analisis data | [Panduan](sections/metode/analisis-data.md) |
| `/buat-mutu-penelitian` | Susun atau perbaiki pemeriksaan mutu, validitas, dan keabsahan | [Panduan](sections/metode/mutu-penelitian.md) |
| `/buat-etika-penelitian` | Susun atau perbaiki etika dan perlindungan data penelitian | [Panduan](sections/metode/etika-penelitian.md) |
| `/buat-hasil-penelitian` | Susun atau perbaiki hasil penelitian | [Panduan](sections/hasil/hasil-penelitian.md) |
| `/buat-pembahasan` | Susun atau perbaiki pembahasan | [Panduan](sections/hasil/pembahasan.md) |
| `/buat-perancangan` | Susun atau perbaiki perancangan | [Panduan](sections/hasil/perancangan.md) |
| `/buat-implementasi` | Susun atau perbaiki implementasi atau pelaksanaan proyek | [Panduan](sections/hasil/implementasi.md) |
| `/buat-pengujian-evaluasi` | Susun atau perbaiki pengujian dan evaluasi | [Panduan](sections/hasil/pengujian-evaluasi.md) |
| `/buat-simpulan` | Susun atau perbaiki simpulan atau kesimpulan | [Panduan](sections/penutup/simpulan.md) |
| `/buat-keterbatasan` | Susun atau perbaiki keterbatasan penelitian | [Panduan](sections/penutup/keterbatasan.md) |
| `/buat-implikasi` | Susun atau perbaiki implikasi penelitian | [Panduan](sections/penutup/implikasi.md) |
| `/buat-saran` | Susun atau perbaiki saran dan rekomendasi | [Panduan](sections/penutup/saran.md) |
| `/buat-lampiran` | Susun atau perbaiki lampiran | [Panduan](sections/akhir/lampiran.md) |
| `/bab-pendahuluan` | Kerjakan bab pendahuluan | [Panduan](chapters/pendahuluan.md) |
| `/bab-kajian-pustaka` | Kerjakan bab kajian pustaka | [Panduan](chapters/kajian-pustaka.md) |
| `/bab-metode` | Kerjakan bab metode | [Panduan](chapters/metode.md) |
| `/bab-hasil-dan-pembahasan` | Kerjakan bab hasil dan pembahasan | [Panduan](chapters/hasil-dan-pembahasan.md) |
| `/bab-penutup` | Kerjakan bab penutup | [Panduan](chapters/penutup.md) |
| `/tulis-bab` | Kerjakan satu bab menurut templat | [Panduan](INDEX.md) |
| `/tulis-bagian` | Kerjakan subbab, paragraf, atau butir | [Panduan](workflows/scoped-writing.md) |
| `/cek-eyd` | Periksa ejaan dan tanda baca | [Panduan](language/eyd-kbbi.md) |
| `/cek-kbbi` | Periksa kebakuan kata dan istilah | [Panduan](language/eyd-kbbi.md) |
| `/cek-bibliography` | Audit daftar pustaka | [Panduan](citations/bibliography.md) |
| `/cek-sitasi` | Audit dukungan klaim dan sitasi | [Panduan](citations/verification.md) |
| `/cari-referensi` | Cari sumber relevan dan terverifikasi | [Panduan](citations/search.md) |
| `/rapikan-akademik` | Sunting prosa ilmiah Indonesia | [Panduan](writing/editing.md) |
| `/parafrase-akademik` | Parafrasakan dengan atribusi | [Panduan](writing/paraphrase.md) |
| `/ringkas-akademik` | Ringkas sumber atau bagian naskah | [Panduan](writing/summary.md) |
| `/kembangkan-pembahasan` | Perdalam pembahasan berbasis bukti | [Panduan](sections/hasil/pembahasan.md) |
| `/cek-rumus` | Periksa simbol, rumus, dan dimensi | [Panduan](technical/equations.md) |
| `/cek-perhitungan` | Periksa perhitungan dan pembulatan | [Panduan](technical/numbers-units.md) |
| `/review-laporan` | Telaah laporan sesuai rubrik | [Panduan](quality/review.md) |
| `/review-skripsi` | Telaah keselarasan skripsi | [Panduan](quality/review.md) |
| `/final-check` | Periksa kesiapan naskah | [Panduan](quality/review.md) |
| `/baca-sumber` | Baca buku, PDF, DOCX, atau sumber lain | [Panduan](workflows/source-reading.md) |
| `/rencana-visual` | Rencanakan tabel, gambar, data, referensi | [Panduan](workflows/visual-evidence.md) |
| `/buat-tabel` | Susun tabel ilmiah dari bahan nyata | [Panduan](technical/tables.md) |
| `/buat-grafik` | Buat grafik dari data terverifikasi | [Panduan](technical/charts.md) |
| `/buat-gambar` | Buat diagram atau ilustrasi penjelas | [Panduan](technical/figures.md) |
| `/audit-data` | Audit konsistensi angka naskah | [Panduan](technical/data-consistency.md) |
| `/pilih-pedoman` | Pilih profil pedoman institusi | [Panduan](institutions/INDEX.md) |
| `/format-apa7` | Format sitasi dan pustaka APA edisi ke-7 | [Panduan](citations/format-apa7.md) |
| `/format-ieee` | Format sitasi dan pustaka IEEE | [Panduan](citations/format-ieee.md) |
| `/format-vancouver` | Format sitasi dan pustaka Vancouver/NLM | [Panduan](citations/format-vancouver.md) |
| `/buat-paragraf` | Buat paragraf dengan pola dan fungsi yang dipilih | [Panduan](writing/paragraphs.md) |
| `/kembangkan-paragraf` | Perinci gagasan dan penalaran paragraf | [Panduan](writing/paragraphs.md) |
| `/sunting-kalimat` | Perbaiki tata bahasa dan kejelasan kalimat | [Panduan](language/effective-sentences.md) |
| `/sunting-paragraf` | Sunting gagasan, urutan, dan bahasa paragraf | [Panduan](writing/editing.md) |
| `/cek-kohesi` | Periksa rujukan, istilah, dan penghubung | [Panduan](writing/cohesion.md) |
| `/cek-koherensi` | Periksa alur makna dan logika | [Panduan](writing/coherence.md) |
| `/susun-argumentasi` | Bangun klaim dengan bukti dan alasan | [Panduan](writing/argumentation.md) |
| `/audit-argumentasi` | Audit hubungan klaim dengan bukti | [Panduan](writing/argumentation.md) |
| `/sintesis-sumber` | Hubungkan beberapa sumber menjadi sintesis | [Panduan](writing/synthesis.md) |
| `/mulai-menulis` | Dampingi penulisan dari tahap yang tersedia | [Panduan](writing/from-zero.md) |
| `/pilih-gaya` | Atur pola, ragam, dan kedalaman tulisan | [Panduan](writing/task-options.md) |
| `/cek-tata-bahasa` | Periksa kata, frasa, klausa, dan kalimat | [Panduan](language/grammar-foundations.md) |
