"""Package the local Lean modules imported by one preprint's audit file."""
from pathlib import Path
import re

HERE = Path(__file__).resolve().parent
LEAN = HERE.parent / "lean"
ROOTS = {"EpsNets3D": LEAN, "EpsNetsAnalysis": LEAN / "analysis"}


def collect_lean(checks: Path) -> dict[str, bytes]:
    def add(name: str, path: Path) -> str:
        text = path.read_text(encoding="utf-8")
        files["anc/lean/" + name] = text.encode()
        return text

    files = {"anc/lean-audit.txt": checks.with_name("lean-audit.txt").read_text(encoding="utf-8").encode()}
    for folder in ROOTS.values():
        for name in ("lakefile.toml", "lake-manifest.json", "lean-toolchain"):
            path = folder / name
            add(path.relative_to(LEAN).as_posix(), path)
    add("analysis/replay.py", HERE / "replay.py")
    audit = add("analysis/Checks.lean", checks)
    pending = [audit]
    seen = set()
    mathlib = set()
    while pending:
        for line in pending.pop().splitlines():
            match = re.fullmatch(r"(?:(?:public|private|meta)\s+)*import\s+(.+)",
                                 line.partition("--")[0].strip())
            if not match:
                continue
            name = match[1].strip()
            if not re.fullmatch(r"\w+(?:\.\w+)*", name):
                raise ValueError(f"Check import syntax: {line}")
            root = name.partition(".")[0]
            if root == "Mathlib":
                mathlib.add(name)
            elif name not in seen:
                seen.add(name)
                path = ROOTS[root].joinpath(*name.split(".")).with_suffix(".lean")
                pending.append(add(path.relative_to(LEAN).as_posix(), path))

    # Lake builds the selected imports, not the repository-wide umbrella module.
    entry = [line for line in audit.splitlines() if line.startswith("public import ")]
    if not entry or not mathlib:
        raise ValueError("Missing Lean entry points or Mathlib imports.")
    files["anc/lean/analysis/EpsNetsAnalysis.lean"] = (
        "module\n\n" + "\n".join(entry) + "\n").encode()
    files["anc/lean/analysis/mathlib-imports.txt"] = (
        "\n".join(sorted(mathlib)) + "\n").encode()
    return files
