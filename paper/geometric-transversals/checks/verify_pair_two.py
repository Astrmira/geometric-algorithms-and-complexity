"""检查十一点核心中恰有两个四度点的分段账本、同构类与逐类排除记录。"""

import argparse
import re
import tempfile
from collections import Counter
from pathlib import Path

from followup_sources import load, require
from pair_engine import Tools, options
from verify_followup import graph_catalogue
from verify_pair_shards import eliminate, original, parse, regenerate

DIRECTORY = "h52-q36-e32-d2-through-4320/"
LEDGER = Path(__file__).with_name("pair-two.txt")
RESULTS = Path(__file__).with_name("pair-two-classes.txt")


def compare(data, records):
    prior = original(data, DIRECTORY)
    require(len(prior) == 110 and list(records.items())[:110] == list(prior.items()),
            "前 4320 个核心的计数或标号图与原始归档不符")
    previous = 0
    labels = []
    for key, (row, graphs) in records.items():
        a, b = row[:2]
        require(a == key == previous + 1 and a <= b, ("缺段或重复", key, previous))
        labels.extend(graphs)
        previous = b
    require(previous == 6111 and len(records) == 155, ("分段范围不完整", previous))
    require(len(labels) == 106 and sum(len(v[1]) for v in prior.values()) == 92,
            "标号图总数或前缀计数不符")
    require(data["c5-" + DIRECTORY + "enum.cpp"] ==
            data["c5-h52-q36-e32-d2-through-1840/enum.cpp"], "两份核心枚举程序不一致")
    return labels


def catalogue(labels, rows, receipt):
    graph_catalogue(labels, rows, "两个四度点")
    n = len(rows)
    require(len(receipt) == 2 + 2 * n, "逐类排除记录长度不符")
    for count, line in zip([len(labels), n], receipt):
        require(list(map(int, line.split())) == [count, n, n, n, n, 0], line)
    counts = Counter()
    for index in range(n):
        marker, verdict = receipt[2 + 2 * index:4 + 2 * index]
        require(marker == f"graph {index}", marker)
        require(re.fullmatch(r"- (cell|gf|overload|\('empty', [0-9]+\))", verdict), verdict)
        category = verdict[2:]
        if category.startswith("("):
            mask = int(category.split(", ")[1][:-1])
            require(0 < mask < 65536 and mask.bit_count() == 5, verdict)
            category = "空五点集"
        counts[category] += 1
    values = tuple(counts[k] for k in ("cell", "空五点集", "gf", "overload"))
    require((len(labels), n, values) == (106, 62, (36, 17, 1, 8)), "终端各类计数与正文不符")
    print("标号图", len(labels), "同构类", n, "按单元、空五点集、奇偶、超载排除", values)
    return values


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--terminal", action="store_true", help="重算同构类与逐类终端检查")
    parser.add_argument("--enumerate", action="store_true", help="从头重算全部分段，耗时较长")
    parser.add_argument("--start", type=int, help="只重算指定起点的分段")
    parser.add_argument("--jobs", type=int, default=2, help="并行分段数")
    args = options(parser)
    require(args.jobs >= 1, "并行数须为正")
    records = parse(LEDGER.read_text("ascii").splitlines())
    labels = compare(load(), records)
    lines = RESULTS.read_text("ascii").splitlines()
    boundary = lines.index("")
    rows, receipt = lines[:boundary], lines[boundary+1:]
    catalogue(labels, rows, receipt)
    if args.enumerate or args.start is not None or args.terminal:
        with tempfile.TemporaryDirectory() as directory:
            t = Tools(directory, args.cxx, args.msvc)
            if args.enumerate or args.start is not None:
                keys = list(records)
                if args.start is not None:
                    require(args.start in records, "分段起点不存在")
                    keys = [args.start]
                regenerate(t, args, keys, records, DIRECTORY)
            if args.terminal:
                actual, checks = eliminate(t, records)
                require(actual == rows and checks == receipt, "终端重算与逐类账本不符")
                print("同构类代表和逐类排除记录全部复算一致。")


if __name__ == "__main__":
    main()
