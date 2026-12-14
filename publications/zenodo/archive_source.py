"""按封闭的输入清单整理发布用数学材料。工作区的论文和证明不作改写。"""
from __future__ import annotations

import ast
from collections import Counter
import csv
import hashlib
import io
import json
import os
from pathlib import Path, PurePosixPath
import re
import subprocess
import sys
import zipfile

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[1]
sys.path.insert(0, str(ROOT / "docs"))
import catalog

OLD = "63bdad7238ebb965f0085188884283f0e502c2a63576872641e287b0d5190c6a"
BASE = "851f2ad0479ff6b459ecf527258de311fff8bc284a2cb8da59355e3e38961f33"
PARENT = "10.5281/zenodo.25147506"
SERIES = "10.5281/zenodo.25147505"
ORIGINAL = "d99593ace6c9276398442c261a0cc1f13aeb5700979338b121f64e4b8c5b2b6d"
VERSION = "2026-12-14." + BASE[:7]
SLUG = "gac-" + BASE[:7]
TITLE = "Geometric Algorithms and Complexity: Strong Epsilon-Nets, Navigable Graphs, and Formal Proofs"
REL = "paper/geometric-transversals/"
STEM = "geometric-transversals"
PDF = REL + STEM + ".pdf"
TEX = REL + STEM + ".tex"
FRONT, CLOSING, FORMAL, SOURCE = [REL + p for p in
                                  ("front.tex", "closing.tex", "chapters/formal.tex", "chapters/index.tex")]
EDITED = {FRONT, CLOSING, FORMAL, SOURCE}
COUNTS = {"lean": 709, "manuscript": 43, "note": 104,
          "replay": 31, "companion": 13, "coordinates": 1}
QUERIES = {"lean/checks/Certificates.lean": 19, "lean/analysis/checks/Axioms.lean": 222,
           "lean/analysis/checks/Transversals.lean": 2171,
           REL + "checks/ResearchChecks.lean": 123, "lean/critical/HuaKongLean.lean": 2}
require, read, table = catalog.require, catalog.read, catalog.table


def sha(data):
    return hashlib.sha256(data).hexdigest()


def put(path, data):
    path.parent.mkdir(parents=True, exist_ok=True)
    if isinstance(data, str):
        data = data.replace("\r\n", "\n").encode("utf-8")
    path.write_bytes(data)


def write_json(path, item):
    put(path, json.dumps(item, ensure_ascii=False, indent=2) + "\n")


def relative(name):
    p = PurePosixPath(name)
    require(not p.is_absolute() and name == p.as_posix() and ".." not in p.parts
            and not re.search(r"[:\\\x00-\x1f]", name), f"路径必须在归档内 {name}")
    return name


def validate_previous(file):
    require(sha(file.read_bytes()) == ORIGINAL, "传入文件与已公开首版的字节不符")
    with zipfile.ZipFile(file) as z:
        index = {s.split("/", 1)[1]: s for s in z.namelist() if "/" in s}
        known = {q for q in index if re.fullmatch(r"notes/\d+[a-z]*_.+\.md", q)}
        for path in ("history.tsv", "crosslinks.tsv"):
            for r in table(HERE / path):
                key = r["original_path"]
                require(sha(z.read(index[key])) == r["sha256"], f"初始归档索引散列不符 {key}")
                if path == "history.tsv":
                    known.remove(key)
        require(not known, "首版存在未列出的编号笔记")


def project_data(raw: bytes) -> bytes:
    """仅保留文献中引用的整点表，复算器继续按原文件名读取。"""
    text = raw.decode("utf-8-sig")
    node, = [n for n in ast.parse(text).body if isinstance(n, ast.AnnAssign)
             and getattr(n.target, "id", None) == "X28_RAW_INT"]
    pts = ast.literal_eval(node.value)
    if len(pts) != 28 or any(len(p) != 2 or not all(type(i) is int for i in p) for p in pts):
        raise ValueError("平面点表与文献证书不匹配。")
    return ('"""据 Edelsbrunner、Garber、Saghafian、Welzl 的 28 点表，见总稿第 17 章及 arXiv:2611.19600。"""\n'
            'from typing import List, Tuple\n\n' + ast.get_source_segment(text, node) + "\n").encode("utf-8")


def exact(s, old, new):
    require(s.count(old) == 1, f"归档改写的原文已改变 {old[:42]}")
    return s.replace(old, new)


def paper_variant(name, raw, chapter_notes):
    s = raw.decode("utf-8-sig").replace("\r\n", "\n")
    home = "https://github.com/Astrmira/geometric-algorithms-and-complexity"
    if name == FRONT:
        s = exact(s, r"RESEARCH\hfill 13 DECEMBER 2026", r"RESEARCH\hfill 14 DECEMBER 2026")
        s = exact(s, "{Zenodo research archive}", "{Source archive of 13 December 2026}")
        s = exact(s, r"\href{" + home + r"/tree/main/paper/geometric-transversals}{Manuscript and proof sources}",
                  r"\hyperref[ch:lean]{Proof correspondence}")
    elif name == CLOSING:
        start = s.index("For the full interval")
        end = s.index(r"\section*{Counting the omitted points}", start)
        require("Note 129" in s[start:end] and "Note 130" in s[start:end], "形状讨论的边界有变化")
        s = s[:start] + (
            "Chapter~\\ref{ch:bucket} fixes the interval of ratios before varying the threshold. "
            "The constants in that chapter must therefore be read with the interval fixed. "
            "For the underlying envelopes, which order-three Davenport--Schinzel sequences "
            "occur on full cubic polynomials? The extremal construction determines the order "
            "of growth without classifying the realizable words.\n\n") + s[end:]
    elif name == FORMAL:
        s = exact(s, r"\href{" + home + r"/blob/main/lean/analysis/checks/Transversals.md}{chapter concordance}",
                  r"chapter concordance in \file{checks/Transversals.md}")
    elif name == SOURCE:
        for ch, notes in re.findall(r"\\noindent\\textbf\{\\ref\{ch:([^}]+)\}.*?\\nobreak\s*\{\\small Notes ([^\n]+)", s):
            chapter_notes[ch] = re.findall(r"\.md\}\{([a-z0-9]+)\}", notes)
        chapter_notes["index"] = [k for line in s.splitlines() if line.startswith(r"\item ")
                                  for k in re.findall(r"\.md\}\{([a-z0-9]+)\}", line)]
        flat = [n for row in chapter_notes.values() for n in row]
        require((len(chapter_notes), len(flat), len(set(flat))) == (21, 160, 147),
                "附录 D 中的笔记索引未能还原")
        start, end = s.index("Numbered links"), s.index("A group may include")
        s = s[:start] + (
            "Note numbers identify technical sources in the "
            "\\href{https://doi.org/" + PARENT + "}{research archive of 13 December 2026}~\\cite{Archive}. "
            "The source index in the present package maps each number to its original file "
            "and identifies the readings included here. ") + s[end:]
        prefix = r"\href{" + home + "/blob/" + OLD + "/notes/"
        origin = {r["id"]: r["original_path"] for r in table(HERE / "history.tsv")}

        def note(m):
            key = m.group(2)
            require("notes/" + m.group(1) == origin[key], f"笔记路径与标记不符 {key}")
            return key

        s, count = re.subn(re.escape(prefix) + r"([^}]+\.md)\}\{([a-z0-9]+)\}", note, s)
        require(count == 160, "附录 D 中的笔记链接数有变")
    require(home not in s, f"仍有工作区链接 {name}")
    return s.encode("utf-8")


def source_list():
    with (HERE / "sources.tsv").open(encoding="utf-8-sig", newline="") as f:
        rows = list(csv.DictReader(f, delimiter="\t"))
    require(Counter(r["role"] for r in rows) == COUNTS, "取材分项或总数发生变化")
    require(len({relative(r["path"]).casefold() for r in rows}) == len(rows), "存在重复输入")
    for r in rows:
        name, role = r["path"], r["role"]
        approve = {"lean": name.startswith("lean/"), "manuscript": name.startswith(REL),
                   "note": bool(re.fullmatch(r"notes/\d+[a-z]*_.+\.md", name)),
                   "replay": name in catalog.programs().values(),
                   "companion": name.startswith("experiments/"), "coordinates": name.endswith("exp09b_3d_egsw28_shatter.py")}
        require(approve[role], f"文件不属于原定类型 {name}")
        rev = BASE if role in ("lean", "manuscript") or name.startswith("notes/53_") else OLD
        require(r["snapshot"] == rev[:7], f"输入快照错误 {name}")
    return rows


def materialize(dst):
    rows = source_list()
    notes, chapters, record = {}, {}, []
    expected_hash = {row.split("\t")[0]: row.split("\t")[1] for row in read(ROOT / REL / "checks/replay.tsv").splitlines()[1:]}
    origin = {r["id"]: r for r in table(HERE / "history.tsv")}
    require(len(origin) == 442, "首版索引应包含 442 条")
    for revision in (OLD, BASE):
        payload = subprocess.check_output(["git", "archive", "--format=zip", revision], cwd=ROOT)
        with zipfile.ZipFile(io.BytesIO(payload)) as z:
            for r in rows:
                if r["snapshot"] != revision[:7]:
                    continue
                role, name = r["role"], r["path"]
                raw = z.read(name)
                require(sha(raw) == r["sha256"], f"已锁定输入的散列有变 {name}")
                action, output, data = "verbatim", name, raw
                if name in EDITED:
                    data = paper_variant(name, raw, chapters)
                    action = "archive edition"
                elif role == "coordinates":
                    data = project_data(raw)
                    action = "coordinate table only"
                elif role == "replay" and sha(raw) != expected_hash[name]:
                    data = raw.replace(b"\r\n", b"\n")
                    action = "LF normalization"
                if role == "note":
                    key = PurePosixPath(name).name.split("_", 1)[0]
                    require(key in origin and origin[key]["original_path"] == name, f"选读来源不能定位 {key}")
                    require(int(re.match(r"\d+", key)[0]) <= 128, f"超出选读范围 {key}")
                    notes[key] = raw.decode("utf-8-sig").replace("\r\n", "\n")
                    output = f"read/notes/{key}.html"
                    action = "reading edition"
                else:
                    put(dst / name, data)
                record.append({**r, "output": output, "operation": action})
    require(set(notes) <= {n for lst in chapters.values() for n in lst}, "选读材料与正文未建立关系")
    require({r["path"] for r in record if r["operation"] == "archive edition"} == EDITED,
            "归档版的论文改动范围异常")
    license_file = (ROOT / "lean/critical/LICENSE").read_bytes().replace(b"\r\n", b"\n")
    require(sha(license_file) == "b40930bbcf80744c86c46a12bc9da056641d722716c378f5659b9e555ef833e1",
            "独立工程的许可文件有变化")
    put(dst / "lean/critical/LICENSE", license_file)
    put(dst / "reproduce.py", read(HERE / "reproduce.py"))
    for path, expected in QUERIES.items():
        require(len(re.findall(r"(?m)^\s*#print axioms ", read(dst / path))) == expected, f"查询数有变 {path}")
    for line in read(dst / REL / "checks/replay.tsv").splitlines()[1:]:
        name, digest, status = line.split("\t")
        require(sha((dst / relative(name)).read_bytes()) == digest and status == "0", f"原始程序清单有变 {name}")
    return notes, chapters, sorted(record, key=lambda x: x["path"])
