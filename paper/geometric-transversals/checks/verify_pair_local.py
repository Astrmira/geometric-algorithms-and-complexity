"""核对十五点独立扰动加任意新点的证书，以及十二点无菱形图的局部上界。"""

import argparse
from itertools import combinations, product
import subprocess
import sys
import tempfile

from pair_engine import Tools, options, require


def eight_join(left, right):
    """八点稠密图使用四个二元邻接列表独立枚举，只采纳必要条件。"""
    def put(g, x, y):
        g[x].add(y)
        g[y].add(x)

    def rows(g):
        return [sum(1 << j for j in row) for row in g]

    def guards(g):
        forced, required = {}, {}
        full = set()
        for i, j in combinations(range(8), 2):
            common = g[i] & g[j]
            totals = [len(g[k] & common) for k in common]
            if (len(common) > 5 or max(totals, default=0) > 1 or
                    (len(common) == 5 and sum(totals) > 2)):
                return False
            if j not in g[i]:
                continue
            if any(totals):
                return False
            pair = frozenset((i, j))
            completions = frozenset(k for k in range(8) if k not in pair and len(g[k] & common) >= 2)
            forced[pair] = completions
            if len(completions) > 3:
                return False
            if len(completions) == 3:
                if any(g[t] & completions for t in completions) or completions in full:
                    return False
                full.add(completions)
            if len(completions) == 2 and any(g[t] & completions for t in completions):
                for a, b in ((completions, pair), (pair, completions)):
                    if required.setdefault(a, b) != b:
                        return False
        return all(forced[a] <= b for a, b in required.items())

    def edges(g, part):
        return sum(len(g[k] & part) for k in part) // 2

    out = []
    for neighbors in product(combinations(range(4), 2), repeat=4):
        g = [set() for _ in range(8)]
        for offset, mask in ((0, left), (4, right)):
            for k, (i, j) in enumerate(combinations(range(4), 2)):
                if mask >> k & 1:
                    put(g, i + offset, j + offset)
        for j, pair in enumerate(neighbors):
            for i in pair:
                put(g, i, j + 4)
        if left == right and any(len(g[i] & set(range(4, 8))) != 2 for i in range(4)):
            continue
        if not guards(g):
            continue
        if right != left and any(edges(g, set(part)) == 5 and edges(g, set(range(8)) - set(part)) == 5
                                 for part in combinations(range(8), 4)):
            continue
        mask = sum(1 << (4*i+j) for j, pair in enumerate(neighbors) for i in pair)
        out.append((mask, rows(g)))
    return sorted(out)


def main():
    args = options(argparse.ArgumentParser(description=__doc__))
    with tempfile.TemporaryDirectory() as folder:
        t = Tools(folder, args.cxx, args.msvc)
        name = "fixed-fifteen-explicit-radius/"
        for file in ("check.py", "pre.py"):
            t.copy(name + file, file)
        proof = subprocess.check_output(
            [sys.executable, "-B", "check.py"], cwd=t.root, text=True, encoding="utf8"
        )
        require(proof.splitlines() == t.read(name + "CHECK.txt").splitlines(), "十五点区间核对失败")
        print("旧点独立扰动和任意第十六点的区间核对通过，958 个闭盒，38 种删点选择。")
        require(eight_join(62, 62) == [(13260, [204, 204, 59, 55, 204, 204, 179, 115])],
                "双菱形的八条跨边形状不符")
        require(eight_join(62, 30) == [
            (13260, [204, 204, 59, 55, 204, 204, 51, 51]),
            (52275, [60, 60, 203, 199, 195, 195, 60, 60])
        ] and not eight_join(62, 39), "单菱形的八条跨边形状不符")
        print("三个八点局部图的 3,888 个候选核对通过。")
        for src, dst in (("h57-radon-parity/check.py", "swaps.py"),
                         ("h57-four-packing-generic-obstruction/CHECK.txt", "graphs.txt")):
            t.copy(src, dst)
        swaps = subprocess.check_output(
            [sys.executable, "-B", "swaps.py", "graphs.txt"], cwd=t.root, text=True, encoding="utf8"
        )
        require(swaps.splitlines() == t.read("h57-radon-parity/CHECK.txt").splitlines(), "定向矛盾复算不符")
        print("七次换点定向矛盾和五个标号图的符号传播核对通过。")
        name = "diamondfree-31/"
        t.build("diamond", t.read(name + "check.cpp"))
        output, err = t.run("diamond")
        require(not err and output.decode().splitlines() == t.read(name + "CHECK.txt").splitlines(),
                "无菱形图枚举与归档不符")
        print("十二点无菱形图的 667,484 个候选全部排除。")


if __name__ == "__main__":
    main()
