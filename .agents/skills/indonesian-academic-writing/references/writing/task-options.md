# Memilih Fitur Penulisan Secara Terpisah

Semua fitur dapat digunakan sendiri. Pengguna tidak harus menyusun naskah lengkap, mengisi formulir panjang, atau memilih profil kampus untuk memperbaiki satu paragraf.

## Parameter yang dipahami dari bahasa biasa

| Parameter | Pilihan/contoh | Jika tidak disebut |
| --- | --- | --- |
| Tindakan | buat, kembangkan, sunting, parafrasakan, ringkas, telaah | Simpulkan dari permintaan; tanyakan bila dua tindakan menghasilkan makna berbeda |
| Unit | kalimat, paragraf, butir, subbab, bab, dokumen | Batasi pada teks atau sasaran yang diberikan |
| Fungsi | definisi, prosedur, hasil, pembahasan, sintesis, simpulan | Kenali dari konteks bagian; jangan menebak nomor bab |
| Pola paragraf | deduktif, induktif, campuran, gagasan di tengah | Pilih berdasarkan tujuan isi |
| Pengembangan | eksposisi, deskripsi, narasi prosedural, perbandingan, argumentasi | Pilih sesuai bahan dan kebutuhan pembaca |
| Ragam | formal ilmiah, lebih mudah dipahami, teknis untuk bidang tertentu | Formal ilmiah Indonesia, istilah tepat |
| Kedalaman | ringkas, setara, diperinci, analitis | Cukup untuk fungsi; jangan menambah fakta tanpa bahan |
| Batas | jumlah kata/paragraf, pertahankan angka/sitasi, teks saja | Pertahankan makna dan atribusi; panjang mengikuti kebutuhan |
| Bentuk hasil | teks bersih, sebelum–sesudah, anotasi, daftar temuan | Hasil yang diminta dahulu; catatan penting secukupnya |

Parameter adalah pilihan bahasa alami, **bukan argumen CLI yang diparsing secara deterministik**. Pengguna dapat menulis “parafrase saja, formal, jangan tambah isi” tanpa sintaks khusus. Pintasan hanya mengarahkan agen ke modul yang tepat.

## Contoh fitur mandiri

```text
/sunting-kalimat Perjelas subjek kalimat ini tanpa mengubah makna: …
/buat-paragraf Buat satu paragraf deduktif untuk menjelaskan konsep ini dari bahan berikut: …
/kembangkan-paragraf Perinci alasan pada paragraf kedua; gunakan data ini saja: …
/parafrase-akademik Parafrasa paragraf ini, panjang setara, pertahankan sitasi dan batas klaim: …
/ringkas-akademik Ringkas dua paragraf ini menjadi 100 kata, sertakan keterbatasannya: …
/cek-kohesi Periksa rujukan “ini/tersebut” dan istilah pada bagian berikut: …
/cek-koherensi Periksa urutan tiga paragraf ini; tunjukkan lompatan logikanya: …
/susun-argumentasi Bangun argumen dari temuan ini tanpa menambahkan klaim kausal: …
/sintesis-sumber Bandingkan dua sumber ini menurut metode dan batas temuannya: …
/buat-pembahasan Kembangkan penafsiran temuan kedua saja, dua paragraf: …
```

Pada agen tanpa adapter slash, sebutkan nama skill lalu gunakan kalimat setelah nama perintah. Semua pilihan tetap tunduk pada bahan yang tersedia dan [batas pekerjaan](../workflows/scoped-writing.md). Jangan menggunakan pilihan gaya sebagai alasan mengarang data, menghilangkan sitasi, atau melemahkan istilah teknis yang tepat.
