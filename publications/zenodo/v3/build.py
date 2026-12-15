"""从固定提交构建 Zenodo v3。只生成本地文件，不访问远程记录。"""
from __future__ import annotations

import argparse
import csv
from hashlib import sha256
from html import escape
from io import BytesIO
import json
from pathlib import Path, PurePosixPath
import posixpath
import re
import subprocess
import sys
import tempfile
from urllib.parse import quote, unquote
from zipfile import ZIP_DEFLATED, ZipFile, ZipInfo

import fitz

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[2]
sys.path[:0] = [str(HERE.parent), str(ROOT / "docs")]
from archive_source import OLD, SERIES, project_data
import catalog

REV = "d43c0e72af850f99b67537f8270d08b9c2b48e9f22c6330d644d3c8df3c07e2e"
REPO = "https://github.com/Astrmira/geometric-algorithms-and-complexity"
BOOK = "paper/geometric-transversals/"
PDF = BOOK + "geometric-transversals.pdf"
LONG = BOOK + "geometric-transversals-expanded.pdf"
STEM = "Geometric-Transversals-v3"
UPLOAD = {PDF: STEM + ".pdf", LONG: STEM + "-Expanded.pdf"}
ZIP = STEM + "-Materials.zip"
NOTE = "notes/137_planar_undirected_half_charges.md"
AUTHORS = "Xu Cao · Wenxuan Xiao · Wenrui Zhao"
DATE = "2026-12-15"
QUERIES = {"lean/checks/Certificates.lean": 19, "lean/analysis/checks/Axioms.lean": 222,
           "lean/analysis/checks/Transversals.lean": 10693}
require = catalog.require
read = catalog.read


def digest(data):
    return sha256(data).hexdigest()


def rows(path):
    with path.open(encoding="utf-8-sig", newline="") as f:
        return list(csv.DictReader(f, delimiter="\t"))


def put(path, data):
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_bytes(data if isinstance(data, bytes) else data.encode("utf-8"))


def safe(name):
    p = PurePosixPath(name)
    require(name and not p.is_absolute() and "\\" not in name and ":" not in name
            and ".." not in p.parts and p.as_posix() == name, f"归档路径错误 {name}")
    return name


def git_files(rev, folders, eol):
    result = subprocess.check_output(["git", "-c", "core.autocrlf=" + eol, "archive",
                                      "--format=zip", rev, "--", *folders], cwd=ROOT)
    return ZipFile(BytesIO(result))


def normalize_links(text, path, included):
    """总仓中另存的文稿、早期笔记等保留至公开提交的链接。"""
    def change(m):
        target = m[1]
        if target.startswith(("#", "https:", "http:", "mailto:")):
            return m[0]
        part, _, fragment = target.partition("#")
        name = posixpath.normpath(posixpath.join(posixpath.dirname(path), unquote(part)))
        if name in included or any(n.startswith(name.rstrip("/") + "/") for n in included):
            return m[0]
        safe(name)
        kind = "tree" if part.endswith("/") else "blob"
        return "](" + REPO + "/" + kind + "/" + REV + "/" + quote(name) + (
            "#" + fragment if fragment else "") + ")"
    return re.sub(r"\]\(([^)\s]+)\)", change, text)


def collect(dst):
    pinned = rows(HERE / "inputs.tsv")
    extra = [r for r in rows(HERE.parent / "sources.tsv")
             if r["role"] in {"replay", "companion", "coordinates"}]
    require(len(pinned) == 2784 and len(extra) == 45, "取材表长度有误")
    remap = {"publications/zenodo/reproduce.py": "reproduce.py",
             "publications/zenodo/history.tsv": "read/history.tsv"}
    names = {remap.get(r["path"], r["path"]) for r in pinned + extra}
    require(len(names) == len(pinned) + len(extra), "输入重复")
    listing = []
    folders = sorted({r["path"].split("/", 1)[0] if r["path"].startswith("lean/")
                      else BOOK if r["path"].startswith(BOOK) else r["path"] for r in pinned})
    for rev, take, locations, eol in [(REV, pinned, folders, "false"),
                                      (OLD, extra, [r["path"] for r in extra], "true")]:
        with git_files(rev, locations, eol) as z:
            for r in take:
                name = safe(r["path"])
                target = remap.get(name, name)
                raw = z.read(name)
                if digest(raw) != r["sha256"] and rev == OLD:
                    raw = raw.replace(b"\r\n", b"\n").replace(b"\n", b"\r\n")
                require(digest(raw) == r["sha256"], f"原始摘要不符 {name}")
                data = raw
                if r.get("role") == "coordinates":
                    data = project_data(raw)
                if r.get("role") == "replay":
                    want = replay[name]
                    if digest(data) != want:
                        data = data.replace(b"\r\n", b"\n")
                    require(digest(data) == want, f"复算程序摘要错误 {name}")
                if name.endswith(".md"):
                    data = normalize_links(raw.decode("utf-8-sig"), target, names).encode()
                put(dst / target, data)
                listing.append((target, rev, name, digest(raw), digest(data)))
        if rev == REV:
            replay = {a: b for a, b, c in (line.split("\t") for line in
                      read(dst / BOOK / "checks/replay.tsv").splitlines()[1:]) if c == "0"}
            require(len(replay) == 31, "历史程序表有误")
    put(dst / "read/sources.tsv", "file\tsnapshot\tinput\toriginal_sha256\tfile_sha256\n" +
        "".join("\t".join(t) + "\n" for t in sorted(listing)))
    for name, n in QUERIES.items():
        require(len(re.findall(r"(?m)^#print axioms ", read(dst / name))) == n, f"审计计数变化 {name}")
    for p in ("lean/critical/LICENSE", BOOK + "checks/planar-assembly.tex", NOTE):
        require((dst / p).is_file(), f"缺少文件 {p}")


def link(url, name):
    return f'<a href="{escape(url, quote=True)}">{escape(name)}</a>'


def page(title, body, lang="en"):
    return (f'<!doctype html><html lang="{lang}"><meta charset="utf-8">'
            '<meta name="viewport" content="width=device-width,initial-scale=1">'
            f'<title>{escape(title)}</title><style>body{{font:17px/1.55 system-ui, sans-serif;'
            'max-width:58rem;margin:3rem auto;padding:0 1.25rem;color:#202d38;overflow-wrap:anywhere}'
            'a{color:#05547c}h1,h2{line-height:1.22}article{border-top:1px solid #abc;padding:1rem 0}'
            'small{color:#435269}li{margin:.45rem 0}</style><main>' + body + '</main></html>\n')


def reader(dst, title, abstract):
    statements = catalog.table(dst / "docs/evidence.tsv")
    pages = catalog.table(HERE / "pages.tsv")
    codes = catalog.programs(dst, current=True)
    programs = catalog.table(dst / "docs/programs.tsv")
    require(len(statements) == len(pages) == 86 and len(programs) == len(codes) == 46,
            "结果表或程序表缺项")
    require([r["id"] for r in programs] == list(codes), "复算编号不一致")
    main = catalog.proof_labels(dst)
    full = catalog.proof_labels(dst, detailed=True)
    details = []
    pdfs = {}
    toc = {}
    for col, name, length in [("main", PDF, 291), ("expanded", LONG, 440)]:
        with fitz.open(dst / name) as doc:
            require(len(doc) == length and all("??" not in p.get_text() for p in doc), f"正文有误 {name}")
            pdfs[col] = doc.resolve_names()
            toc[col] = [(title, n) for level, title, n in doc.get_toc() if level == 2 and
                        re.match(r"^(?:[1-9]|1[0-9]|[A-D]) ", title)]
            require(len(toc[col]) == 23, f"章节数不符 {name}")
    for r, row in zip(statements, pages):
        key = r["id"]
        require((key, r["anchor"]) == (row["id"], row["label"]), f"标签有误 {key}")
        for k, doc in pdfs.items():
            dest = doc[row[k + "_destination"]]
            require(dest["page"] + 1 == int(row[k + "_pdf"]) == int(row[k + "_print"]) + 5,
                    f"PDF 证据位置与版本不符 {key}")
        (tex, line), proofs = catalog.locate(dst, r, main)
        require(full[r["anchor"]] == main[r["anchor"]], f"两份正文的标签位置不同 {key}")
        details.append(dict(r, pages=row, source=tex, line=line, proofs=proofs))
    put(dst / "read/evidence.json", json.dumps(details, ensure_ascii=False, indent=2) + "\n")
    put(dst / "read/pages.tsv", (HERE / "pages.tsv").read_bytes())
    nav = " · ".join([link(PDF, "Main PDF · 291 pp."), link(LONG, "Expanded PDF · 440 pp."),
                      link("evidence.html", "Evidence"), link("evidence-zh.html", "中英文对照入口"),
                      link("programs.html", "Verification · 复核"), link("CITATION.cff", "Citation")])
    body = f'<h1>{escape(title)}</h1><p>{AUTHORS} · v3 · {DATE}</p><p>{nav}</p>'
    body += '<p>Read the main edition for the results and the expanded edition for the full derivations. The two editions share the same theorem statements. Numbering can differ between editions. Use the linked evidence IDs for cross-references.</p>'
    body += '<p>两版共用定理正文。主版给出主要论证，完整版展开长推导。部分编号不同，以下索引从同一标签定位两版原文。</p>'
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
            links += [link("programs.html#" + k, k) for k in catalog.csv_ids(r["cases"])]
            body += " · ".join(links) + "<p><small>Lean · " + " · ".join([catalog.COVERAGE[r["lean"]][i]] +
                [link(f, name + f" (L{n})") for f, n, name in r["proofs"]]) + "</small></p></article>"
        put(dst / ("evidence.html" if i else "evidence-zh.html"), page(heading, body, lang))
    body = "<h1>Verification · 复核</h1>" + link("index.html", "Home · 首页") + " · " + nav
    body += "<p>" + link("README.md", "Quick start") + " · " + link("docs/verification.md", "复核步骤") + " · " + link("docs/proof-sources.md", "F 系列") + "</p>"
    for p in programs:
        k = p["id"]
        body += f'<article id="{k}"><b>{k} · ' + link(codes[k], Path(codes[k]).name) + '</b><p>' + escape(
            p["en"]) + '</p><p lang="zh">' + escape(p["zh"]) + '</p></article>'
    put(dst / "programs.html", page("Verification", body))

def instructions(dst, title):
    put(dst / "README.md", f"""# {title}

Xu Cao · Wenxuan Xiao · Wenrui Zhao
Version v3 · 15 December 2026

Open [index.html](index.html) after extraction. The [main edition]({PDF}) and [expanded edition]({LONG}) contain the same 19 chapters and four appendices. Both PDF files are byte-for-byte copies of the separate Zenodo downloads. The [evidence guide](evidence.html) and [中文证据表](evidence-zh.html) locate 86 entries in both PDFs, including the examples and conditional statements. [What remains open]({BOOK}closing.tex) states the limits of the results.

## Reproduction

From the extracted root use Python 3.11 or later. The first command checks the manifest. The second and third reconstruct the finite matrices in Theorem 19.5 and verify two drawings.

~~~text
python -X utf8 -B reproduce.py --hashes
python -X utf8 -B {BOOK}checks/verify_planar_assembly.py --lean lean/analysis/EpsNetsAnalysis/Transversals/Lattice/Tables.lean
python -X utf8 -B {BOOK}checks/verify_planar_drawings.py --full
~~~

For the historical E01–E31 and N43 checks use “python -X utf8 -B reproduce.py --list” and “python -X utf8 -B reproduce.py --run all”. E14 and E30 require a C++20 compiler. The [program index](programs.html) lists all 46 entries. [Proof sources](docs/proof-sources.md) gives additional commands for the F series. Some need SymPy or NetworkX. Git comparison modes are optional and require a separate checkout with the referenced commits.

In [the manuscript directory]({BOOK}) run “tectonic geometric-transversals.tex” or “tectonic geometric-transversals-expanded.tex”. A first run may need a TeX resource download. Keep the two original PDFs for comparison.

For Lean 4.36.0 run “./lean/check.ps1” from PowerShell. The [chapter guide](lean/analysis/checks/Transversals.md) gives proof scope. The [verification guide](docs/verification.md) includes commands for other systems and the separate four-colour theorem check. Building from source requires the pinned dependencies, Python and the solver supplied with the Lean toolchain. Build caches are excluded.

## Theorem 19.5

The theorem allows distance ties and requires strict descent. The solution graph may have crossing edges. For a connected simple cubic planar graph G with n vertices, the construction gives an integer optimum of B₀ − α(G) and a fractional optimum of B₀ − n/2. [Local certificates]({BOOK}checks/planar-assembly.tex) and [the geometric construction]({BOOK}checks/planar_construction.py) accompany the proof. Lean derives both optima from specified geometric row, column and wiring conditions. The geometry of arbitrary orthogonal drawings and the polynomial reduction are justified in the text. See [R19C](evidence.html#R19C).

## Sources and citation

The [input table](read/sources.tsv) records paths and SHA-256 digests for the article, proofs and programs. The book snapshot is [d43c0e7]({REPO}/tree/{REV}). The 31 earlier replay checks and their dependencies use the original snapshot where indicated. The two source archives in the checks directory preserve earlier derivations. Use the statements in the book for the final hypotheses. Development notes and separately maintained manuscripts are outside the scope of this package.

Use the version-specific DOI shown on Zenodo for this release. The [concept DOI](https://doi.org/{SERIES}) identifies the series. [CITATION.cff](CITATION.cff) and [LICENSE.md](LICENSE.md) give attribution and licence information.

## 中文说明

解压后打开 [index.html](index.html)。两份 PDF 与 Zenodo 的单独下载文件完全相同。主版和完整版均含 19 章及附录 A–D，长推导在完整版内按原章节展开。[中文证据索引](evidence-zh.html)分别标明定理、界、指定样本、计算机辅助证明和条件推论。第 19 章的[中文证明笔记]({NOTE})配有完整整数清单与复核命令。四个核心和整图的关键推导已由 Lean 验证，任意画法上的具体几何实例化与位复杂度见正文。

[程序索引](programs.html)包含 46 个入口。历史 32 项、后续有限计算和 Lean 工程分别按[复核步骤](docs/verification.md)执行。运行所需的工具链和依赖另行安装，源码和两份证据档案均可离线阅读。引用时请使用这一版的专属 DOI、声明编号和对应 PDF。
""")
    put(dst / "CITATION.cff", f"""cff-version: 1.2.0
message: "Please cite the Zenodo version used and specify the edition and theorem number."
title: "{title}"
type: dataset
version: "v3"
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
commit: "{REV}"
url: "https://doi.org/{SERIES}"
license: CC-BY-4.0
""")
    put(dst / "LICENSE.md", """# Rights and attribution

The authors' original contributions to this research archive are licensed under [Creative Commons Attribution 4.0 International](https://creativecommons.org/licenses/by/4.0/). Please credit Xu Cao, Wenxuan Xiao and Wenrui Zhao, link the licence and identify changes.

Third-party materials retain their own terms and attributions. In particular, the [HuaKongLean licence](lean/critical/LICENSE) applies to that project. External references and tools are not relicensed by this archive.
""")


def metadata(stage, title, abstract, keywords):
    text = (abstract + "\n\n" +
            "This third version contains a 291-page main edition and a 440-page expanded edition. "
            "The expanded edition develops the longer arguments within the same 19 chapters and four appendices. "
            "Chapter 11 gives sharp residual thresholds for moving quadratic equations and treats numerical rank, paired projections and mean residuals. "
            "Theorem 19.5 proves strong NP-completeness for the undirected edge budget on integer sites in the Euclidean plane. It permits distance ties and requires strict progress at each step. The reduction gives exact integer and fractional optima.\n\n"
            "The materials ZIP includes both PDFs, TeX sources, Lean 4 proof projects, finite certificates, verification programs and a bilingual guide to 86 statements. Open index.html after extraction. "
            "The guide distinguishes proved results, bounds, individual examples and conditional statements, and specifies the scope of formal verification.\n")
    put(stage / "Description.txt", text)
    put(stage / "Zenodo-fields.txt", f"{title}\n\nv3\n{DATE}\nEnglish\nCC BY 4.0\n\n{AUTHORS}\n{keywords}\n\n{REPO}/tree/{REV}\n")
    return text


def archive(dst, upload, stage):
    items = sorted(p.relative_to(dst).as_posix() for p in dst.rglob("*") if p.is_file())
    require(len(items) == len({x.casefold() for x in items}), "归档路径大小写冲突")
    put(dst / "SHA256SUMS", "".join(f"{digest((dst / n).read_bytes())}  {n}\n" for n in items))
    with ZipFile(upload / ZIP, "w", compression=ZIP_DEFLATED, compresslevel=9) as z:
        for name in ["index.html", "README.md", "SHA256SUMS"] + [
                n for n in items if n not in ("index.html", "README.md")]:
            zi = ZipInfo(safe(name), (2026, 12, 15, 0, 0, 0))
            zi.create_system = 3
            zi.external_attr = 0o100644 << 16
            z.writestr(zi, (dst / name).read_bytes(), compress_type=ZIP_DEFLATED, compresslevel=9)
    with ZipFile(upload / ZIP) as z:
        require(z.testzip() is None and len(z.namelist()) == len(items) + 1, "ZIP 文件不完整")
        for name, target in UPLOAD.items():
            put(upload / target, z.read(name))
    files = sorted(upload.iterdir())
    require(len(files) == 3 and all(f.is_file() for f in files), "应有两份论文及一个资料包")
    put(stage / "SHA256SUMS", "".join(f"{digest(p.read_bytes())}  {p.name}\n" for p in files))
    print(f"资料包文件数为 {len(items)+1}，上传目录为 {upload}")
    for f in files:
        print(f"{f.name}，{f.stat().st_size} 字节，SHA-256 为 {digest(f.read_bytes())}")


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--out", required=True, type=Path, help="总仓外的新目录")
    args = parser.parse_args()
    stage = args.out.resolve()
    require(not stage.is_relative_to(ROOT) and not stage.exists(), "需要指定总仓外尚不存在的目录")
    with tempfile.TemporaryDirectory(prefix="gt3-") as work:
        dst = Path(work)
        collect(dst)
        plain = read(dst / BOOK / "abstract.txt")
        title = plain.splitlines()[1]
        abstract = plain.split("\nAbstract\n", 1)[1].split("\nKeywords\n", 1)[0].strip()
        keywords = plain.split("\nKeywords\n", 1)[1].splitlines()[0]
        reader(dst, title, abstract)
        instructions(dst, title)
        put(dst / "PROVENANCE.json", json.dumps(dict(
            title=title, version="v3", monograph=REV, replay=OLD, series=SERIES,
            source_table="read/sources.tsv", page_map="read/pages.tsv",
            records=86, verification_entries=46, axiom_queries=QUERIES,
            paper_sha256={n: digest((dst / n).read_bytes()) for n in UPLOAD}),
            ensure_ascii=False, indent=2) + "\n")
        put(dst / "read/abstract.txt", abstract + "\n")
        upload = stage / "upload"
        upload.mkdir(parents=True)
        metadata(stage, title, abstract, keywords)
        archive(dst, upload, stage)


if __name__ == "__main__":
    main()
