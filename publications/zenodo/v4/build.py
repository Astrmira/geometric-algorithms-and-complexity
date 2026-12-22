"""构建专著第四版的两份 PDF 与自足复核资料。只读取本地工作区和历史快照。"""
from __future__ import annotations

import argparse
from hashlib import md5, sha256
from html import escape
from io import BytesIO
import json
from pathlib import Path
import posixpath
import re
import subprocess
import sys
import tarfile
from urllib.parse import unquote, quote

import fitz

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[2]
sys.path[:0] = [str(HERE.parent), str(ROOT / "docs")]
import catalog
from archive_source import OLD, SERIES, project_data
from v3.build import (AUTHORS, BOOK, LONG, PDF, REPO, git_files, link, page,
                      put, read, require, rows, safe)

DATE = "2026-12-22"
DOI = "10.5281/zenodo.25499008"
STEM = "Geometric-Transversals-v4"
UPLOAD = {PDF: STEM + ".pdf", LONG: STEM + "-Full.pdf"}
MATERIALS = STEM + "-Materials.tar.xz"
NOTE = "notes/137_planar_undirected_half_charges.md"
META = "read/sources.tsv"
HISTORICAL = "e6bcb90b8f56f1c820560c270b7c98d4dd3c101c83fb0ac0feb6de83a9dfedb6"
PAPER_DOCS = ("evidence.tsv", "pages.tsv", "programs.tsv", "absorption.tsv",
              "results.md", "results.en.md", "proof-sources.md", "verification.md",
              "catalog.py", "pages.py", "model.md")


# 这两份读者说明在正式 DOI 回填后已修订，复建须读取上传当时的原件。
FROZEN_GUIDES = {
    BOOK + "README.md": HERE / "frozen" / "README.md.in",
    "docs/verification.md": HERE / "frozen" / "verification.md.in",
}


def digest(data):
    return sha256(data).hexdigest()


def tracked(*roots):
    """只采集受版本控制的项目文件，排除本机编译目录。"""
    data = subprocess.check_output(["git", "ls-files", "-z", "--", *roots], cwd=ROOT)
    return {s for s in data.decode("utf-8").split("\0") if s}


def historical_inputs():
    """按原复算主表恢复 31 项历史脚本和用到的原始数据。"""
    sheet = {a: b for a, b, c in (line.split("\t") for line in
             read(ROOT / BOOK / "checks/replay.tsv").splitlines()[1:]) if c == "0"}
    source = [row for row in rows(HERE.parent / "sources.tsv")
              if row["role"] in {"replay", "companion", "coordinates"}]
    require(len(sheet) == 31 and len(source) == 45, "历史复算表有误")
    with git_files(OLD, [a["path"] for a in source], "true") as old:
        for a in source:
            name = safe(a["path"])
            raw = old.read(name)
            if digest(raw) != a["sha256"]:
                raw = raw.replace(b"\r\n", b"\n").replace(b"\n", b"\r\n")
            require(digest(raw) == a["sha256"], f"历史输入摘要错误 {name}")
            data = project_data(raw) if a["role"] == "coordinates" else raw
            if name in sheet and digest(data) != sheet[name]:
                data = data.replace(b"\r\n", b"\n")
            if name in sheet:
                require(digest(data) == sheet[name], f"历史程序内容不符 {name}")
            yield name, (OLD, name, digest(raw), data)


def note_dependencies():
    """从所引证明笔记递归收录技术依赖，早期档案仍按原链接访问。"""
    notes = catalog.note_paths()
    starts = {i for r in catalog.table(ROOT / "docs/evidence.tsv")
              for i in catalog.csv_ids(r["notes"]) if i.isdigit() and int(i) >= 137}
    starts.update("139 140 141 142 143 144 145 146 147 148 149 150 260 463 588 589".split())
    if any(k not in notes for k in starts):
        raise ValueError("正文直接引用的笔记缺失")
    stack = sorted(starts)
    seen = set()
    while stack:
        key = stack.pop()
        if key in seen:
            continue
        seen.add(key)
        for k in re.findall(r"(?<!\w)([0-9]+)_[a-z][a-z_0-9-]*\.md", read(notes[key])):
            if k in notes and int(k) >= 137 and k not in seen:
                stack.append(k)
    return {notes[k].relative_to(ROOT).as_posix() for k in seen}


def normalize(text, path, names, dirs):
    """保留包内相对链接，包外旧链接固定到先前公开的提交。"""
    def change(m):
        raw = m[1]
        if raw.startswith(("#", "https:", "http:", "mailto:")):
            return m[0]
        part, _, anchor = raw.partition("#")
        relative = posixpath.normpath(posixpath.join(posixpath.dirname(path), unquote(part)))
        if relative in names or relative in dirs:
            return m[0]
        if relative in ("", "."):
            return "](index.html)" if "/" not in path else m[0]
        safe(relative)
        suffix = ("#" + anchor) if anchor else ""
        kind = "tree" if part.endswith("/") else "blob"
        return "](" + REPO + "/" + kind + "/" + HISTORICAL + "/" + quote(relative) + suffix + ")"

    return re.sub(r"\]\(([^)\s]+)\)", change, text)


def collect(dst):
    files = dict(historical_inputs())
    mapping = {"reproduce.py": "publications/zenodo/reproduce.py",
               "read/history.tsv": "publications/zenodo/history.tsv"}
    want = tracked("lean", BOOK)
    want.update("docs/" + f for f in PAPER_DOCS)
    want.update(FROZEN_GUIDES)
    want.update(catalog.programs(current=True).values())
    want.update(note_dependencies())
    want.update({"experiments/README.md", "experiments/cubic_seven_windows.json",
                 "experiments/verify_navigation_transfer.py", "experiments/verify_anchor_moments.py",
                 "experiments/verify_halfspace_gap.py", "experiments/certificates/odd_closure_no_8.json",
                 "src/__init__.py", "src/path_d_beyond_sos.py", "src/sos_lower_bound.py",
                 "src/exact_nav.py", "src/hyperbolic_embed.py"})
    # 排版增量按两个真实编译入口的包含关系取材，避免带入个人草稿。
    stack = [BOOK + "geometric-transversals.tex", BOOK + "geometric-transversals-expanded.tex"]
    seen = set()
    while stack:
        name = safe(stack.pop())
        if name in seen:
            continue
        seen.add(name)
        want.add(name)
        for field in re.findall(r"\\input\{([A-Za-z0-9_/.-]+)\}", read(ROOT / name)):
            part = field.removesuffix(".tex") + ".tex"
            stack.append(BOOK + part)
    require(BOOK + "chapters/13-last-cap.tex" in seen, "详细证明未被收录")
    for name in sorted(want | mapping.keys()):
        if name in files:
            continue
        path = safe(mapping.get(name, name))
        q = FROZEN_GUIDES.get(path, ROOT / path)
        require(q.is_file() and not q.is_symlink() and q.resolve().is_relative_to(ROOT), f"源路径有误 {path}")
        raw = q.read_bytes()
        original_path = Path(path)
        if original_path.suffix in {".md", ".lean", ".tex", ".tsv", ".json", ".txt", ".py", ".cpp",
                                    ".rs", ".ps1", ".toml"} or original_path.name in {"LICENSE", "lean-toolchain"}:
            raw = raw.replace(b"\r\n", b"\n")
        files[safe(name)] = ("v4", path, digest(raw), raw)
    names = set(files)
    dirs = {p.as_posix() for n in names for p in Path(n).parents}
    listing = ["file\tsnapshot\tinput\toriginal_sha256\tfile_sha256"]
    require(len(names) == len(set(n.casefold() for n in names)), "存在不区分大小写的重名文件")
    for name in sorted(files):
        rev, path, original, data = files[name]
        if name.endswith(".md"):
            data = normalize(data.decode("utf-8-sig"), name, names, dirs).encode()
        if name.endswith((".md", ".tsv", ".json", ".tex", ".py", ".lean", ".txt", ".rs")):
            require(not re.search(rb"(?i)(?:file:///[a-z]:|[a-z]:[\\/]+Users[\\/]+Administrator|chatgpt\.com/g/|chatgpt\.com/share/|\.codex/attachments/)", data),
                    f"文件含私人工作区引用 {name}")
        put(dst / name, data)
        listing.append("\t".join((name, rev, path, original, digest(data))))
    for f in ("lean/critical/LICENSE", BOOK + "checks/planar-assembly.tex", NOTE, *UPLOAD):
        require((dst / f).is_file(), f"必需文件缺失 {f}")
    put(dst / META, "\n".join(listing) + "\n")
    print(f"已收录 {len(names)} 份输入，其中有 {sum(n.startswith('notes/') for n in names)} 篇证明笔记。")


def reader(dst, title, abstract):
    statements = catalog.table(dst / "docs/evidence.tsv")
    pages = catalog.table(dst / "docs/pages.tsv")
    codes = catalog.programs(dst, current=True)
    programs = catalog.table(dst / "docs/programs.tsv")
    require(len(statements) == len(pages) == 172 and len(programs) == len(codes) == 78,
            "结果表或程序表缺项")
    require([r["id"] for r in programs] == list(codes), "复算编号不一致")
    main = catalog.proof_labels(dst)
    full = catalog.proof_labels(dst, detailed=True)
    details = []
    pdfs = {}
    toc = {}
    lengths = {}
    for col, name, edition_name in [("main", PDF, "主版"), ("expanded", LONG, "详版")]:
        with fitz.open(dst / name) as doc:
            lengths[col] = len(doc)
            require(len(doc) > 300 and all("??" not in p.get_text() for p in doc), f"{edition_name}正文有误 {name}")
            pdfs[col] = doc.resolve_names()
            toc[col] = [(title, n) for level, title, n in doc.get_toc() if level == 2 and
                        re.match(r"^(?:[1-9]|1[0-9]|[A-D]) ", title)]
            require(len(toc[col]) == 23, f"章节数不符 {name}")
    for r, row in zip(statements, pages):
        key = r["id"]
        require((key, r["anchor"]) == (row["id"], row["label"]), f"标签有误 {key}")
        for k, doc in pdfs.items():
            dest = doc[row[k + "_destination"]]
            require(dest["page"] + 1 == int(row[k + "_pdf"]) and int(row[k + "_print"]) > 0,
                    f"PDF 证据位置与版本不符 {key}")
        (tex, line), proofs = catalog.locate(dst, r, main)
        require(full[r["anchor"]] == main[r["anchor"]], f"两份正文的标签位置不同 {key}")
        details.append(dict(r, pages=row, source=tex, line=line, proofs=proofs))
    put(dst / "read/evidence.json", json.dumps(details, ensure_ascii=False, indent=2) + "\n")
    put(dst / "read/pages.tsv", (dst / "docs/pages.tsv").read_bytes())
    nav = " · ".join([link(PDF, f"Main PDF · {lengths['main']} pp."), link(LONG, f"Expanded PDF · {lengths['expanded']} pp."),
                      link("evidence.html", "Evidence"), link("evidence-zh.html", "中文证据表"),
                      link("programs.html", "Verification · 复核"), link("CITATION.cff", "Citation")])
    body = f'<h1>{escape(title)}</h1><p>{AUTHORS} · v4 · {DATE}</p><p>{nav}</p>'
    body += '<p>Read the main edition for the results and the expanded edition for the full derivations. The two editions share the same theorem statements. Numbering can differ between editions. Use the linked evidence IDs for cross-references.</p>'
    body += '<p>两版共用定理正文。主版给出主要论证，完整版展开长推导。部分编号不同，以下索引从同一标签定位两版原文。</p>'
    body += '<p>' + ' · '.join(link("evidence.html#" + k, t) for k, t in [
        ("R10B", "Problem 8 · Ball frequencies"), ("R03N", "Problem 9 · Relative approximation"),
        ("R06P", "Problem 2 · Partial bounds"), ("R17Z", "Problem 7 · Partial bounds"),
        ("R13F", "Finite cofacial corrections"), ("R15H", "First-visit charges"),
        ("R19K", "Plane navigation"), ("R19Z", "Forced denominators"),
        ("R15D", "Parametric reachability"), ("R19L", "Overlapping triangle cuts")]) + '</p>'
    body += '<p>' + link("evidence.html#R19C", "Theorem 19.5 · Strong NP-completeness of undirected navigation") + ' · ' + link(NOTE, "笔记 137") + '</p>'
    body += "<h2>Contents · 目录</h2><ol>"
    for (ch, p), (other, q) in zip(toc["main"], toc["expanded"]):
        require(ch == other, "目录不一致")
        body += "<li>" + escape(ch) + " · " + link(PDF + f"#page={p}", "Main") + " · " + link(
            LONG + f"#page={q}", "Expanded") + "</li>"
    body += "</ol><h2>Abstract</h2>" + "".join(f"<p>{escape(p)}</p>" for p in abstract.split("\n\n"))
    body += f"<p>{nav}</p><p>" + link("read/sources.tsv", "Source digests") + " · " + link(
        "read/history.tsv", "Historical note identifiers") + " · " + link("LICENSE.md", "Licenses") + "</p>"
    put(dst / "index.html", page(title, body))
    notes = {q.name.split("_", 1)[0]: q.relative_to(dst).as_posix() for q in (dst / "notes").glob("*.md")}
    for i, lang in enumerate(("zh", "en")):
        heading = ["逐项结果与证明范围", "Statements and evidence"][i]
        body = "<h1>" + heading + "</h1><p>" + link("index.html", "Home · 首页") + " · " + nav + "</p>"
        body += ["<p>编号标识断言、单向界或算例。形式化范围另列。页码采用 PDF 文件从 1 开始的物理页号。</p>",
                 "<p>Each ID identifies a claim, one direction of a bound or a sample. Lean coverage is given separately. Page numbers count from the first page of each PDF.</p>"][i]
        for r in details:
            entry, key = r["pages"], r["id"]
            body += f'<article id="{key}"><b>{key} · {catalog.KINDS[r["kind"]][i]}</b><p>' + escape(
                r["claim_"+lang]) + "</p><p>" + escape(r["scope_"+lang]) + "</p>"
            links = [link(source + "#page=" + entry[k+"_pdf"], f'{edition} {entry[k+"_n"]} · p. {entry[k+"_pdf"]}')
                     for source, edition, k in ((PDF, "Main", "main"), (LONG, "Expanded", "expanded"))]
            links.append(link(r["source"], f'TeX L{r["line"]} · {r["anchor"]}'))
            links += [link(notes[n], "Note " + n) for n in catalog.csv_ids(r["notes"]) if n in notes]
            links += [link("programs.html#" + k, k) for k in catalog.csv_ids(r["cases"])]
            body += " · ".join(links) + "<p><small>Lean · " + " · ".join([catalog.COVERAGE[r["lean"]][i]] +
                [link(f, name + f" (L{n})") for f, n, name in r["proofs"]]) + "</small></p></article>"
        put(dst / ("evidence.html" if i else "evidence-zh.html"), page(heading, body, lang))
    body = "<h1>Verification · 复核</h1>" + link("index.html", "Home · 首页") + " · " + nav
    body += "<p>" + link("README.md", "Quick start") + " · " + link("docs/verification.md", "复核步骤") + " · " + link("docs/proof-sources.md", "Proof sources · 证据范围") + "</p>"
    for p in programs:
        k = p["id"]
        body += f'<article id="{k}"><b>{k} · ' + link(codes[k], Path(codes[k]).name) + '</b><p>' + escape(
            p["en"]) + '</p><p lang="zh">' + escape(p["zh"]) + '</p></article>'
    put(dst / "programs.html", page("Verification", body))
    return lengths, len(statements), len(programs)


def instructions(dst, title, stats):
    lengths, total, count = stats
    put(dst / "README.md", f"""# {title}

Xu Cao · Wenxuan Xiao · Wenrui Zhao
Version v4 · 22 December 2026 · [Series DOI](https://doi.org/{SERIES})

Open [index.html](index.html) after extraction. The [main edition]({PDF}) has {lengths['main']} pages.
The [expanded edition]({LONG}) has {lengths['expanded']} pages and develops the longer arguments within
the same 19 chapters and four appendices. Both files match the separate PDF downloads byte for byte.

The [English evidence guide](evidence.html) and [中文证据表](evidence-zh.html) map {total} claims to the PDFs,
the TeX source, the listed computations and selected Lean declarations. Page numbers in the guide count
from the first page of each file. State the edition and the theorem number when citing the book.

## Reading the results

The opening summary answers Problems 3–6, 8 and 9 of Chapter 47 of the Handbook of Discrete and Computational Geometry.
For Problem 9, Section 47.1 of the handbook counts shallow traces with an extra factor. The negative result
uses that definition. The positive theorem assumes a direct bound on the number of traces.
Problems 2 and 7 remain open. Chapters 6 and 17 give partial results, with the assumptions for the restricted cases.
The extensions in Chapters 15 and 19 distinguish paid scores, edge budgets and the cost of forbidding crossings.

## Verification

Use a short extraction path. From this directory, run the following commands with Python 3.11 or later.

~~~text
python -X utf8 -B reproduce.py --hashes
python -X utf8 -B docs/pages.py
python -X utf8 -B paper/geometric-transversals/checks/verify_inventory.py
~~~

The first command checks the file manifest and the 31 historical program digests.
The second reads the actual PDF destinations and requires PyMuPDF. The third checks the five earlier
collections of supporting files. The [program index](programs.html) maps {count} entries to their sources.
Only E01–E31 and N43 belong to the original replay driver. Invoke other programs separately as described in
[proof sources](docs/proof-sources.md) and [Appendix B]({BOOK}chapters/checks.tex).
The Rust enumeration uses an optimized standard-library build. The paired cubics check uses SymPy.
Keep assertions enabled. The [Lean guide](lean/README.md) and Appendix C give the scope and toolchains.
Programs, Lean dependencies and fonts may require a local installation. Compiled caches are omitted.

To compile the book, change to [the source directory]({BOOK}). Run Tectonic on geometric-transversals.tex
or geometric-transversals-expanded.tex in a separate copy, preserving the archived PDFs for verification.
See [the recorded inputs]({META}) for source paths and digests. Text inputs from this edition use LF.
Linked earlier proof notes are included when needed by the current arguments. Older historical links can
refer to the public repository. The full repository's editorial catalog and article planning material are
outside this package. For the operative hypotheses use the book, including when an earlier note records
an intermediate bound. Consult [CITATION.cff](CITATION.cff) and [LICENSE.md](LICENSE.md) for attribution.

## 中文说明

在短路径下解压后，直接打开 [index.html](index.html)。主版与详版同为 19 章、四个附录，长推导在原定理处展开。
[中文索引](evidence-zh.html)列出 {total} 项断言及适用范围。第 8 问的紧阶和第 9 问的两种计数口径见第 10、3 章。
第 2、7 问的一般紧阶尚未确定。引用时请注明本次 Zenodo 的版本 DOI、主版或详版、定理号及对应页码。

上面的三条命令分别核对文件清单、两版正文定位和早期证据包。[程序索引](programs.html)标明各计算的核验对象。
[复算说明](docs/proof-sources.md)列出独立命令及依赖。书面推导、有限计算与形式证明的覆盖范围分别给出。
本包提供复核所需的源文件。全仓维护命令和旧提交比较需要完整 Git 检出。编译或运行产生输出文件的程序时请使用单独副本。
""")
    put(dst / "CITATION.cff", f"""cff-version: 1.2.0
message: "Please cite the Zenodo version used and specify the edition and theorem number."
title: "{title}"
type: dataset
version: "v4"
date-released: "{DATE}"
authors:
  - family-names: Cao
    given-names: Xu
    affiliation: "Astrmira Tech."
  - family-names: Xiao
    given-names: Wenxuan
    affiliation: "Astrmira Tech."
  - family-names: Zhao
    given-names: Wenrui
    affiliation: "Shandong University"
repository-code: "{REPO}"
url: "https://doi.org/{SERIES}"
license: CC-BY-4.0
""")
    put(dst / "LICENSE.md", """# Rights and attribution

The authors' original contributions to this research archive are licensed under [Creative Commons Attribution 4.0 International](https://creativecommons.org/licenses/by/4.0/). Please credit Xu Cao, Wenxuan Xiao and Wenrui Zhao, link the licence and identify changes.

Third-party materials retain their own terms and attributions. In particular, the [HuaKongLean licence](lean/critical/LICENSE) applies to that project. External references and tools are not relicensed by this archive.
""")



def metadata(stage, title, abstract, keywords, stats):
    lengths, total, count = stats
    highlights = (
        f"This fourth version contains a {lengths['main']}-page main edition and a "
        f"{lengths['expanded']}-page expanded edition. Both contain the same 19 chapters and four appendices. "
        "The longer proofs appear at the corresponding results in the expanded edition.\n\n"
        "The opening summary gives our answers to Problems 3, 4, 5, 6, 8 and 9 of Chapter 47 of the Handbook "
        "of Discrete and Computational Geometry. Problem 8 has a sharp rate for ball frequencies. For Problem 9, "
        "halfspaces already refute the proposed relative approximation bound under the handbook definition. "
        "An affine-plane construction gives a counterexample under additional restrictions. "
        "The positive theorem uses direct shallow-trace counting.\n\n"
        "Problems 2 and 7 remain open in general. Chapter 6 gives lower and upper bounds for weak epsilon-nets "
        "for planar convex sets and stronger results under a local density bound and for perturbed grids. Chapter 17 gives a "
        "zero-conflict subdivision for triangles in three dimensions, general sampling bounds and sufficient "
        "conditions for the target cutting size. Further results concern cubic envelopes, the transition "
        "between two ellipse ratios, cofacial pairs with a bound on face size, strictly navigable plane graphs, "
        "forced denominators in noncrossing relaxations, squared-distance prices, determinant descent and optimal faces of fractional covers.\n\n"
        f"The materials archive includes both PDFs, TeX sources, Lean 4 projects, proof notes, finite certificates, "
        f"{count} verification entries and a bilingual guide to {total} statements. Extract the tar.xz archive "
        "and open index.html. The guide identifies the scope of each proof, computation and formal statement."
    )
    plain = abstract + "\n\n" + highlights + "\n"
    require(not re.search(r"[\\$]|[{}]", plain), "元数据含公式标记")
    put(stage / "Description.txt", plain)
    put(stage / "Version-summary.txt", highlights + "\n")
    # 记录页沿用三个学科词，专著题名页保留原有的关键词表。
    subjects = (
        "computational geometry, strong epsilon-nets, three-dimensional balls, axis-parallel ellipses, "
        "geometric transversals, polytope facets, navigable graphs, integrality gaps, sum of squares, "
        "weak epsilon-nets, Lean 4, strong NP-completeness, quadratic residuals, numerical rank, "
        "Davenport–Schinzel sequences, Delaunay tetrahedra, sign rank, discrete geometry, power margin, "
        "convex polytopes, shallow-cell complexity, ball discrepancy, absolute and relative approximations, "
        "triangle cuttings, inverse theorems, convex sets"
    )
    require(set(subjects.casefold().split(", ")) == set(keywords.casefold().split(", ")) |
            {"computational geometry", "three-dimensional balls", "polytope facets"}, "关键词与第四版不符")
    put(stage / "citation.bib", r"""@misc{cao_xiao_zhao_2026_25499008,
  author = {Cao, Xu and Xiao, Wenxuan and Zhao, Wenrui},
  title = {Geometric Transversals across Scales: Strong {$\varepsilon$}-Nets, Polytope Facets, and Navigable Graphs},
  year = {2026},
  publisher = {Zenodo},
  version = {v4},
  doi = {%s},
  url = {https://doi.org/%s}
}
""" % (DOI, DOI))
    put(stage / "Zenodo-fields.txt", f"""题名
{title}

类型
Publication / Preprint

版本
v4

日期
{DATE}

作者与单位
Cao, Xu — Astrmira Tech.
Xiao, Wenxuan — Astrmira Tech.
Zhao, Wenrui — Shandong University

文献语言与导读
English (eng), Chinese (zho)

许可
Creative Commons Attribution 4.0 International (CC BY 4.0)

关键词
{subjects}

本版 DOI
https://doi.org/{DOI}

系列 DOI
https://doi.org/{SERIES}

代码仓库
{REPO}

默认预览
{UPLOAD[PDF]}

说明见 Description.txt，使用无 TeX 的纯文本。
""")


def sums(data):
    return "".join(f"{digest(raw)}  {name}\n" for name, raw in sorted(data.items()))


def validate_links(files):
    """检查离线读取需要的文件与证据编号，不依赖浏览器。"""
    guides = {k: v.decode() for k, v in files.items() if k.endswith(".html")}
    anchors = {k: set(re.findall(r' id="([^"]+)"', v)) for k, v in guides.items()}
    for source, text in guides.items():
        for url in re.findall(r'href="([^"]+)"', text):
            if url.startswith(("https://", "http://")):
                continue
            name, _, anchor = unquote(url).partition("#")
            require(name in files, f"离线索引缺少目标 {source} {name}")
            if name in anchors and anchor:
                require(anchor in anchors[name], f"离线索引缺少编号 {url}")


def package(dst, stage):
    files = {p.relative_to(dst).as_posix(): p.read_bytes()
             for p in dst.rglob("*") if p.is_file()}
    validate_links(files)
    files["SHA256SUMS"] = sums(files).encode()
    upload = stage / "upload"
    upload.mkdir()
    for p, f in UPLOAD.items():
        put(upload / f, files[p])
    tarpath = upload / MATERIALS
    with tarfile.open(tarpath, mode="x:xz", format=tarfile.PAX_FORMAT, preset=6) as tar:
        for name, raw in sorted(files.items()):
            info = tarfile.TarInfo(safe(name))
            info.size = len(raw)
            info.mode = 0o644
            info.mtime = 0
            tar.addfile(info, BytesIO(raw))
    with tarfile.open(tarpath, "r:xz") as tar:
        members = tar.getmembers()
        require([m.name for m in members] == sorted(files), "归档成员列表不一致")
        for member in members:
            require(member.isfile() and tar.extractfile(member).read() == files[member.name],
                    f"重读资料失败 {member.name}")
    data = {p.name: p.read_bytes() for p in upload.iterdir()}
    require(len(data) == 3, "上传目录必须只有两份 PDF 和一份资料包")
    put(stage / "SHA256SUMS", sums(data))
    put(stage / "MD5SUMS", "".join(f"{md5(x).hexdigest()}  {n}\n" for n, x in sorted(data.items())))
    for name, raw in sorted(data.items()):
        print(f"{name} 共有 {len(raw)} 字节，SHA-256 为 {digest(raw)}。")
    print(f"资料包内共 {len(files)} 个文件，已全部回读。")


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--out", type=Path, required=True, help="总仓外的新目录")
    parser.add_argument("--refresh", action="store_true", help="本版取材有变时重建取材表与页码表")
    args = parser.parse_args()
    stage = args.out.resolve()
    require(not stage.exists() and not stage.is_relative_to(ROOT), "输出目录须在总仓外且尚不存在")
    stage.mkdir(parents=True)
    dst = stage / "offline"
    collect(dst)
    parts = read(dst / BOOK / "abstract.txt").split("\n\n")
    title = parts[0].split("\n", 1)[1]
    abstract = "\n\n".join(parts[3:]).split("\n\nKeywords\n", 1)[0].removeprefix("Abstract\n")
    keywords = next(p for p in parts if p.startswith("Keywords\n")).split("\n", 1)[1]
    require(abstract.startswith("A geometric query") and len(abstract) > 1500, "摘要范围错误")
    stats = reader(dst, title, abstract)
    instructions(dst, title, stats)
    metadata(stage, title, abstract, keywords, stats)
    for current, pinned in [(dst / META, HERE / "inputs.tsv"), (dst / "docs/pages.tsv", HERE / "pages.tsv")]:
        if not args.refresh:
            require(read(current) == read(pinned), f"取材有变，需复核后另行生成 {pinned.name}")
    package(dst, stage)
    put(dst / "SHA256SUMS", sums({p.relative_to(dst).as_posix(): p.read_bytes()
                                 for p in dst.rglob("*") if p.is_file()}))
    if args.refresh:
        put(HERE / "inputs.tsv", (dst / META).read_bytes())
        put(HERE / "pages.tsv", (dst / "docs/pages.tsv").read_bytes())


if __name__ == "__main__":
    main()
