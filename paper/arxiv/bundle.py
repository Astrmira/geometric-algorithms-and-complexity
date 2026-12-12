"""分篇包与分仓使用相同的文件映射。工作区快照和提交均按 UTF-8、LF 比较。"""
from __future__ import annotations

import hashlib
import re
import subprocess
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
PUB = "publications/strong-epsilon-nets-3d-balls/"
V2 = PUB + "v2/"
PAPER = "paper/focs26_3d_balls_eps_nets.tex"
ARCHIVE = "paper/arxiv/3d-balls-epsilon-nets-arxiv.zip"
MODULES = (
    "NetDefinitions BinaryGrid BinaryVC BinaryScales BinaryMargins BinaryPlanar "
    "BinaryBalls BinaryPrimal BinaryBits RationalWitness SamplePairs SampleSwaps "
    "SampleUpper TraceDimension GrowthGeometry TightBounds"
).split()


class Source:
    def __init__(self, revision: str | None):
        self.rev = (self.git("rev-parse", "--verify", revision + "^{commit}").decode().strip()
                    if revision is not None else None)

    @staticmethod
    def git(*args: str) -> bytes:
        return subprocess.check_output(["git", *args], cwd=ROOT)

    def read(self, path: str) -> bytes:
        if self.rev:
            return self.git("show", f"{self.rev}:{path}")
        return (ROOT / path).read_bytes()

    def normalized(self, path: str) -> bytes:
        return self.read(path).decode("utf-8").replace("\r\n", "\n").encode("utf-8")


def digest(files: dict[str, bytes]) -> str:
    result = hashlib.sha256()
    for name, data in sorted(files.items()):
        result.update(name.encode("utf-8") + b"\0" + hashlib.sha256(data).digest())
    return result.hexdigest()


def lean_files(source: Source) -> dict[str, bytes]:
    # 两个入口及公理审计只导入本文证明，基础模块与总工程共用同一份源码。
    paths = {
        "lean/EpsNets3D.lean": V2 + "EpsNets3D.lean",
        "lean/analysis/EpsNetsAnalysis.lean": V2 + "EpsNetsAnalysis.lean",
        "lean/analysis/checks/Axioms.lean": V2 + "Axioms.lean",
        "lean/check.ps1": V2 + "check.ps1",
        "lean/README.md": V2 + "README.md",
    }
    for base in ("lean/", "lean/analysis/"):
        for filename in ("lakefile.toml", "lake-manifest.json", "lean-toolchain"):
            paths[base + filename] = base + filename
    for key in ["lean/EpsNets3D/ContinuousRanges.lean",
                *(f"lean/analysis/EpsNetsAnalysis/{name}.lean" for name in MODULES)]:
        paths[key] = key
    files = {dest: source.normalized(path) for dest, path in paths.items()}
    # 模块清单须恰好是两个分篇入口所需的传递闭包。
    modules = {k.removeprefix("lean/").removeprefix("analysis/")[:-5].replace("/", "."): v
               for k, v in files.items() if k.endswith(".lean") and "/checks/" not in k}
    seen = set()
    todo = ["EpsNets3D", "EpsNetsAnalysis"]
    while todo:
        name = todo.pop()
        if name in seen:
            continue
        if name not in modules:
            raise ValueError(f"分篇缺少依赖模块 {name}。")
        seen.add(name)
        todo.extend(re.findall(r"(?m)^\s*(?:public\s+)?import\s+(EpsNets[\w.]+)",
                               modules[name].decode("utf-8")))
    if seen != set(modules):
        raise ValueError(f"存在未使用的模块 {sorted(set(modules) - seen)}。")
    return files
