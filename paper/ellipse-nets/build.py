"""Build the signed preprint and its self-contained arXiv source archive."""
from __future__ import annotations

import argparse
import io
import json
import os
from pathlib import Path
import re
import subprocess
import sys
import tempfile
import zipfile

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[1]
NAME = "ellipse-nets-arxiv.zip"


def source(path: Path) -> bytes:
    return path.read_text(encoding="utf-8").encode("utf-8")


def companion() -> dict[str, bytes]:
    """Follow the local imports of the statements listed in Checks.lean."""
    files = {"anc/README.md": source(HERE / "supplement.md")}
    exp = ROOT / "experiments" / "ellipse_evidence"
    for name, description in {
        "verify_recursive_cubic_ellipses": "Check exact cubic and ellipse comparisons on recursive tables.",
        "verify_growing_aspect": "Check marked traces, crossings and the octal grid.",
        "review_growing_aspect": "Check interval nesting, packing and the grid hitting number.",
    }.items():
        program = source(exp / (name + ".py")).decode()
        program = '"""' + description + '"""\n' + program.split('"""', 2)[2].lstrip("\n")
        program = program.replace("按 38jl 的量词次序构造，", "")
        files["anc/" + name + ".py"] = program.encode()

    lean = ROOT / "lean"
    roots = {"EpsNetsAnalysis": lean / "analysis", "EpsNets3D": lean}
    for folder in roots.values():
        for name in ("lakefile.toml", "lake-manifest.json", "lean-toolchain"):
            path = folder / name
            files["anc/" + path.relative_to(ROOT).as_posix()] = source(path)

    todo = [("anc/lean/analysis/Checks.lean", HERE / "Checks.lean")]
    while todo:
        key, path = todo.pop()
        if key in files:
            continue
        files[key] = source(path)
        for line in files[key].decode().splitlines():
            match = re.fullmatch(r"(?:(?:public|private|meta)\s+)*import\s+(.+)",
                                 line.partition("--")[0].strip())
            if not match:
                continue
            name = match[1].strip()
            root = name.partition(".")[0]
            if root == "Mathlib":
                continue
            if root not in roots or not re.fullmatch(r"\w+(?:\.\w+)*", name):
                raise ValueError(f"Check import {name} in {path}.")
            child = roots[root].joinpath(*name.split(".")).with_suffix(".lean")
            todo.append(("anc/" + child.relative_to(ROOT).as_posix(), child))
    return files


def package() -> bytes:
    config = {"spec_version": 1, "process": {"compiler": "pdflatex"},
              "sources": [{"filename": "main.tex", "usage": "toplevel"}]}
    files = {"main.tex": source(HERE / "main.tex"),
             "00README.json": (json.dumps(config, indent=2) + "\n").encode(), **companion()}
    stream = io.BytesIO()
    with zipfile.ZipFile(stream, "w") as archive:
        for key, data in sorted(files.items()):
            info = zipfile.ZipInfo(key)
            info.create_system = 3
            info.external_attr = 0o100644 << 16
            archive.writestr(info, data, compress_type=zipfile.ZIP_DEFLATED)
    return stream.getvalue()


def compile_paper(folder: Path, name: str) -> tuple[bytes, int]:
    env = dict(os.environ, SOURCE_DATE_EPOCH="1797120000", FORCE_SOURCE_DATE="1")
    for index in range(3):
        run = subprocess.run(
            ["pdflatex", "-interaction=nonstopmode", "-file-line-error", "-halt-on-error",
             "-no-shell-escape", name + ".tex"], cwd=folder, env=env,
            stdout=subprocess.PIPE, stderr=subprocess.STDOUT)
        if run.returncode:
            raise RuntimeError(run.stdout.decode(errors="replace")[-2300:])
        # Keep each pass independent of any viewer locking the preceding PDF.
        (folder / (name + ".pdf")).rename(folder / f"{name}-{index}.pdf")
    log = (folder / (name + ".log")).read_text(encoding="utf8", errors="replace")
    warnings = [line for line in log.splitlines() if re.search(
        r"undefined (references|citations)|multiply defined|Rerun to get|Overfull|LaTeX Error|Citation .* undefined", line)]
    if warnings:
        raise RuntimeError("\n".join(warnings))
    pages = re.search(r"Output written on .*?\.pdf \((\d+) pages?,", log)
    if pages is None:
        raise RuntimeError("Could not determine page count from pdfLaTeX output.")
    return (folder / f"{name}-{index}.pdf").read_bytes(), int(pages[1])


def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--archive-only", action="store_true", help="skip the local PDF build")
    parser.add_argument("--check", action="store_true", help="run the exact checks from the unpacked archive")
    args = parser.parse_args()
    data = package()
    pages = None
    with tempfile.TemporaryDirectory(prefix="ellipse-") as td:
        work = Path(td)
        with zipfile.ZipFile(io.BytesIO(data)) as arc:
            arc.extractall(work)
        if args.check:
            for script in sorted((work / "anc").glob("*.py")):
                subprocess.run([sys.executable, "-E", "-B", "-X", "utf8", script.name],
                               cwd=work / "anc", check=True)
        if not args.archive_only:
            named, pages = compile_paper(work, "main")
            (HERE / "main.pdf").write_bytes(named)
    text = source(HERE / "main.tex").decode()
    title = text.split("pdftitle={", 1)[1].split("}", 1)[0]
    authors = text.split("pdfauthor={", 1)[1].split("}", 1)[0]
    raw = text.split(r"\begin{abstract}", 1)[1].split(r"\end{abstract}", 1)[0]
    abstract = "\n  ".join(" ".join(p.split()) for p in raw.strip().split("\n\n"))
    figures = text.count(r"\begin{figure}")
    size = f"{pages} pages, {figures} figures. " if pages else ""
    fields = (f"Title\n{title}\n\nAuthors\n{authors}\n\nAbstract\n{abstract}\n\n"
              f"Comments\n{size}Ancillary files include Lean proofs of selected results and Python checks.\n")
    (HERE / "submission-fields.txt").write_text(fields, encoding="utf8")
    (HERE / NAME).write_bytes(data)
    print(f"Built {NAME} ({len(data)} bytes).")


if __name__ == "__main__":
    main()
