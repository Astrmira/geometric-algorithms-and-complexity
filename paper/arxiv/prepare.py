"""从同一个 Git 版本导出 arXiv 投稿源码、Lean 附件和表单字段。"""
from __future__ import annotations

import argparse
import hashlib
import json
import re
import subprocess
from pathlib import Path
from zipfile import ZIP_DEFLATED, ZipFile, ZipInfo

OUT = Path(__file__).resolve().parent
ROOT = OUT.parents[1]
PAPER = "paper/focs26_3d_balls_eps_nets.tex"
TITLE = r"Superlinear Strong $\varepsilon$-Nets for Three-Dimensional Euclidean Balls and Axis-Parallel Ellipses"
PACKAGE = OUT / "3d-balls-epsilon-nets-arxiv.zip"


def git(*args: str) -> bytes:
    return subprocess.check_output(["git", *args], cwd=ROOT)


def authors(tex: str) -> list[tuple[str, str, str]]:
    # 从具名版作者栏读取姓名、单位及可选邮箱，供 PDF 和表单共用。
    lines = re.findall(r"(?m)^\\author\{(.+)\}$", tex)
    if len(lines) != 1:
        raise ValueError("未找到唯一的具名作者栏。")
    records = []
    for entry in re.split(r"\s+\\and\s+", lines[0]):
        match = re.fullmatch(
            r"([^{}\\]+)\\\\\{\\small ([^{}\\]+)\}"
            r"(?:\\\\\{\\small\\href\{mailto:([^{}]+)\}\{\\nolinkurl\{\3\}\}\})?", entry)
        if not match:
            raise ValueError(f"无法读取作者的姓名、单位或邮箱：{entry}")
        name, affiliation, email = match.groups()
        records.append((name, affiliation, email or ""))
    return records


def preprint(source: str) -> str:
    # 只改投稿外壳。保留研究正文、附录、参考文献和原有标签。
    source = "\n".join(line for line in source.splitlines() if not line.lstrip().startswith("%")) + "\n"
    for old, new in [
        (r"\usepackage[T1]{fontenc}", r"\usepackage[T1]{fontenc}" + "\n" + r"\usepackage{lmodern}"),
        (r"\newif\iffocssubmission" + "\n" + r"\focssubmissiontrue", ""),
        (r"\renewcommand{\thepage}{\roman{page}}" + "\n", ""),
        ("\n" + r"\newpage" + "\n" + r"\setcounter{page}{1}" + "\n" + r"\renewcommand{\thepage}{\arabic{page}}" + "\n", "\n"),
    ]:
        if source.count(old) != 1:
            raise ValueError("独立稿的标题页已变化，请重新核对 arXiv 转换。")
        source = source.replace(old, new)
    matcher = r"(?m)^\\iffocssubmission\n\\author\{Anonymous Author\(s\)\}\n\\else\n(\\author\{.+\}\n\\renewcommand\{\\witnessauthor\}\{[^{}\n]+\})\n\\fi$"
    source, n = re.subn(matcher, lambda m: m[1], source)
    if n != 1:
        raise ValueError("无法确定匿名作者栏。")
    pdf_title = TITLE.replace(r"$\varepsilon$", "epsilon")
    names = ", ".join(name for name, _, _ in authors(source))
    pdf_meta = r"\hypersetup{pdftitle={" + pdf_title + "},pdfauthor={" + names + "}}"
    return source.replace(r"\date{}", pdf_meta + "\n" + r"\date{}")


def metadata(tex: str, revision: str) -> str:
    abstract = tex.split(r"\begin{abstract}", 1)[1].split(r"\end{abstract}", 1)[0]
    # 网页摘要独立于论文序言，使用标准的行内数学和显式字体命令。
    abstract = abstract.replace(r"\[", "$").replace(r"\]", "$")
    abstract = re.sub(r"\\R\b", lambda _: r"\mathbb{R}", abstract)
    abstract = abstract.replace(r"\mathcal F", r"\mathcal{F}").replace(r"\mathcal B", r"\mathcal{B}")
    abstract = abstract.replace(r"\emph{Handbook of Discrete and Computational Geometry}", "Handbook of Discrete and Computational Geometry")
    abstract = " ".join(abstract.replace("~", " ").split()).replace("$ \\liminf", "$\\liminf").replace("1 . $", "1$.")
    if len(abstract) > 1920:
        raise ValueError("摘要超过 arXiv 的 1920 字符上限。")
    records = authors(tex)
    return "\n".join([
        "以下文本用于 arXiv 表单，不随源码 ZIP 上传。", "",
        "Title", TITLE, "", "Authors", ", ".join(f"{name} ({aff})" for name, aff, _ in records), "",
        "作者邮箱（按提供信息）", *(f"{name} <{email}>" for name, _, email in records if email), "",
        "Abstract", abstract, "", "Primary category（建议）", "cs.CG (Computational Geometry)", "",
        "Cross-list（可选）", "math.CO (Combinatorics)，需要时再选。", "",
        "Comments（可直接粘贴）", "Includes Lean 4 proofs and finite geometric certificates as ancillary files.", "",
        "Journal reference / DOI", "无已确认的正式发表信息，留空。", "",
        "License", "由有权投稿的作者在 arXiv 页面选择，本包未预选。", "",
        "打包记录", "基准提交 " + revision, "主文件 main.tex；编译器 pdfLaTeX。",
        "请在最终提交前确认作者顺序、授权以及 arXiv 生成的预览。", "",
    ])


def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--revision", default="HEAD", help="独立稿与 Lean 附件的 Git 版本")
    parser.add_argument("--working-paper", action="store_true", help="用工作区的论文源码打包，Lean 附件仍取自指定提交")
    args = parser.parse_args()
    rev = git("rev-parse", "--verify", args.revision + "^{commit}").decode().strip()
    source = git("show", f"{rev}:{PAPER}").decode("utf-8")
    provenance = rev
    if args.working_paper:
        if git("diff", "--name-only", rev, "--", "lean").strip() or git("ls-files", "--others", "--exclude-standard", "--", "lean").strip():
            raise ValueError("Lean 工程与指定提交不同。请先提交本次证明，再从同一版本打包。")
        source = (ROOT / PAPER).read_text(encoding="utf-8")
        digest = hashlib.sha256(source.encode("utf-8")).hexdigest()
        provenance += "\n论文取自工作区，源码 SHA-256（UTF-8、LF）为 " + digest
    tex = preprint(source)
    files = {"main.tex": tex.encode("utf-8")}
    # 显式固定主文件和编译器；Lean 项目中的 JSON 文件不参与 TeX 处理。
    cfg = {"spec_version": 1, "process": {"compiler": "pdflatex"}, "sources": [{"filename": "main.tex", "usage": "toplevel"}]}
    files["00README.json"] = (json.dumps(cfg, indent=2) + "\n").encode()
    for target, name in {
        "facet_pair_budget.py": "src/facet_pair_budget.py",
        "verify_certificates.py": "publications/strong-epsilon-nets-3d-balls/verify_certificates.py",
        "finite-supplement.json": "publications/strong-epsilon-nets-3d-balls/finite-supplement.json",
        "extra-balls.json": "publications/strong-epsilon-nets-3d-balls/extra-balls.json",
    }.items():
        files["anc/code/" + target] = git("show", f"{rev}:{name}")
    paths = git("ls-tree", "-r", "-z", "--name-only", rev, "lean").decode().split("\0")
    for name in filter(None, paths):
        p = Path(name)
        if p.suffix == ".lean" or p.name in {"lakefile.toml", "lake-manifest.json", "lean-toolchain"} or name in {"lean/check.ps1", "lean/README.md", "lean/critical/README.md"}:
            files["anc/" + name] = git("show", f"{rev}:{name}")
    files["anc/README.txt"] = (
        "Lean 4 formalization for " + TITLE.replace(r"$\varepsilon$", "epsilon") + "\n\n"
        "The lean/ directory contains the original two Lean projects and the critical three-point project, the exact finite certificates,\n"
        "the dependency manifests, and the audit entry points cited in the appendix.\n"
        "The core project uses Lean 4.36.0. Its analysis subproject uses Mathlib.\n"
        "Install the pinned Lean toolchain with elan. For the original 67-declaration audit,\n"
        "run ./check.ps1 from lean/ using PowerShell. On a fresh checkout, dependency\n"
        "downloads require network access. No generated files or dependencies are vendored.\n"
        "See lean/README.md for the original theorem map. Build and check the new three-point\n"
        "certificate separately following lean/critical/README.md.\n"
        "From the extracted submission root, run python anc/code/verify_certificates.py\n"
        "to check the nine table rows, the eleven- and twelve-point bounds, and the matchings.\n"
    ).encode("utf-8")
    form = metadata(tex, provenance)
    with ZipFile(PACKAGE.with_suffix(".tmp"), "w") as z:
        for name, b in sorted(files.items()):
            item = ZipInfo(name, date_time=(1980, 1, 1, 0, 0, 0))
            item.create_system = 3
            item.external_attr = 0o100644 << 16
            z.writestr(item, b, compress_type=ZIP_DEFLATED, compresslevel=9)
    PACKAGE.with_suffix(".tmp").replace(PACKAGE)
    (OUT / "submission-fields.txt").write_text(form, encoding="utf-8", newline="\n")
    print(f"已打包 {len(files)} 个文件，版本 {rev[:12]}。")


if __name__ == "__main__":
    main()
