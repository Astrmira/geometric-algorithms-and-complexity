"""将 v5.5 的正文与沿用的论证合到独立的编译目录。"""
from pathlib import Path
import argparse
import hashlib
import shutil

HERE = Path(__file__).resolve().parent
NAME = "geometric-transversals-v5.5"
BASE_ASSETS = ("checks/planar-assembly.tex",)
BOOK_ASSETS = ("checks/verify_examples.py", "fonts/OFL.txt", "fonts/STIXTwoMath-Regular.otf",
               "fonts/STIXTwoText-Regular.otf", "fonts/STIXTwoText-Italic.otf",
               "fonts/STIXTwoText-SemiBold.otf", "fonts/STIXTwoText-SemiBoldItalic.otf")


def digest(path):
    data = path.read_bytes()
    if path.suffix == ".tex":
        data = data.replace(b"\r\n", b"\n")
    return hashlib.sha256(data).hexdigest()


def sources(base):
    """新稿与原稿重名时采用新稿，原稿不改动。"""
    inherited = {name: base / name for name in BASE_ASSETS}
    inherited.update({f"chapters/{p.name}": p for p in (base / "chapters").glob("*.tex")})
    revised = {
        p.relative_to(HERE).as_posix(): p
        for sub in ("", "chapters", "results", "turns", "story")
        for p in (HERE / sub).glob("*.tex")
    }
    revised.update({name: HERE / name for name in BOOK_ASSETS})
    return inherited | revised


def prepare(base, target):
    base = base.resolve()
    target = target.resolve()
    if any(target == src or src in target.parents or target in src.parents for src in (base, HERE)):
        raise ValueError("请使用独立的编译目录，保留原始书稿。")
    if not (base / "geometric-transversals.tex").is_file():
        raise FileNotFoundError(f"未找到第五版共用源码目录 {base}")
    items = sources(base)
    expected = HERE / "shared.sha256"
    common = {key: src for key, src in items.items() if not src.is_relative_to(HERE)}
    manifest = {}
    for line in expected.read_text(encoding="utf-8").splitlines():
        stamp, key = line.split("  ", 1)
        if key in manifest:
            raise ValueError(f"共用文件重复登记 {key}")
        manifest[key] = stamp
    if common.keys() != manifest.keys():
        raise ValueError(f"共用文件范围与本版编目不符 {sorted(common.keys() ^ manifest.keys())}")
    for key, src in common.items():
        if digest(src) != manifest[key]:
            raise ValueError(f"共用文件与本版编目不符，请核对 {key}")

    for key in items:
        dst = target / key
        if dst.is_symlink() or dst.resolve() != dst or (dst.exists() and
                (not dst.is_file() or dst.stat().st_nlink != 1)):
            raise ValueError(f"不能覆盖链接或其他非常规文件 {dst}")
    target.mkdir(parents=True, exist_ok=True)
    for key, src in items.items():
        dst = target / key
        dst.parent.mkdir(parents=True, exist_ok=True)
        if not dst.is_file() or src.read_bytes() != dst.read_bytes():
            shutil.copyfile(src, dst)
    print(f"已将 {len(items)} 个编译输入整理到 {target}")
    return target


def main():
    cli = argparse.ArgumentParser(description=__doc__)
    cli.add_argument("target", type=Path, help="独立编译目录")
    cli.add_argument("--base", type=Path, default=HERE.parent, help="共用的第五版源码目录")
    args = cli.parse_args()
    prepare(args.base, args.target)


if __name__ == "__main__":
    main()
