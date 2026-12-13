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

NAME = "navigation-lp-arxiv.zip"


def source(path: Path) -> bytes:
    return path.read_text(encoding="utf-8").encode("utf-8")


def companion() -> dict[str, bytes]:
    """Collect only the navigation examples, with their standard-library helpers."""
    exp = ROOT / "experiments"
    audit = source(exp / "three_point_balls/audit_interval_laws.py").decode()
    table = '''"""Exact checks of the two-word interval table and its navigation core."""
from fractions import Fraction as Q
from itertools import product
from math import ceil


''' + audit[audit.index("def rows("):audit.index('if __name__ == "__main__":')]
    table += '''if __name__ == "__main__":
    for mask in range(16):
        reset(mask, rows(mask)[2])
    print(f"{16*256} reset states, {navigation()} navigation signs")
'''

    # Import only the grid predicates used by this example.
    helpers = source(exp / "verify_navigation_sectors.py").decode()

    def section(first: str, after: str) -> str:
        return helpers[helpers.index("def " + first + "("):
                       helpers.index("def " + after + "(")].rstrip()

    blocks = source(exp / "verify_navigation_blocks.py").decode()
    blocks = '"""Exact checks of multiplicities and tangent-space placement."""\n' + blocks.split("\n", 1)[1]
    imports = "from verify_navigation_sectors import dot, match, octal, rectangles, require"
    if blocks.count(imports) != 1:
        raise ValueError("Check the dependencies of the block example.")
    blocks = blocks.replace(imports, "\n" + "\n\n\n".join((
        section("require", "rot"), section("octal", "angular"),
        section("rectangles", "scaled"))))
    return {
        "anc/README.md": source(HERE / "supplement.md"),
        **collect_lean(HERE / "Checks.lean"),
        "anc/seven_sites.py": source(HERE / "seven_sites.py"),
        "anc/interval_core.py": table.encode(),
        "anc/tangent_blocks.py": blocks.encode(),
    }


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
    with tempfile.TemporaryDirectory(prefix="navigation-") as td:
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
