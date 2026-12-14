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
sys.path.insert(0, str(HERE.parent))
from lean_supplement import collect_lean

NAME = "strong-net-asymptotics-arxiv.zip"


def source(path: Path) -> bytes:
    return path.read_text(encoding="utf-8").encode("utf-8")


def companion() -> dict[str, bytes]:
    """Keep the finite checks separate from the navigation and other experiments."""
    cases = ROOT / "experiments/three_point_balls"
    files = {"anc/README.md": source(HERE / "supplement.md")}

    def example(name: str, description: str) -> str:
        text = source(cases / name).decode()
        doc, body = text.split("\n", 1)
        if not (doc.startswith('"""') and doc.endswith('"""')):
            raise ValueError(f"Check the header of {name}.")
        return f'"""{description}"""\n' + body

    for name, description in (
        ("interval_switches.py", "Exact checks of the interval switches and initial scores."),
        ("interval_blocks.py", "Checks of sparse paths, component selection and word renewal."),
    ):
        files["anc/" + name] = example(name, description).encode()

    # Avoid distributing unrelated follow-up experiments or data in shared files.
    def between(name: str, start: str, end: str) -> str:
        text = source(cases / name).decode()
        begin = text.index(start)
        return text[begin:text.index(end, begin)].strip()

    law = between("audit_interval_laws.py", "from collections", "def navigation(")
    law = law.replace("from math import ceil, comb, prod", "from math import comb, prod")
    law += """

if __name__ == "__main__":
    laws = sum(sparse_law(w) for w in ((0, 3, 1), (2, 3, 5), (4, 1, 0)))
    for mask in range(16):
        reset(mask, rows(mask)[2])
    print(f"{laws} exact predecessor identities, {16*256} reset states OK")
"""
    files["anc/check_laws.py"] = law.encode()
    paths = example("permuted_paths.py", "Increasing paths in networks with arbitrary permutations.")
    helpers = ("from math import lcm\n\n\n"
               + between("lower.py", "def require(", "def sub(") + "\n\n\n"
               + between("grid_corners.py", "def circle(", "def verify("))
    imports = "from grid_corners import check_ball, circle, clear\nfrom lower import dot, require"
    if paths.count(imports) != 1:
        raise ValueError("Update the helper imports in the self-contained path checker.")
    files["anc/permuted_paths.py"] = paths.replace(imports, helpers).encode()
    files.update(collect_lean(HERE / "Checks.lean"))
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
    with tempfile.TemporaryDirectory(prefix="strong-nets-") as td:
        work = Path(td)
        with zipfile.ZipFile(io.BytesIO(data)) as arc:
            arc.extractall(work)
        if args.check:
            for script in sorted((work / "anc").glob("*.py")):
                subprocess.run([sys.executable, "-E", "-B", script.name],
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
