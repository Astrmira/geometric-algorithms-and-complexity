"""核对实际书稿里的有限数据与几个可独立枚举的例题，不以有限计算替代一般证明。"""
import json
import re
from collections import Counter
from fractions import Fraction
from itertools import combinations, groupby, product
from pathlib import Path
from zipfile import ZipFile


def check(value, message):
    if not value:
        raise ValueError(message)


def small_examples():
    def cost(choices, rows):
        rows = list(map(set, rows))
        for k in range(len(choices) + 1):
            if any(all(set(s) & r for r in rows) for s in combinations(choices, k)):
                return k
        raise ValueError("例题没有可行解")

    # 一块板上的每个位置同时交给五张纸判断。
    cells = []
    for i, j in product(range(4), repeat=2):
        flags = (i == 0, i == 2, i < 2 and j < 2, j == 0, j == 2)
        cells.append("".join(x for x, ok in zip("ABCDE", flags) if ok))
    heavy = [r for r in cells if len(r) >= 2]
    check(cost("ABCDE", heavy) == 3 and all(set(r) & set("ABC") for r in heavy),
          "第一章纸片的最优值或所取见证错误")
    # 每种选择都须能用至多两格见证其余的全部纸片。
    unions = {frozenset(a + b) for a, b in product(cells + [""], repeat=2)}
    check(unions == {frozenset(q) for k in range(6) for q in combinations("ABCDE", k)},
          "第一章的两格见证没有覆盖全部 32 种选择")
    check(100 * Fraction(9, 10) ** 24 < 8, "第三章期望估计错误")

    def avoids_corner(board):
        return all(not (any((u, j) in board for u in range(i)) and
                        any((i, v) in board for v in range(j + 1, 3))) for i, j in board)

    grid = list(product(range(3), repeat=2))
    check(max(k for k in range(10) if any(avoids_corner(set(s))
                                          for s in combinations(grid, k))) == 5, "第八章网格错误")
    check(cost(range(7), [{j, (j - 1) % 7, (j + 1) % 7} for j in range(7)]) == 3,
          "第十六章正七边形覆盖错误")

    def legal_edges(width):
        sites = list(product([0, width], [0, 1]))

        def dist(p, q):
            return sum((x - y) ** 2 for x, y in zip(p, q))

        edges = list(combinations(sites, 2))
        rows = [[e for e in edges if u in e and any(dist(v, w) < dist(u, w) for v in e)]
                for u, w in product(sites, repeat=2) if u != w]
        return cost(edges, rows), len({row[0] for row in rows if len(row) == 1})

    check(legal_edges(1) == (4, 4) and legal_edges(2) == (4, 2), "第十九章正方形与矩形错误")
    triples = [{p for p in grid if h(*p) % 3 == i}
               for h in (lambda x, y: x, lambda x, y: y, lambda x, y: y-x) for i in range(3)]
    covers = [{p for p in grid if sum(p) % 3 == i} for i in range(3)]
    changed = (covers[0] - {(0, 0)}) | {(0, 1)}
    check(all(len(r & x) == 1 for r in triples for x in covers)
          and sum(len(r & changed) % 2 == 0 for r in triples) == 4, "附录的换点次数错误")
    print("纸片、奖券、网格、正七边形、图的强制边以及三份精确覆盖核对通过。")


def nested():
    def gap_counts(s):
        ends = (0,) + s + (24,)
        return sorted([j - i - 1 for i, j in zip(ends, ends[1:])], reverse=True)

    def nets(k, r):
        return [set(s) for s in combinations(range(1, 24), k) if sum(gap_counts(s)[:2]) < r]

    old, new = nets(3, 12), nets(5, 8)
    check(len(old) == 13 and len(new) == 31 and not nets(2, 12) and not nets(4, 8), "逐门槛最优解不符")
    check(not any(x <= y for x, y in product(old, new)), "嵌套反例失效")
    middle = nets(4, 10)
    check(middle and not nets(3, 10) and not any({6, 12, 18} <= y for y in middle),
          "书末第三道练习不符")
    print(f"23 点的嵌套反例通过，原门槛有 {len(old)} 个最优解，新门槛有 {len(new)} 个，均无法保留。")


def clocks(book, folder):
    original = json.loads((folder / "obstructions.json").read_text("utf8"))
    tex = (book / "results/clocks.tex").read_text("utf8")
    rows = re.findall(r"(?m)^(\d+)&([A-F]{2})&(\d+)&(\d+)&([A-F]{2})&(\d+)\\\\", tex)
    check(len(rows) == 17, "三次多项式比较表缺行")
    for col, key in [(0, "five"), (3, "six")]:
        data = original[key]
        word = data["word"]
        check(word in tex, "多项式的要求序列错误")
        for a, b in combinations(set(word), 2):
            check(len(list(groupby(x for x in word if x in (a, b)))) <= 4, "两字母投影错误")
        signs = Counter()
        for row, (i, x, y, w) in zip(rows, data["relations"]):
            t, pair, weight = row[col:col + 3]
            t, weight = int(t), int(weight)
            tick = t if key == "six" else i
            check((t, pair, weight) == (data["times"][i], chr(65+x) + chr(65+y), w)
                  and word[tick] == pair[0] and weight > 0, "正权比较表与原证书不符")
            for power in range(4):
                signs[pair[0], power] += weight * t**power
                signs[pair[1], power] -= weight * t**power
        check(not any(signs.values()), "比较的四个幂次没有同时消去")
    actual = {m[0]: list(map(int, m[1:])) for m in re.findall(
        r"(?m)^ *([A-E])&(-?\d+)&(-?\d+)&(-?\d+)&(-?\d+)", tex)}
    check([actual[x] for x in "ABCDE"] == original["five"]["polynomials"], "三次多项式系数有误")
    for t, winner in zip(range(-6, 7), original["five"]["word"]):
        scores = {x: sum(c * t**i for i, c in enumerate(row)) for x, row in actual.items()}
        check(all(scores[x] < scores[winner] for x in actual if x != winner), "格点胜者有误")
    print("第四章两组各 17 项的比较及等距取样的 13 个胜者均已核对。")


def coordinates(book, folder):
    data = (book / "results/coordinates.tex").read_text("utf8")
    sites = re.findall(r"(?m)^\$([ABC]_[0-6])\$&(-?\d+)&(-?\d+)&(-?\d+)\\\\", data)
    labels = [x[0] for x in sites]
    points = [list(map(int, x[1:])) for x in sites]
    balls = [list(map(int, x)) for x in re.findall(
        r"(?m)^([0-6])&([0-6])&(-?\d+)&(-?\d+)&(-?\d+)&(\d+)\\\\", data)]
    with ZipFile(folder / "abc.zip") as archive:
        cert = json.loads(archive.read("A0886/compact-ordinary-cert.json"))
        stock = json.loads(archive.read("A0983/seed.json"))
        cases = json.loads(archive.read("A0983/all-120-results.json"))
    check(labels == [f"{l}_{i}" for l in "ABC" for i in range(7)]
          and points == cert["points"] and len({tuple(p) for p in points}) == 21, "21 点表录入有误")
    check(balls == [[b["i"], b["j"], *b["center"], b["radius2D"]] for b in cert["balls"]]
          and sorted(tuple(b[:2]) for b in balls) == list(product(range(7), repeat=2)), "球的整数表有误")
    values = []
    for i, j, x, y, z, h in balls:
        check(h > 0, "平方半径必须为正")
        targets = {i, 7 + j, 14 + (4 * (i + j)) % 7}
        for k, (a, b, c) in enumerate(points):
            raw = h * 100000 - (a - x)**2 - (b - y)**2 - (c - z)**2
            values.append((raw if k in targets else -raw, i, j, labels[k]))
    check(len(values) == 1029 and min(values) == (419126, 0, 3, "C_5")
          and [v[0] for v in values[:2]] == [222351192, 18703816780070], "整数余量复算不符")
    seed = re.findall(r"(?m)^(\d+)&(-?\d+)&(-?\d+)&(-?\d+)\\\\", data)
    check([list(map(int, q)) for q in seed] == [[i, *v] for i, v in enumerate(stock["P"])],
          "16 点母表与来源不一致")
    sample = (book / "results/sixteen.tex").read_text("utf8")
    tab = sample.split("Deleted pairs & Additional check")[1].split(r"\bottomrule")[0]
    pairs = [tuple(map(int, p)) for p in re.findall(r"\((\d+),(\d+)\)", tab)]
    check(len(pairs) == 14 and pairs[-1] == (4, 15)
          and {(1 << i) | (1 << j) for i, j in pairs} == set(cases["remaining"]),
          "删点对与余留清单不一致")
    print("正文与附件的球、点、删点对一致，1,029 个带号整数余量的最小值为 419126。")


def leaves(book, folder):
    """逐列核对正文区间及外层树计数。完整的分支复算由原核验程序独立执行。"""
    with ZipFile(folder / "abc.zip") as z:
        data = json.loads(z.read("A0135/c4-seven-upper-exterior-partition-manifest.json"))
    source = (book / "results/descent.tex").read_text("utf8").replace(r"\,", "")
    found = re.search(r"\$\((\d+)\+(\d+)\s*i\)/10\^\{(\d+)\}\$", source)
    check(found, "正文没有给出区间端点")
    start, step, exponent = map(int, found.groups())
    runs = data["runs"]
    check([r["part"] for r in runs] == [[i, 8] for i in range(8)]
          and all(r["scale"] == 10**exponent for r in runs)
          and [start + step * i for i in range(9)] == data["endpoints"]["Cendpoints"],
          "椭圆证书的八段与正文范围不符")
    totals = data["totals"]
    for key, name, expected in (
        ("all", "leaves", [r["leaves"] for r in runs]),
        ("comparison", "reducedLeaves", [r["types"].get("R", 0) for r in runs]),
    ):
        row = re.search(r"\\text\{" + key + r"\}((?:&\d+){8})(?![&\d])", source)
        check(row and [int(n) for n in row.group(1).split("&")[1:]] == expected
              and sum(expected) == totals[name], "外层树的计数与正文不符")
    check(all(2*r["leaves"] - 1 == r["nodes"] and sum(r["types"].values()) == r["leaves"]
              for r in runs) and sum(r["nodes"] for r in runs) == totals["nodes"]
          and f'${totals["leaves"]}$ leaves' in source, "树的节点或分类总数错误")
    print("七点椭圆问题的八段端点、全部外层叶及比较叶数量均与原证书一致。")


def schedule(book, folder):
    """核对第三个对数中沿用的有理表，只比较已归档的原件。"""
    directory = folder.parent / "notes"
    if not directory.is_dir():
        directory = folder.parent.parent / "notes"
    records = list(directory.glob("2022_*.md"))
    check(len(records) == 1, "须有唯一一份编号 2022 的原笔记")
    lines = records[0].read_text("utf8").splitlines()
    entries = [line.strip().strip("|").split("|") for line in lines if re.match(r"^\| [012] \| \d+\.", line)]
    original = [[Fraction(c.strip()) for c in row] for row in entries]
    tex = (book / "results/threecycle.tex").read_text("utf8")
    rows = re.findall(r"(?m)^ *([012](?:&\d+\.\d+){3,4})", tex)
    pieces = [[Fraction(x) for x in row.split("&")] for row in rows]
    check(len(original) == 3 and len(pieces) == 6, "三阶段表缺行")
    for i in range(3):
        first, last = pieces[i], pieces[i+3]
        check(first[0] == last[0] == i and first + last[1:] == original[i], "三阶段表与原笔记的精确数值不符")
    print("第六章两张表的 21 个有理参数均与原笔记 2022 一致。")


def comparison():
    q = Fraction
    k = q("4.202157")
    check(4 + q("8.8") * k < q("40.979") and
          q("1.00001") * (4 + q("8.8") * q("1.00016") * k + q("0.00001")) < q("40.986"),
          "残余长度系数的末次舍入有误")
    print("两种残余长度系数的最终有理数比较通过。")


def run(book, folder):
    small_examples()
    nested()
    clocks(book, folder)
    coordinates(book, folder)
    leaves(book, folder)
    schedule(book, folder)
    comparison()


if __name__ == "__main__":
    import argparse
    cli = argparse.ArgumentParser(description=__doc__)
    cli.add_argument("source", type=Path, help="含正文与附录源文件的目录")
    cli.add_argument("research", type=Path, help="含补充证书原件及索引的目录")
    args = cli.parse_args()
    run(args.source, args.research)
