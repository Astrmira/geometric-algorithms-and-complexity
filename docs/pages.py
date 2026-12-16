"""从本次编译的两份辅助文件与 PDF 生成证据页码表，保留历史归档。"""
import argparse
import re
from pathlib import Path

import fitz

from catalog import DOC, PAPER, read, require, table

LABEL = re.compile(r"\\newlabel\{([^}]+)\}\{\{([^}]*)\}\{([^}]*)\}\{.*\}\{([^{}]+)\}\{.*")
EDITIONS = {"main": "geometric-transversals", "expanded": "geometric-transversals-expanded"}
TARGET = DOC / "pages.tsv"


def edition(folder, key, rows, previous, use_aux):
    name = EDITIONS[key]
    aux = folder / (name + ".aux")
    labels = {}
    if use_aux:
        for line in read(aux).splitlines():
            match = LABEL.match(line)
            if match:
                labels[match[1]] = match.groups()[1:]
    records = {}
    with fitz.open(folder / (name + ".pdf")) as pdf:
        names = pdf.resolve_names()
        for row in rows:
            code, anchor = row["id"], row["anchor"]
            if use_aux:
                require(anchor in labels, f"{name} 未找到标签 {anchor}")
                number, printed, dest = labels[anchor]
                if dest.startswith("section*."):
                    number = "-"
            else:
                old = previous[code]
                require(old["label"] == anchor, f"证据标签已变化 {code}")
                number, printed, dest = [old[key + s] for s in ("_n", "_print", "_destination")]
            require(dest in names, f"{name} 缺少 PDF 引用目标 {code} {dest}")
            page = names[dest]["page"] + 1
            require(1 <= page <= len(pdf), f"{name} 引用页不存在 {code}")
            if anchor.startswith(("thm:", "cor:", "lem:", "prop:")):
                require(dest == "theorem." + number, f"{name} 引用与定理号不符 {code} {dest}")
            if code == "R19C":
                require(number == "19.5", f"{name} 平面预算定理编号已变")
            records[code] = (number, printed, str(page), dest)
        print(f"{name} 共 {len(pdf)} 页，已核对 {len(records)} 项引用目标。")
    return records


def main():
    cli = argparse.ArgumentParser(description=__doc__)
    cli.add_argument("--folder", type=Path, default=PAPER, help="两版构建产物的目录")
    cli.add_argument("--write", action="store_true", help="用同一次编译生成的辅助文件和 PDF 重建页表")
    cli.add_argument("--aux", action="store_true", help="额外核对辅助文件中的定理号和印刷页")
    args = cli.parse_args()
    rows = table(DOC / "evidence.tsv")
    previous = {} if args.write else {r["id"]: r for r in table(TARGET)}
    if not args.write:
        require(set(previous) == {r["id"] for r in rows}, "页表与断言编号不一致")
    values = [edition(args.folder, key, rows, previous, args.write or args.aux) for key in EDITIONS]
    lines = [["id", "label", *(k + s for k in EDITIONS
                                for s in ("_n", "_print", "_pdf", "_destination"))]]
    for row in rows:
        code = row["id"]
        lines.append([code, row["anchor"], *values[0][code], *values[1][code]])
    text = "".join("\t".join(line) + "\n" for line in lines)
    if args.write:
        TARGET.write_text(text, encoding="utf8", newline="\n")
    else:
        require(read(TARGET) == text, "页表已变化，请使用 --write 重建工作区版本")


if __name__ == "__main__":
    main()
