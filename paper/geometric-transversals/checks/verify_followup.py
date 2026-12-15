"""复算专著后续研究的固定版本。从经过摘要校验的原始文件包直接重放。"""

import argparse
import hashlib
import subprocess
import sys
from collections import Counter, defaultdict
from concurrent.futures import ThreadPoolExecutor
from itertools import combinations
from pathlib import Path, PurePosixPath
from tempfile import TemporaryDirectory

from followup_sources import changed, load, require
from pair_engine import Tools, options, replace

CUSTOM = {
    "algebraic-rate-check.py": "ALGEBRAIC-CHECK.txt",
    "critical-rate-check.py": "RATE-CHECK.txt",
    "endpoint-speed-check.py": "SPEED-CHECK.txt",
    "parametric-degree-check.py": "PARAMETRIC-CHECK.txt",
    "palette-check.py": "PALETTE-CHECK.txt",
    "row-projection.py": "ROW-CHECK.txt",
    "sparse-check.py": "SPARSE-CHECK.txt",
    "diameter.py": "DIAMETER-CHECK.txt",
    "fixed_form.py": "FIXED-CHECK.txt",
    "zero_types.py": "ZERO-CHECK.txt",
    "rotating_bands.py": "BANDS-CHECK.txt",
    "directional.py": "DIRECTIONAL-CHECK.txt",
    "factors.py": "FACTOR-CHECK.txt",
    "flat_contact.py": "FLAT-CHECK.txt",
    "guarded_scroll.py": "GUARDED-CHECK.txt",
    "fixed_kernel.py": "KERNEL-CHECK.txt",
    "quadratic_scroll.py": "QUADRATIC-CHECK.txt",
    "rank_one_normal.py": "RANK-ONE-CHECK.txt",
    "rotating_circle.py": "ROTATING-CHECK.txt",
    "scroll.py": "SCROLL-CHECK.txt",
    "secants.py": "SECANTS-CHECK.txt",
    "fixed_power_three.py": "THREE-CHECK.txt",
    "rotating_trichotomy.py": "TRICHOTOMY-CHECK.txt",
    "uniform_gap.py": "UNIFORM-GAP-CHECK.txt",
    "budgets.py": "BUDGET-CHECK.txt",
    "radix.py": "RADIX.txt",
    "check_supports.py": "CHECK_SUPPORTS.txt",
    "endpoint-check.py": "ENDPOINT-CHECK.txt",
    "endpoint-transfer-check.py": "DICHOTOMY-CHECK.txt",
    "endpoint-dyadic-check.py": "DYADIC-CHECK.txt",
}


def manifests(data):
    count = 0
    for name, blob in data.items():
        if "SHA256SUMS" not in name:
            continue
        for line in blob.decode().splitlines():
            if not line.strip() or line.startswith("#"):
                continue
            key, tail = line.split(maxsplit=1)
            path = str(PurePosixPath(name).parent / tail.strip().lstrip("*"))
            require(hashlib.sha256(data[path]).hexdigest() == key, path)
            count += 1
    require(count == 1089, "校验清单项数异常")
    print(f"锁定 {len(data)} 个文件，复核 {count} 个清单项。", flush=True)


def controls(data, jobs):
    groups = defaultdict(list)
    for name in sorted(data):
        if not name.endswith(".py") or name.startswith(("c5-", "c6-p7-all-balanced-repartitions/")):
            continue
        p = PurePosixPath(name)
        target = CUSTOM.get(p.name, "CHECK.txt")
        groups[(str(p.parent), target)].append(p.name)

    def one(task):
        (folder, target), files = task
        with TemporaryDirectory(prefix="transversals-") as tmp:
            for name, blob in data.items():
                p = PurePosixPath(name)
                if str(p.parent) == folder:
                    (Path(tmp) / p.name).write_bytes(blob)
            result = b""
            for filename in files:
                argv = [filename]
                if folder == "c2-robust-darboux-rank" and filename in ("fixed_form.py", "diameter.py"):
                    # 两个程序从同一份已校验的临时目录导入公共计算函数。
                    argv = ["-c", "import sys,runpy\nsys.path.insert(0,'.')\n"
                            "runpy.run_path(sys.argv[1],run_name='__main__')", filename]
                run = subprocess.run(
                    [sys.executable, "-I", "-B", "-X", "utf8", *argv],
                    cwd=tmp, capture_output=True, timeout=1200
                )
                require(run.returncode == 0, (folder, filename, run.stderr[-500:]))
                result += run.stdout.replace(b"\r\n", b"\n")
        expected = data.get(folder + "/" + target)
        if expected is not None:
            require(result == expected.replace(b"\r\n", b"\n"), (folder, files, result[-140:]))
        else:
            require(folder in {"c6-p7-full-layout-44", "c6-p7-robust-pair-cover-44"}, folder)
        return len(files), int(expected is not None)

    with ThreadPoolExecutor(max_workers=jobs) as pool:
        counts = list(pool.map(one, groups.items()))
    print(f"复算通过 {sum(x for x, _ in counts)} 个程序，比对 {sum(y for _, y in counts)} 份标准输出。", flush=True)


def graph_catalogue(label_rows, class_rows, folder):
    import networkx as nx

    def graph(row):
        tag, *masks = row.split()
        require(tag == "SURVIVOR" and len(masks) == 16, row)
        a = list(map(int, masks))
        require(all(0 <= v < 65536 and not (v >> i & 1) for i, v in enumerate(a)), row)
        g = nx.Graph()
        g.add_nodes_from(range(16))
        for u, v in combinations(range(16), 2):
            require((a[u] >> v & 1) == (a[v] >> u & 1), row)
            if a[u] >> v & 1:
                g.add_edge(u, v)
        return g

    def signature(g):
        return tuple(sorted((g.degree(x), tuple(sorted(g.degree(y) for y in g[x]))) for x in g))

    labels = [graph(row) for row in label_rows]
    classes = [graph(row) for row in class_rows]
    catalogue = defaultdict(list)
    for g in classes:
        bucket = catalogue[signature(g)]
        require(not any(nx.is_isomorphic(g, z) for z in bucket), folder)
        bucket.append(g)
    seen = set()
    for g in labels:
        matches = [h for h in catalogue[signature(g)] if nx.is_isomorphic(g, h)]
        require(len(matches) == 1, folder)
        seen.add(id(matches[0]))
    require(len(seen) == len(classes), folder)


def graph_replay(data, corrected=None):
    # 每个标号图恰属于一个同构类，每一类至少有一个原像。
    for name, lo, hi, size, outcomes in (
        ("d3third-prefix79", 107, 1936, 28, (9, 6, 1, 4)),
        ("d3fourth-through-5417", 1937, 5417, 118, (33, 23, 2, 9)),
        ("d2-through-4320", 1, 4320, 92, (33, 16, 1, 7)),
    ):
        folder = "c5-h52-q36-e32-" + name + "/"

        def rows(file):
            return data[folder + file + ".txt"].decode().splitlines()

        intervals = [list(map(int, row.split())) for row in rows("COUNTS")]
        require(intervals[0][0] == lo and intervals[-1][1] == hi, folder)
        require(all(a <= b for a, b, *_ in intervals), folder)
        require(all(a[1] + 1 == b[0] for a, b in zip(intervals, intervals[1:])), folder)
        adjusted = name == "d3fourth-through-5417" and corrected is not None
        labels = corrected if adjusted else rows("LABELS")
        classes = rows("CLASSES")
        require((adjusted or len(labels) == size) and len(classes) == sum(outcomes), folder)
        graph_catalogue(labels, classes, folder)
        counts = Counter(x[2:].split(",")[0] for x in rows("RECEIPT") if x.startswith("- "))
        require(tuple(counts[k] for k in ("cell", "('empty'", "gf", "overload")) == outcomes, folder)
        require(sum(counts.values()) == len(classes), folder)
        print(f"{name}，核心 {lo} 至 {hi}，{len(labels)} 个标号图，独立去重得到 {len(classes)} 类。")


def build_inside(folder, args, panel):
    """仅在临时副本内调整编译命令，保留输入、断言与证明检查器。"""
    if not args.msvc and args.cxx is None:
        return
    root = Path(folder)
    path = root / "check.py"
    body = path.read_text("utf-8")
    stem = "verify" if panel else "enumerate"
    src = (root / (stem + ".cpp")).read_text("utf-8")
    if not panel and args.msvc:
        src = replace(src, ("#include<bits/stdc++.h>",
                            "#include <algorithm>\n#include <cassert>\n#include <iostream>"))
    build = root / "compiler"
    build.mkdir()
    t = Tools(build, args.cxx, args.msvc)
    t.build(stem, src)
    binary = repr(str(build / (stem + ".exe")))
    if panel:
        cmd = "subprocess.run(['g++','-std=c++17','-O3',str(Path(__file__).with_name('verify.cpp')),'-o',exe],check=True)"
        body = replace(body, ("exe=d+'/verify'", "exe=" + binary), (cmd, ""))
    else:
        cmd = "run(['g++','-std=c++17','-O3','enumerate.cpp','-o',tmp+'/enum'],check=True)"
        body = replace(body, (cmd, ""), ("p=run([tmp+'/enum']", "p=run([" + binary + "]"))
    path.write_text(body, encoding="utf-8")


def sixteen_sites(data, args):
    # 只在临时目录按版本还原依赖，禁止 Python 优化模式跳过断言。
    names = ["c5-sixteen-seven-hole", "c5-pole-sign-distance", "c5-seven-hole-order-type"]
    if args.sharp_panel:
        names.append("c5-seven-hole-sharp-panel")
    with TemporaryDirectory(prefix="transversals-c5-") as tmp:
        dep = Path(tmp) / "three_point_balls"
        dep.mkdir()
        source = load()
        for filename in ("lower.py", "sign_obstruction.py"):
            (dep / filename).write_bytes(source["three_point_balls/" + filename])
        for name in names:
            folder = Path(tmp) / "frontier_followup" / name
            folder.mkdir(parents=True)
            for key, blob in data.items():
                if key.startswith(name + "/"):
                    (folder / PurePosixPath(key).name).write_bytes(blob)
            if name.endswith("sharp-panel"):
                build_inside(folder, args, True)
            p = subprocess.run([sys.executable, "-I", "-B", "-X", "utf8", "-u", "check.py"],
                               cwd=folder, capture_output=True, timeout=1800)
            require(p.returncode == 0, (name, p.stderr[-600:]))
            log = "FINAL.txt" if name.endswith("sharp-panel") else "CHECK.txt"
            require(p.stdout.splitlines() == data[name + "/" + log].splitlines(), (name, p.stdout[-400:]))
            print(f"十六点证书 {name} 与标准输出一致。", flush=True)


def partitions(data, args):
    folder = "c6-p7-all-balanced-repartitions/"
    with TemporaryDirectory(prefix="transversals-p7-") as tmp:
        for name, blob in data.items():
            if name.startswith(folder):
                (Path(tmp) / PurePosixPath(name).name).write_bytes(blob)
        build_inside(tmp, args, False)
        p = subprocess.run([sys.executable, "-I", "-B", "-X", "utf8", "check.py"],
                           cwd=tmp, capture_output=True, timeout=1200)
        require(p.returncode == 0, p.stderr[-600:])
        require(b"66512160 30133 22" in p.stdout, p.stdout[-300:])
        print("三列七元组的 66,512,160 种均衡分组与最后 22 份覆盖证书均通过。")


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--controls", action="store_true", help="运行固定快照的 161 个独立 Python 复算程序")
    parser.add_argument("--graphs", action="store_true", help="用 NetworkX 核验十六点搜索的三个图集")
    parser.add_argument("--holes", action="store_true", help="复算十六点球迹、符号表和序型排除")
    parser.add_argument("--sharp-panel", action="store_true", help="再生并核验七缺口面板，需要 python-sat 1.9.dev27 和 C++17")
    parser.add_argument("--partitions", action="store_true", help="运行需要 C++17 的均衡分组复算")
    parser.add_argument("--jobs", type=int, default=2, help="Python 复算的并发进程数")
    args = options(parser)
    require(args.jobs > 0, "并发进程数须为正")
    data = changed()
    manifests(data)
    if args.holes or args.sharp_panel:
        sixteen_sites(data, args)
    if args.graphs:
        graph_replay(data)
    if args.controls:
        controls(data, args.jobs)
    if args.partitions:
        partitions(data, args)


if __name__ == "__main__":
    main()
