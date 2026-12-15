"""在归档根目录重放有限算例，核对归档清单。不会下载依赖。"""
from __future__ import annotations

import argparse
import concurrent.futures
import csv
import hashlib
import os
from pathlib import Path, PurePosixPath
import shutil
import subprocess
import sys
import tempfile

ROOT = Path(__file__).resolve().parent
SHEET = ROOT / "paper/geometric-transversals/checks/replay.tsv"
NOTE43 = "experiments/three_point_balls/finite_scales.py"


def digest(path: Path) -> str:
    return hashlib.sha256(path.read_bytes()).hexdigest()


def require(condition, message: str):
    if not condition:
        raise ValueError(message)


def in_archive(name: str) -> Path:
    item = PurePosixPath(name)
    require(not item.is_absolute() and ".." not in item.parts and "\\" not in name,
            f"不接受越界路径 {name}")
    path = ROOT / item
    require(path.resolve().is_relative_to(ROOT) and path.is_file(), f"缺少文件 {name}")
    return path


def integrity() -> int:
    paths = set()
    for line in (ROOT / "SHA256SUMS").read_text("utf-8").splitlines():
        sha, name = line.split("  ", 1)
        require(name not in paths, f"文件清单有重复项 {name}")
        require(digest(in_archive(name)) == sha, f"文件校验失败 {name}")
        paths.add(name)
    require({NOTE43, SHEET.relative_to(ROOT).as_posix(),
             "paper/geometric-transversals/geometric-transversals.pdf",
             "lean/analysis/checks/Transversals.lean"} <= paths, "缺少必要入口")
    return len(paths)


def cases():
    rows = []
    with SHEET.open(encoding="utf-8-sig", newline="") as f:
        table = csv.reader(f, delimiter="\t")
        next(table)
        for i, (name, sha, code) in enumerate(table, 1):
            require(code == "0", f"原始记录未通过 {name}")
            require(digest(in_archive(name)) == sha, f"程序版本不匹配 {name}")
            rows.append((f"E{i:02}", name))
    require(len(rows) == 31 and len({n for _, n in rows}) == 31, "原复算清单需含 31 个不同程序")
    rows.append(("N43", NOTE43))
    return rows


def execute(pair, out):
    key, name = pair
    path = in_archive(name)
    commands = []
    with tempfile.TemporaryDirectory(prefix="gac-test-") as work:
        if path.suffix == ".py":
            commands.append([sys.executable, "-X", "utf8", "-B", str(path)])
        elif path.suffix == ".cpp":
            exe = str(Path(work) / ("run.exe" if os.name == "nt" else "run"))
            cpp = os.environ.get("CXX") or shutil.which("c++") or shutil.which("g++") or shutil.which("clang++") or shutil.which("cl")
            if not cpp:
                raise RuntimeError("请设置 CXX 为 C++20 编译器的路径，或在开发者命令提示符内运行。")
            if Path(cpp).stem.lower() == "cl":
                commands.append([cpp, "/nologo", "/EHsc", "/std:c++20", "/utf-8", "/O2",
                                 str(path), "/Fe:" + exe])
            else:
                commands.append([cpp, "-std=c++20", "-O2", str(path), "-o", exe])
            commands.append([exe])
        else:
            raise ValueError(f"未知程序类型 {name}")
        logs = []
        for cmd in commands:
            job = subprocess.run(cmd, cwd=path.parent if path.suffix == ".py" else work,
                                 stdout=subprocess.PIPE, stderr=subprocess.STDOUT, check=False)
            logs.append(job.stdout)
            if job.returncode:
                break
        if out:
            (out / f"{key}.log").write_bytes(b"".join(logs))
        if job.returncode:
            print(f"{key} 运行失败，退出码 {job.returncode}。", file=sys.stderr)
            print(logs[-1].decode("utf-8", "replace")[-1200:], file=sys.stderr)
        else:
            print(f"{key} 通过  {name}", flush=True)
        return job.returncode == 0


def main():
    cli = argparse.ArgumentParser(description=__doc__)
    cli.add_argument("--hashes", action="store_true", help="逐项核对 SHA256SUMS")
    cli.add_argument("--list", action="store_true", help="列出程序编号与原始路径")
    cli.add_argument("--run", nargs="+", help="运行编号，例如 E01 N43，或 python、cpp、all")
    cli.add_argument("--jobs", type=int, default=1, help="同时运行的程序个数，默认串行")
    cli.add_argument("--logs", type=Path, help="另存每个程序的原始输出，目录须在解包目录之外")
    args = cli.parse_args()
    if args.hashes or not (args.list or args.run):
        print(f"已核对清单内 {integrity()} 个文件。")
    items = cases()
    if args.list:
        for key, name in items:
            print(key, name)
    if not args.run:
        return
    require(args.jobs >= 1, "并行数应为正整数")
    ids = {key for key, _ in items}
    wanted = set()
    for word in args.run:
        if word.lower() == "all":
            wanted.update(ids)
        elif word.lower() in ("python", "cpp"):
            ext = ".py" if word.lower() == "python" else ".cpp"
            wanted.update(key for key, name in items if name.endswith(ext))
        else:
            require(word.upper() in ids, f"未知编号 {word}")
            wanted.add(word.upper())
    if args.logs:
        require(not args.logs.resolve().is_relative_to(ROOT), "请在归档外指定日志目录")
        args.logs.mkdir(exist_ok=True, parents=True)
    chosen = [item for item in items if item[0] in wanted]
    with concurrent.futures.ThreadPoolExecutor(args.jobs) as pool:
        ok = sum(pool.map(lambda x: execute(x, args.logs), chosen))
    print(f"程序核验结束，共 {len(chosen)} 项，通过 {ok} 项。")
    if ok != len(chosen):
        raise SystemExit(1)


if __name__ == "__main__":
    main()
