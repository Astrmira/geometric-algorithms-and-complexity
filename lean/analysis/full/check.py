"""使用本库的 Lean 和 Mathlib，从固定版本的四色定理源码重新核验第十七章。"""

import argparse
from concurrent.futures import FIRST_COMPLETED, ThreadPoolExecutor, wait
from io import BytesIO
import os
from pathlib import Path
import re
import subprocess
import sys
import tarfile
from tempfile import TemporaryDirectory

HERE = Path(__file__).resolve().parent
BASE = HERE.parent
PIN = "20fa34599f5189dd569d96dd22f306c94ab1c446"
URL = "https://github.com/RBarish-UTokyo/FourColorTheorem-Lean4.git"
ALLOWED = {"propext", "Classical.choice", "Quot.sound"}


def read(*args, cwd=BASE):
    return subprocess.check_output(args, cwd=cwd, encoding="utf-8").strip()


def unpack(source, dest):
    # 只读指定提交里的 Lean 文件。工作树中的改动和外部编译缓存均不参与。
    if source is None:
        source = BASE / ".lake" / "fourcolor.git"
        if not source.exists():
            subprocess.run(["git", "init", "--bare", str(source)], check=True)
        if subprocess.run(["git", "cat-file", "-e", PIN + "^{commit}"], cwd=source,
                          stderr=subprocess.DEVNULL).returncode:
            subprocess.run(["git", "fetch", "--depth=1", URL, PIN], cwd=source, check=True)
    if read("git", "rev-parse", "--verify", PIN + "^{commit}", cwd=source) != PIN:
        raise RuntimeError("找不到固定的四色定理提交")
    stream = subprocess.check_output(["git", "archive", "--format=tar", PIN, "FourColor"],
                                     cwd=source)
    with tarfile.open(fileobj=BytesIO(stream), mode="r:") as data:
        for entry in data:
            if entry.isfile() and re.fullmatch(r"FourColor/(?:\w+/)*\w+\.lean", entry.name):
                path = dest / entry.name
                path.parent.mkdir(parents=True, exist_ok=True)
                path.write_bytes(data.extractfile(entry).read())


def build(root, jobs, lean, lib, env, logs):
    graph = {}

    def visit(module):
        if module in graph:
            return
        path = root / Path(*module.split(".")).with_suffix(".lean")
        graph[module] = set(re.findall(r"^import (FourColor(?:\.\w+)+)",
                                       path.read_text(encoding="utf-8"), re.M))
        for dep in graph[module]:
            visit(dep)

    visit("FourColor.FourColorThm")
    count = sum(bool(re.fullmatch(r"FourColor\.Reducibility\.Cf\d+", m)) for m in graph)
    if count != 633:
        raise RuntimeError(f"应有 633 个构型，实际找到 {count} 个")
    print(f"开始核验 {len(graph)} 个外部模块，含 {count} 个可约构型", flush=True)

    def compile_module(name):
        rel = Path(*name.split("."))
        out = lib / rel.with_suffix(".olean")
        out.parent.mkdir(parents=True, exist_ok=True)
        log = logs / (name + ".log")
        with log.open("wb") as f:
            result = subprocess.run([lean, "-DautoImplicit=false", "-Dpp.unicode.fun=true",
                                     "-o", out, rel.with_suffix(".lean")], cwd=root, env=env,
                                    stdout=f, stderr=subprocess.STDOUT)
        if result.returncode:
            raise RuntimeError(f"{name} 编译失败，请检查 {log}")

    remain, done, running = set(graph), set(), {}
    with ThreadPoolExecutor(max_workers=jobs) as pool:
        while remain or running:
            ready = sorted((n for n in remain if graph[n] <= done),
                           key=lambda n: ("Reducibility.Cf" in n, "Engine" not in n, n))
            for n in ready[:jobs - len(running)]:
                remain.remove(n)
                running[pool.submit(compile_module, n)] = n
            if not running:
                raise RuntimeError("外部依赖图存在未消去的循环")
            for task in wait(running, return_when=FIRST_COMPLETED).done:
                task.result()
                done.add(running.pop(task))
                if len(done) % 20 == 0 or len(done) == len(graph):
                    print(f"已核验 {len(done)}/{len(graph)} 个外部模块", flush=True)


def audit(lean, lib, env):
    subprocess.run([lean, "-o", lib / "Maps.olean", "Maps.lean"], cwd=HERE, env=env, check=True)
    result = subprocess.run([lean, "Proof.lean"], cwd=HERE, env=env, stdout=subprocess.PIPE,
                            stderr=subprocess.STDOUT, encoding="utf-8")
    print(result.stdout)
    result.check_returncode()
    queries = re.findall(r"^#print axioms (\S+)", (HERE / "Proof.lean").read_text("utf-8"), re.M)
    reports = re.findall(r"^'([^'\n]+)'\s+(?:depends on axioms:\s*\[([^\]]*)\]"
                         r"|does not depend on any axioms)", result.stdout, re.M)
    if not queries or sorted(queries) != sorted(name for name, _ in reports):
        raise RuntimeError("公理报告与入口清单不一致")
    for name, raw in reports:
        extra = {s.strip() for s in raw.split(",") if s.strip()} - ALLOWED
        if extra:
            raise RuntimeError(f"{name} 使用未许可的公理 {extra}")
    print(f"四色定理及第十七章的 {len(reports)} 项公理核验通过")


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--source", type=Path, help="已含固定提交的本地 Git 仓库，可离线使用")
    parser.add_argument("--jobs", type=int, default=3, help="并发执行的 Lean 进程数")
    args = parser.parse_args()
    if args.jobs < 1:
        parser.error("并发数必须为正数")
    if "version 4.36.0," not in read("lean", "--version"):
        raise RuntimeError("需要 Lean 4.36.0")
    lean = Path(read("lean", "--print-prefix")) / "bin" / ("lean.exe" if os.name == "nt" else "lean")
    subprocess.run(["lake", "build", "EpsNetsAnalysis.Transversals.Proof17.Halfspaces",
                    "Mathlib.Data.Nat.Bitwise", "Mathlib.Data.List.GetD"], cwd=BASE, check=True)
    paths = read("lake", "env", sys.executable, "-c", "import os;print(os.environ['LEAN_PATH'])")
    deps = [(BASE / p).resolve() for p in paths.split(os.pathsep) if p]
    logs = BASE / ".lake" / "build" / "fourcolor-logs"
    logs.mkdir(parents=True, exist_ok=True)
    with TemporaryDirectory(prefix="fourcolor-") as temp:
        root = Path(temp)
        unpack(args.source, root)
        lib = root / "lib"
        env = dict(os.environ, LEAN_NUM_THREADS="1",
                   LEAN_PATH=os.pathsep.join(map(str, [lib, *deps])))
        build(root, args.jobs, lean, lib, env, logs)
        audit(lean, lib, env)


if __name__ == "__main__":
    main()
