"""从 Git 提交或当前工作区生成 v2 具名稿、Lean 附件、表单及可复现的 PDF。"""
from __future__ import annotations

import argparse
import hashlib
from io import BytesIO
import json
import os
from pathlib import Path
import re
import subprocess
import tempfile
from zipfile import ZIP_DEFLATED, ZipFile, ZipInfo

from bundle import ARCHIVE, PAPER, ROOT, V2, Source, digest, lean_files

OUT = Path(__file__).resolve().parent
PACKAGE = ROOT / ARCHIVE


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


def title(tex: str) -> str:
    match = re.search(r"(?m)^\\title\{\\textbf\{(.+)\}\}$", tex)
    if not match:
        raise ValueError("无法从论文读取标题。")
    return match[1].replace(r"\\", " ")


def preprint(source: str) -> str:
    # 只切换作者和页码，正文和证明保持一致。
    source = "\n".join(line for line in source.splitlines() if not line.lstrip().startswith("%")) + "\n"
    for old in [
        r"\newif\iffocssubmission" + "\n" + r"\focssubmissiontrue",
        r"\renewcommand{\thepage}{\roman{page}}" + "\n",
        "\n" + r"\newpage" + "\n" + r"\setcounter{page}{1}" + "\n" + r"\renewcommand{\thepage}{\arabic{page}}" + "\n",
    ]:
        if source.count(old) != 1:
            raise ValueError("匿名稿页码或开关已变化，请核对转换。")
        source = source.replace(old, "\n")
    source, count = re.subn(r"(?ms)^\\iffocssubmission\n\\author\{Anonymous Author\(s\)\}\n"
                            r"\\else\n(.*?)\n\\fi$", lambda m: m[1], source)
    if count != 1 or "focssubmission" in source or "Anonymous Author(s)" in source:
        raise ValueError("匿名稿的作者分支未正确转换。")
    names = ", ".join(name for name, _, _ in authors(source))
    plain_title = title(source).replace(r"$\varepsilon$", "Epsilon")
    pdf_meta = r"\hypersetup{pdftitle={" + plain_title + "},pdfauthor={" + names + "}}"
    return source.replace(r"\date{}", pdf_meta + "\n" + r"\date{}")


def abstract(tex: str) -> str:
    value = tex.split(r"\begin{abstract}", 1)[1].split(r"\end{abstract}", 1)[0]
    # 所有投稿字段共用纯文本。保留原稿分段，续段缩进两个空格。
    paragraphs = re.split(r"\n[ \t]*\n+", value.strip().replace("~", " "))
    value = "\n  ".join(" ".join(p.split()) for p in paragraphs)
    # 用 r 表示 epsilon 的倒数，避免把上下标和分式源码带进表单。
    for old, new in [
        (r"$\varepsilon$", "epsilon"),
        # 兼容旧提交的分式排版和 v2 的行内写法。
        (r"\Theta\!\left(\frac{1}{\varepsilon}\log\frac{1}{\varepsilon}\right)",
         r"\Theta(\varepsilon^{-1}\log(1/\varepsilon))"),
        (r"\frac{\log_2(1/\varepsilon)}{9\varepsilon}", r"\log_2(1/\varepsilon)/(9\varepsilon)"),
        (r"We prove that the worst-case minimum is $\Theta(\varepsilon^{-1}\log(1/\varepsilon))$",
         "Let r be the reciprocal of epsilon. We prove that the worst-case minimum grows on the order of r times the logarithm of r"),
        (r"For every $0 < \varepsilon \le 1/2$, we obtain the lower bound $\log_2(1/\varepsilon)/(9\varepsilon)$.",
         "For every real r greater than or equal to two, our lower bound is one ninth of the product of r and its base-two logarithm."),
        (r"and have radii in $(1-\delta, 1)$ for any fixed $\delta > 0$.",
         "and have radii arbitrarily close to one from below."),
    ]:
        value = value.replace(old, new)
    if any(c in value for c in "\\$^_{}"):
        raise ValueError("纯文本摘要遇到未转换的数学记号。")
    if not value or len(value) > 1920:
        raise ValueError("请核对纯文本摘要长度。")
    return value


def plain_abstract(tex: str) -> str:
    return abstract(tex).replace("\n  ", "\n\n") + "\n"


def form_fields(tex: str) -> dict:
    # JSON 和可直接粘贴的表单共用同一组字段，不将本地构建信息写进元数据。
    return {
        "title": title(tex).replace(r"$\varepsilon$", "Epsilon"),
        "authors": [{"name": name, "affiliation": aff, "email": email}
                    for name, aff, email in authors(tex)],
        "abstract": abstract(tex),
        "primary_category": "cs.CG",
        "comments": "Includes Lean 4 proofs and an exact finite checker as ancillary files.",
        "journal_ref": None,
        "doi": None,
    }


def metadata(fields: dict, source: Source, fingerprint: str) -> str:
    records = fields["authors"]
    return "\n".join([
        "以下文本用于 arXiv 表单，不随源码 ZIP 上传。", "",
        "Title", fields["title"], "",
        "Authors", ", ".join(f"{r['name']} ({r['affiliation']})" for r in records), "",
        "作者邮箱（按原署名顺序）", *(f"{r['name']} <{r['email']}>" for r in records if r["email"]), "",
        "Abstract", fields["abstract"], "",
        "Primary category", fields["primary_category"] + " (Computational Geometry)", "",
        "Comments", fields["comments"], "",
        "Journal reference / DOI", "没有已确认的正式发表信息，留空。", "",
        "打包记录", ("基准提交 " + source.rev if source.rev else "取自工作区，尚未绑定 Git 提交。"),
        "包内文件内容摘要 SHA-256 " + fingerprint, "主文件 main.tex，编译器 pdfLaTeX。", "",
    ])


def contents(source: Source) -> dict[str, bytes]:
    tex = preprint(source.normalized(PAPER).decode("utf-8"))
    cfg = {"spec_version": 1, "process": {"compiler": "pdflatex"},
           "sources": [{"filename": "main.tex", "usage": "toplevel"}]}
    files = {
        "main.tex": tex.encode("utf-8"),
        "00README.json": (json.dumps(cfg, indent=2) + "\n").encode(),
        "anc/code/verify_grid.py": source.normalized(V2 + "verify_grid.py"),
        "anc/README.txt": (
            "Companion material for " + title(tex).replace(r"$\varepsilon$", "Epsilon") + "\n\n"
            "From anc/lean/ run ./check.ps1 with PowerShell and Lean 4.36.0 via elan.\n"
            "See lean/README.md for the theorem map and shell commands. A first build\n"
            "requires network access for Mathlib and its pinned dependencies.\n"
            "From the submission root run python anc/code/verify_grid.py with Python 3.10+\n"
            "to check all entries and all candidate nets at depths 1, 2 and 3 using exact arithmetic.\n"
            "The finite checks are independent of the formal proof.\n"
        ).encode("utf-8"),
    }
    files.update({"anc/" + path: data for path, data in lean_files(source).items()})
    return files


def archive(files: dict[str, bytes]) -> bytes:
    stream = BytesIO()
    with ZipFile(stream, "w") as package:
        for name, data in sorted(files.items()):
            item = ZipInfo(name, date_time=(1980, 1, 1, 0, 0, 0))
            item.create_system = 3
            item.external_attr = 0o100644 << 16
            package.writestr(item, data, compress_type=ZIP_DEFLATED, compresslevel=9)
    return stream.getvalue()


def compile_pdf(path: Path) -> bytes:
    env = dict(os.environ, SOURCE_DATE_EPOCH="1797033600", FORCE_SOURCE_DATE="1")
    for _ in range(3):
        result = subprocess.run(
            ["pdflatex", "-halt-on-error", "-file-line-error", "-interaction=nonstopmode",
             "-no-shell-escape", path.name], cwd=path.parent, env=env,
            stdout=subprocess.PIPE, stderr=subprocess.STDOUT)
        if result.returncode:
            raise RuntimeError("编译失败。\n" + result.stdout[-2000:].decode("utf-8", "replace"))
    log = path.with_suffix(".log").read_text(encoding="utf-8", errors="replace")
    if re.search(r"undefined (references|citations)|multiply defined|Rerun to get|LaTeX Error", log):
        raise ValueError("编译后仍有未解析的引用、重复的标签或排版错误。")
    return path.with_suffix(".pdf").read_bytes()


def write_outputs(outputs: dict[Path, bytes]) -> None:
    for path, data in outputs.items():
        pending = path.with_suffix(path.suffix + ".tmp")
        pending.write_bytes(data)
        pending.replace(path)


def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__)
    group = parser.add_mutually_exclusive_group()
    group.add_argument("--revision", help="选择论文及随附证明的 Git 版本，默认 HEAD")
    group.add_argument("--worktree", action="store_true", help="用工作区内本篇所需的全部文件生成快照")
    group.add_argument("--working-paper", action="store_true", help="仅用工作区论文，证明须与 HEAD 相同")
    parser.add_argument("--compile", action="store_true", help="从打包结果用 pdfLaTeX 编译具名版和匿名版")
    args = parser.parse_args()
    source = Source(None if args.worktree or args.working_paper else (args.revision or "HEAD"))
    files = contents(source)
    if args.working_paper:
        old = contents(Source("HEAD"))
        if any(old.get(k) != v for k, v in files.items() if k.startswith(("anc/lean/", "anc/code/"))):
            raise ValueError("附件与 HEAD 不符，请用 --worktree 核对同一份工作区快照。")
    fingerprint = digest(files)
    tex = files["main.tex"].decode("utf-8")
    data = archive(files)
    fields = form_fields(tex)
    outputs = {
        PACKAGE: data,
        OUT / "submission-fields.txt": metadata(fields, source, fingerprint).encode("utf-8"),
        OUT / "metadata.json": (json.dumps(fields, ensure_ascii=False, indent=2) + "\n").encode("utf-8"),
        OUT / "abstract-arxiv.txt": (fields["abstract"] + "\n").encode("utf-8"),
        OUT / "abstract-plain.txt": plain_abstract(tex).encode("utf-8"),
    }
    if args.compile:
        with tempfile.TemporaryDirectory(prefix="eps-v2-") as tmp:
            directory = Path(tmp)
            with ZipFile(BytesIO(data)) as z:
                z.extractall(directory)
            pdf = compile_pdf(directory / "main.tex")
            original = directory / Path(PAPER).name
            original.write_bytes(source.normalized(PAPER))
            anonymous = compile_pdf(original)
        outputs[OUT / "preview.pdf"] = pdf
        outputs[(ROOT / PAPER).with_suffix(".pdf")] = anonymous
        outputs[OUT / "build.json"] = (json.dumps({
            "contents_sha256": fingerprint,
            "preview_sha256": hashlib.sha256(pdf).hexdigest(),
            "anonymous_sha256": hashlib.sha256(anonymous).hexdigest(),
        }, indent=2) + "\n").encode()
    write_outputs(outputs)
    print(f"分篇已打包，共 {len(files)} 个文件，内容摘要 {fingerprint[:12]}。")


if __name__ == "__main__":
    main()
