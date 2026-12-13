"""Generate portable module and command indexes from maintained source files.

Python 3.10+, standard library. --check reports stale generated indexes without
modifying them. Run after adding/removing a module or editing commands/catalog.json.
"""
from __future__ import annotations

import argparse
import json
from pathlib import Path
import re

ROOT = Path(__file__).resolve().parents[1]
SKILL = "indonesian-academic-writing"
GROUPS = [
    ("writing", "Menulis, menyunting, dan memparafrasakan isi"),
    ("language", "Tata bahasa dan ragam ilmiah Indonesia"),
    ("sections", "Fungsi dan penulisan setiap bagian"),
    ("chapters", "Penyusunan satu bab"),
    ("workflows", "Alur pekerjaan dan penggunaan bahan"),
    ("research", "Penalaran dan keselarasan penelitian"),
    ("citations", "Sitasi, sumber, dan daftar pustaka"),
    ("technical", "Penyajian data, tabel, rumus, dan visual"),
    ("documents", "Jenis dokumen dan adaptasi templat"),
    ("institutions", "Profil pedoman perguruan tinggi"),
    ("integrity", "Integritas dan batas penggunaan sumber"),
    ("quality", "Pemeriksaan mutu dan contoh penyuntingan"),
    ("prompts", "Contoh permintaan"),
    ("sources", "Asal bahan dan rujukan panduan"),
]


def title_of(path: Path) -> str:
    match = re.search(r"^# (.+)$", path.read_text(encoding="utf-8"), re.M)
    return (match.group(1).strip() if match else path.stem).replace("|", "\\|")


def module_index(ref: Path) -> str:
    text = """# Indeks Panduan Penulisan

<!-- Dihasilkan oleh scripts/update_indexes.py; sunting modul sumber, lalu regenerasi. -->

Mulai dari tujuan isi yang sedang ditulis: apa yang perlu dipahami pembaca, bukti
apa yang tersedia, dan hubungan gagasannya. Modul penulisan membantu membangun
kalimat, paragraf, dan penalaran; modul bagian menjelaskan fungsi isi; templat
kampus menjadi lapisan format. Jangan membaca seluruh indeks sebagai kewajiban
memuat semua modul sekaligus.

Untuk satu paragraf, baca panduan penulisan yang diperlukan dan fungsi bagiannya.
Untuk satu bab, pilih pengarah bab, lalu hanya modul subbagian yang relevan.
Untuk naskah utuh, gunakan alur dari bahan awal sampai pemeriksaan akhir.
Nomor bab/subbab mengikuti daftar isi pengguna, bukan nomor tetap dalam skill.

[Katalog perintah](commands.md) menyediakan pintasan sesuai sasaran.

"""
    covered = set()
    for directory, label in GROUPS:
        files = sorted((ref / directory).rglob("*.md"))
        if not files:
            continue
        text += f"## {label}\n\n| Panduan | Lokasi modul |\n| --- | --- |\n"
        for file in files:
            relative = file.relative_to(ref).as_posix()
            covered.add(relative)
            text += f"| [{title_of(file)}]({relative}) | `{relative}` |\n"
        text += "\n"
    rest = [p for p in sorted(ref.rglob("*.md"))
            if p.relative_to(ref).as_posix() not in covered
            and p.relative_to(ref).as_posix() not in {"INDEX.md", "commands.md"}]
    if rest:
        text += "## Modul tambahan\n\n"
        for file in rest:
            text += f"- [{title_of(file)}]({file.relative_to(ref).as_posix()})\n"
        text += "\n"
    return text.rstrip() + "\n"


def command_index(root: Path) -> str:
    entries = json.loads((root / "commands/catalog.json").read_text(encoding="utf-8"))
    text = """# Katalog Perintah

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
"""
    for item in entries:
        description = item["description"].replace("|", "\\|").replace("\n", " ")
        target = item["module"].removeprefix("references/")
        text += f"| `/{item['name']}` | {description} | [Panduan]({target}) |\n"
    return text.rstrip() + "\n"


def generated(root: Path) -> dict[Path, str]:
    ref = root / "skills" / SKILL / "references"
    return {ref / "INDEX.md": module_index(ref), ref / "commands.md": command_index(root)}


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--check", action="store_true")
    parser.add_argument("--root", type=Path, default=ROOT)
    args = parser.parse_args()
    stale = []
    for path, text in generated(args.root.resolve()).items():
        if not path.exists() or path.read_text(encoding="utf-8") != text:
            stale.append(path)
            if not args.check:
                path.parent.mkdir(parents=True, exist_ok=True)
                path.write_text(text, encoding="utf-8", newline="\n")
    if stale and args.check:
        for path in stale:
            print(f"PERLU DIPERBARUI: {path.relative_to(args.root.resolve())}")
        return 1
    print(f"{'LULUS' if args.check else 'SELESAI'}: indeks modul dan perintah; {len(stale)} berkas berubah/perlu diperbarui.")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
