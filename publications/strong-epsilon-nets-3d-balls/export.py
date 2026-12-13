"""从核对后的投稿包导出分篇。目标只接受空目录或刚初始化的 Git 仓库。"""
from __future__ import annotations

import argparse
import hashlib
from io import BytesIO
import json
from pathlib import Path
import sys
from zipfile import ZipFile

BASE = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(BASE / "paper/arxiv"))
from bundle import ARCHIVE, PAPER, PUB, Source, digest
from prepare import PACKAGE, archive, contents


def export_files(source: Source) -> dict[str, bytes]:
    expected = contents(source)
    # 旧提交和工作区可能已有投稿包。按提交导出时只使用该提交的材料。
    has_package = (bool(source.git("ls-tree", "--name-only", source.rev, "--", ARCHIVE))
                   if source.rev else PACKAGE.is_file())
    data_zip = source.read(ARCHIVE) if has_package else archive(expected)
    with ZipFile(BytesIO(data_zip)) as package:
        actual = package.namelist()
        if len(actual) != len(expected) or set(actual) != set(expected):
            raise ValueError("投稿包文件清单与分篇不一致。")
        for key, data in expected.items():
            if package.read(key) != data:
                raise ValueError(f"投稿包与本篇源码内容不一致，文件为 {key}。")
    # 预览须来自同一份材料，防止只重打源码包后带走过期的 PDF。
    stamp = json.loads(source.read("paper/arxiv/build.json"))
    pdf = source.read("paper/arxiv/preview.pdf")
    fingerprint = digest(expected)
    if (stamp["contents_sha256"] != fingerprint or
            stamp["preview_sha256"] != hashlib.sha256(pdf).hexdigest() or
            stamp["anonymous_sha256"] != hashlib.sha256(source.read(PAPER[:-4] + ".pdf")).hexdigest()):
        raise ValueError("论文与预览不在同一次构建中。请使用 prepare.py --compile 重新构建。")
    files = {
        "paper/main.tex": expected["main.tex"],
        "paper/main.pdf": pdf,
        "README.md": source.normalized(PUB + "README.public.md"),
        ".gitignore": source.normalized(PUB + ".gitignore.public"),
        "SOURCE_REVISION": ((source.rev or "sha256:" + fingerprint) + "\n").encode(),
    }
    for name, data in expected.items():
        if name.startswith(("anc/code/", "anc/lean/")):
            files[name.removeprefix("anc/")] = data
    return files


def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("destination", type=Path, help="接收公开文件的空目录")
    group = parser.add_mutually_exclusive_group()
    group.add_argument("--revision", help="总仓的提交或标签，默认 HEAD")
    group.add_argument("--worktree", action="store_true", help="核对工作区的投稿包并导出快照")
    args = parser.parse_args()
    dest = args.destination.resolve()
    if dest == BASE or dest.is_relative_to(BASE):
        parser.error("导出目录须位于总仓之外。")
    dest.mkdir(parents=True, exist_ok=True)
    if any(p.name != ".git" for p in dest.iterdir()):
        parser.error("目标非空。请导出到新的暂存目录，以便核对差异。")
    source = Source(None if args.worktree else (args.revision or "HEAD"))
    files = export_files(source)
    for path, data in sorted(files.items()):
        out = dest / path
        out.parent.mkdir(parents=True, exist_ok=True)
        out.write_bytes(data)
    print(f"已核对投稿包并导出 {len(files)} 个文件。")


if __name__ == "__main__":
    main()
