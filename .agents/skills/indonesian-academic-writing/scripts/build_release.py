"""Build allowlisted release archives; never include raw sources or local caches."""
from pathlib import Path
import hashlib
import re
import zipfile

ROOT = Path(__file__).resolve().parents[1]
NAME = "indonesian-academic-writing"


def archive(dest: Path, files, base: Path, prefix: str):
    with zipfile.ZipFile(dest, "w", compression=zipfile.ZIP_DEFLATED) as output:
        for file in sorted(files):
            if file.is_symlink() or getattr(file, "is_junction", lambda: False)():
                raise ValueError(f"Link tidak diizinkan: {file}")
            relative = file.relative_to(base).as_posix()
            if not file.resolve().is_relative_to(base.resolve()):
                raise ValueError(f"Berkas keluar direktori: {relative}")
            info = zipfile.ZipInfo(prefix + "/" + relative, (1980, 1, 1, 0, 0, 0))
            info.compress_type = zipfile.ZIP_DEFLATED
            info.external_attr = 0o100644 << 16
            output.writestr(info, file.read_bytes())


def main():
    skill = ROOT / "skills" / NAME
    version = re.search(r'(?m)^  version: "([0-9]+\.[0-9]+\.[0-9]+)"$',
                        (skill / "SKILL.md").read_text(encoding="utf8")).group(1)
    dist = ROOT / "dist" / ("v" + version)
    dist.mkdir(parents=True, exist_ok=True)
    payload = [p for p in skill.rglob("*") if p.is_file()]
    if any(p.suffix != ".md" and p.name != "LICENSE" for p in payload):
        raise ValueError("Paket skill harus berisi pedoman Markdown dan LICENSE saja.")
    archive(dist / f"{NAME}-v{version}.zip", payload, skill, NAME)
    files = [ROOT / n for n in (
        "README.md", "LICENSE", "CHANGELOG.md", "WEB_CHAT_INSTRUCTIONS.md",
        ".gitignore", ".gitattributes",
    )]
    for directory, suffixes in {
        "skills": {".md", ""}, "assets": {".svg"}, "commands": {".json"},
        "docs": {".md"}, "scripts": {".py"}, "tests": {".py", ".md"},
    }.items():
        files.extend(p for p in (ROOT / directory).rglob("*")
                     if p.is_file() and p.suffix in suffixes and "__pycache__" not in p.parts)
    archive(dist / f"{NAME}-toolkit-v{version}.zip", files, ROOT, NAME + "-toolkit")
    sums = []
    for file in sorted(dist.glob("*.zip")):
        sums.append(hashlib.sha256(file.read_bytes()).hexdigest() + "  " + file.name)
        print(file.name)
    (dist / "SHA256SUMS.txt").write_text("\n".join(sums)+"\n", encoding="utf8")


if __name__ == "__main__":
    main()
