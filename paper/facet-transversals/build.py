"""Build the signed preprint and its self-contained arXiv source archive."""
from __future__ import annotations

import argparse
import io
import json
import os
from pathlib import Path
import re
import subprocess
import tempfile
import zipfile

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[1]
NAME = "facet-transversals-arxiv.zip"


def source(path: Path) -> bytes:
    return path.read_text(encoding="utf-8").encode("utf-8")


def companion() -> dict[str, bytes]:
    """Include only the transitive closure of the two audited results."""
    files = {
        "anc/README.md": source(HERE / "supplement.md"),
        "anc/branch_tetrahedra.py": source(ROOT / "experiments/three_point_balls/branch_tetrahedra.py"),
    }
    for sub, lib, module in (
        ("lean", "EpsNets3D", "ContinuousRanges"),
        ("lean/analysis", "EpsNetsAnalysis", "BranchInscribed"),
    ):
        for name in ("lakefile.toml", "lake-manifest.json", "lean-toolchain"):
            files[f"anc/{sub}/{name}"] = source(ROOT / sub / name)
        files[f"anc/{sub}/{lib}.lean"] = f"import {lib}.{module}\n".encode()
    pending = ["lean/analysis/checks/BranchTetrahedra.lean"]
    while pending:
        path = pending.pop()
        if "anc/" + path in files:
            continue
        buf = source(ROOT / path)
        files["anc/" + path] = buf
        for mod in re.findall(r"(?m)^(?:public )?import (EpsNets\w*\.[\w.]+)", buf.decode()):
            parent = "lean/" if mod.startswith("EpsNets3D.") else "lean/analysis/"
            pending.append(parent + mod.replace(".", "/") + ".lean")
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


def compile_paper(folder: Path, name: str) -> bytes:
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
    return (folder / f"{name}-{index}.pdf").read_bytes()


def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--archive-only", action="store_true", help="skip the local PDF build")
    args = parser.parse_args()
    data = package()
    with tempfile.TemporaryDirectory(prefix="facet-transversals-") as td:
        work = Path(td)
        with zipfile.ZipFile(io.BytesIO(data)) as arc:
            arc.extractall(work)
        if not args.archive_only:
            named = compile_paper(work, "main")
            (HERE / "main.pdf").write_bytes(named)
    (HERE / NAME).write_bytes(data)
    print(f"Built {NAME} ({len(data)} bytes).")


if __name__ == "__main__":
    main()
