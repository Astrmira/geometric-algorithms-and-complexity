"""三低第四档的统一剪枝账本。默认核验每个同构类，完整重算另用 --enumerate。"""

import argparse
import subprocess
import sys
import tempfile
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

from followup_sources import load, require
from pair_engine import Tools, options, replace
from verify_followup import graph_replay

DIRECTORY = "h52-q36-e32-d3fourth-through-5417/"
PRIOR = "h52-q36-e32-d4third-complete/"
BASE = "h52-q36-e32-degree4-at-most4/"
LEDGER = Path(__file__).with_name("pair-shards.txt")


def parse(lines):
    records = {}
    i = 0
    while i < len(lines):
        row = list(map(int, lines[i].split()))
        require(len(row) == 12 and min(row) >= 0 and row[-2] == row[-1], row)
        labels = lines[i + 1:i + 1 + row[-1]]
        require(len(labels) == row[-1] and row[0] not in records, row)
        records[row[0]] = (row, labels)
        i += 1 + len(labels)
    return records


def original(data, folder=DIRECTORY):
    def source(key):
        return data["c5-" + folder + key + ".txt"].decode("ascii").splitlines()

    labels = source("LABELS")
    lines = []
    i = 0
    for line in source("COUNTS"):
        j = i + int(line.split()[-1])
        lines.append(line)
        lines.extend(labels[i:j])
        i = j
    require(i == len(labels), "归档分段与图个数不一致")
    return parse(lines)


def compare(data, corrected):
    prior = original(data)
    require(list(prior) == list(corrected) and len(prior) == 87, "分段数或顺序不符")
    changed = []
    for key, (record, graphs) in corrected.items():
        old, labels = prior[key]
        require(record[:6] == old[:6] and 0 < key <= record[1], record)
        require(all(x <= y for x, y in zip(record, old)), key)
        require(set(graphs) <= set(labels), key)
        if (record, graphs) != (old, labels):
            changed.append(key)
    rows = [g for _, block in corrected.values() for g in block]
    require(changed == [2217, *range(2297, 2818, 40), 2897], "存在未说明的分段计数差异")
    losses = {key: len(prior[key][1]) - len(corrected[key][1]) for key in changed}
    require({k: v for k, v in losses.items() if v} == {2377: 1, 2457: 2}, losses)
    require(len(rows) == 115, "统一剪枝后标号图的总数不符")
    print("已对照 87 个分段，差异段数", len(changed), "统一剪枝后的标号图数", len(rows))
    graph_replay(data)
    graph_replay(data, rows)
    return changed


def core_program(t, folder):
    for name in ("profiles.hpp", "forceclos.hpp", "cycle.hpp"):
        t.copy(PRIOR + name, name)
    t.copy(PRIOR + "profiles.py", "profiles.py")
    profile = subprocess.check_output(
        [sys.executable, "-I", "-B", "profiles.py"], cwd=t.root)
    require(profile.splitlines() == (t.root / "profiles.hpp").read_bytes().splitlines(),
            "五个外点的接触模式复算不符")
    t.build("core", t.read(BASE + "r28.cpp"))
    cores, _ = t.run("core")
    require(len(cores.splitlines()) == 15896, "十一点核心数不符")
    program = t.read(folder + "enum.cpp")
    t.build("shard", program)
    return cores, program


def regenerate(t, args, keys, corrected, folder=DIRECTORY):
    cores, program = core_program(t, folder)
    reference = original(t.source, folder)
    if getattr(args, "explain", False):
        # 只清空初始稳定子，保留外点双胞胎次序及全部几何和图论筛选。
        t.build("raw", replace(program, ("  auto_init();",
                                         "  auto_init(); stabilizer[0].clear();")))

    def one(key):
        expected = corrected[key]
        lo, hi = expected[0][:2]

        def run(tool, target):
            out, log = t.run(tool, lo, hi, stdin=cores)
            found = (list(map(int, log[-1].split())), out.decode("ascii").splitlines())
            require(found == target, ("枚举结果不符", tool, lo, hi, found[0], target[0]))
        run("shard", expected)
        if getattr(args, "explain", False) and reference[key] != expected:
            run("raw", reference[key])
        print("分段核验通过", lo, hi, flush=True)

    with ThreadPoolExecutor(max_workers=args.jobs) as pool:
        list(pool.map(one, keys))


def eliminate(t, corrected, canonical=None):
    t.post(export=True)
    labels = b"".join((g + "\n").encode("ascii") for _, block in corrected.values() for g in block)
    rows, summary = t.run("post", stdin=labels)
    classes = rows if canonical is None else canonical
    forced, log = t.run("export", stdin=classes)
    cells, _ = t.run("cell", stdin=classes)
    for name, body in (("classes", classes), ("forced", forced), ("cells", cells)):
        (t.root / name).write_bytes(body)
    end = subprocess.check_output([sys.executable, "-I", "-B", "split.py",
                                   "classes", "forced", "cells"], cwd=t.root)
    require(len(summary) == len(log) == 1, "终端统计行数不符")
    require(summary[0].split()[0] == str(len(labels.splitlines())), summary)
    return rows.decode("ascii").splitlines(), [
        s.strip() for s in summary + log + end.decode().splitlines()]


def terminal(t, corrected):
    def packet(key):
        return t.source["c5-" + DIRECTORY + key + ".txt"]

    rows, reports = eliminate(t, corrected, packet("CLASSES"))
    # 两个枚举次序的代表可以不同，检验新代表和完整类表的双向覆盖。
    graph_replay(t.source, rows)
    require(len(rows) == 67 and reports[0].split() == "115 67 67 67 67 0".split(), reports[0])
    receipt = packet("RECEIPT").decode().splitlines()
    require(reports[1:] ==
            [s.strip() for s in receipt[1:]], "67 个同构类的逐类排除记录不符")
    print("重算终端筛选，全部 67 个同构类均被排除。")


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--terminal", action="store_true", help="重编译并检查全部终端结论")
    parser.add_argument("--enumerate", action="store_true", help="从核心开始重算全部分段，耗时较长")
    parser.add_argument("--explain", action="store_true", help="仅重算差异段，同时停用核心对称剪枝作对照")
    parser.add_argument("--start", type=int, help="只重算指定起点的分段")
    parser.add_argument("--jobs", type=int, default=2, help="并行分段数")
    args = options(parser)
    require(args.jobs >= 1, "并行数须为正")
    records = parse(LEDGER.read_text("ascii").splitlines())
    changes = compare(load(), records)
    if not (args.enumerate or args.terminal or args.explain or args.start):
        return
    with tempfile.TemporaryDirectory() as directory:
        t = Tools(directory, args.cxx, args.msvc)
        if args.enumerate or args.explain or args.start:
            keys = list(records) if args.enumerate else changes
            if args.start is not None:
                require(args.start in records, "分段起点不存在")
                keys = [args.start]
            regenerate(t, args, keys, records)
        if args.terminal:
            terminal(t, records)


if __name__ == "__main__":
    main()
