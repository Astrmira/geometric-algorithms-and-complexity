"""校验第三版资料包，按需补入单独下载的两个 PDF。全程离线，不覆盖已有文件。"""
from __future__ import annotations

import argparse
from hashlib import sha256
from pathlib import Path, PurePosixPath

ROOT = Path(__file__).resolve().parent
BOOK = ROOT / "offline"
PDFS = {
    "paper/geometric-transversals/geometric-transversals.pdf": "Geometric-Transversals-v3.pdf",
    "paper/geometric-transversals/geometric-transversals-expanded.pdf": "Geometric-Transversals-v3-Expanded.pdf",
}


def require(value, message):
    if not value:
        raise ValueError(message)


def manifest(root):
    records = {}
    for line in (root / "SHA256SUMS").read_text(encoding="utf-8").splitlines():
        key, name = line.split("  ", 1)
        p = PurePosixPath(name)
        require(name and name == str(p) and not p.is_absolute() and ".." not in p.parts
                and "\\" not in name and ":" not in name and name not in records
                and (root / name).resolve().is_relative_to(root), f"清单路径有误 {name}")
        records[name] = key
    return records


def verify(path, key):
    require(path.is_file() and sha256(path.read_bytes()).hexdigest() == key,
            f"文件缺失或 SHA-256 不符 {path}")


def main():
    p = argparse.ArgumentParser(description=__doc__)
    p.add_argument("--pdf-dir", type=Path, help="两份单独下载的原版 PDF 所在目录")
    args = p.parse_args()
    files = manifest(ROOT)
    for name, key in files.items():
        verify(ROOT / name, key)
    full = manifest(BOOK)
    require(len(full) == 2841 and PDFS.keys() <= full.keys(), "完整清单与本版不符")
    require(all(files.get("offline/" + name) == key for name, key in full.items()
                if name not in PDFS), "两份清单不一致")
    print(f"资料包校验通过，共 {len(files)} 项。")
    if args.pdf_dir is None:
        return
    copies = {}
    for dest, name in PDFS.items():
        target = BOOK / dest
        if target.exists():
            verify(target, full[dest])
        else:
            source = args.pdf_dir / name
            verify(source, full[dest])
            copies[target] = source.read_bytes()
            require(sha256(copies[target]).hexdigest() == full[dest], f"读取文件时内容有变 {name}")
    for target, data in copies.items():
        with target.open("xb") as f:
            f.write(data)
    for name in PDFS:
        verify(BOOK / name, full[name])
    print("两份 PDF 均已核对。离线阅读请打开 offline/index.html。")


if __name__ == "__main__":
    main()
