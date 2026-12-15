"""复核定理 19.5 的直线、四个局部点集及原始、对偶证书。

只读同目录的 planar-assembly.tex。不调用优化器，距离用整数，
远处方向的开区间端点用有理数。行、列和端口均从零编号。
"""
from __future__ import annotations

import argparse
from collections import Counter, defaultdict
from fractions import Fraction
from itertools import product
from math import isqrt
from pathlib import Path
import re

Point = tuple[int, int]
Edge = tuple[Point, Point]
Row = tuple[Point, ...]
Rows = tuple[Row, ...]
Live = dict[Point, Rows]

RADIUS = 900
INNER = 3000
OUTER = 5300
E, W, N, S = (1, 0), (-1, 0), (0, 1), (0, -1)
# 每个三元组依次指定射线方向、齿侧方向、端口所在的纵向距离。
ARMS = {
    "T": ((W, N, 800), (E, N, 800)),
    "A": ((W, N, 800), (E, S, 800)),
    "B": ((W, N, 800), (E, N, 800)),
    "C": ((W, N, 800), (N, W, 800)),
    "H": ((N, W, 800), (S, W, 750), (E, N, 750)),
}
# 费用基线、活跃源数、行数、列数、通向外部活跃源的列数、端口列号。
EXPECTED = {
    "A": (17, 34, 115, 487, 24, (17, 482)),
    "B": (17, 34, 116, 539, 24, (17, 534)),
    "C": (18, 31, 85, 496, 24, (17, 493)),
    "H": (23, 43, 146, 670, 40, (476, 240, 660)),
}


def check(ok, *context):
    if not ok:
        raise ValueError("核验不通过", *context)


def sq(p: Point, q: Point) -> int:
    return (p[0] - q[0]) ** 2 + (p[1] - q[1]) ** 2


def size(p: Point) -> int:
    return max(abs(p[0]), abs(p[1]))


def edge(p: Point, q: Point) -> Edge:
    return (p, q) if p < q else (q, p)


def frame(v: Point, n: Point, a: int, b: int) -> Point:
    return a * v[0] + b * n[0], a * v[1] + b * n[1]


def station(v: Point, n: Point, a: int) -> Point:
    return frame(v, n, a, 65 if a % 100 else -100)


def template(tag: str) -> set[Point]:
    """直接按标准坐标生成无穷模板在有限方框中的交集。"""
    axis = range(-OUTER, OUTER + 1, 100)
    sites = set(product(axis, axis))
    sites.remove((0, 0))
    for v, n, _ in ARMS[tag]:
        for a in range(100, OUTER + 1, 100):
            sites.remove(frame(v, n, a, 0))
            sites.add(frame(v, n, a - 50, 65))
    if tag == "A":
        sites.remove((50, -65))
        sites.update([(25, 65), (75, -65)])
    if tag == "B":
        sites.remove((0, -100))
        sites.update([(-50, -140), (50, -140)])
    if tag == "C":
        for a in [50, 150, 250]:
            sites.remove((-a, 65))
            sites.remove((-65, a))
        for p in [(-200, 100), (-100, 100), (-100, 200)]:
            sites.remove(p)
        sites.update([(-235, 135), (-135, 235), (60, -60)])
    if tag == "H":
        for p in [(-65, 50), (-65, -50), (50, 65), (350, 65), (100, 100), (100, -100)]:
            sites.remove(p)
        sites.update([(90, 90), (90, -90), (350, 35)])
    return sites


def check_rays(s: Point, groups: list[Row]) -> None:
    """四边的每一点都应有一组候选全体严格下降。相接的开区间不能填补交点。"""
    # 远端目标自身不可能是唯一候选。单点组来自短必选边，其余组至少有两个点。
    check(all(len(g) >= 2 or (len(g) == 1 and sq(s, g[0]) <= 150**2) for g in groups),
          "覆盖组不符合局部最近邻条件", s)
    for axis, sign in product((0, 1), (-1, 1)):
        intervals = []
        for group in groups:
            lo, hi = -RADIUS - 1, RADIUS + 1
            for u in group:
                # 对固定边上的自由坐标 z，精确解不等式 a*z > b。
                a = 2 * (u[1 - axis] - s[1 - axis])
                b = sq(s, u) - 2 * sign * RADIUS * (u[axis] - s[axis])
                if a > 0:
                    lo = max(lo, Fraction(b, a))
                elif a < 0:
                    hi = min(hi, Fraction(b, a))
                elif b >= 0:
                    hi = lo
                    break
            if lo < hi:
                intervals.append((lo, hi, group))
        reached = -RADIUS
        chain = []
        for lo, hi, group in sorted(intervals):
            if lo < reached < hi:
                chain.append((lo, hi, group))
                reached = hi
                if reached > RADIUS:
                    break
        check(reached > RADIUS, "远端方向", s, axis, sign, reached)

        # 在每两个开区间的重叠内部取有理切分点。用原始点积逐项复验闭段端点。
        # 这一步对应 Lean 中的 Fence.span、Fence.join，不再使用求交时的系数。
        cuts = [-RADIUS]
        for (_, hi, _), (lo, _, _) in zip(chain, chain[1:]):
            cuts.append(Fraction(max(-RADIUS, lo) + hi, 2))
        cuts.append(RADIUS)
        for k, (_, _, group) in enumerate(chain):
            check(cuts[k] <= cuts[k+1], "闭段次序", s, axis, sign, k)
            for z in cuts[k:k+2]:
                a, b = sign * RADIUS * z.denominator, z.numerator
                dx, dy = (a, b) if axis == 0 else (b, a)
                for u in group:
                    diff = 2 * ((u[0]-s[0])*dx + (u[1]-s[1])*dy)
                    check(diff > sq(s, u)*z.denominator, "闭段端点", s, u, dx, dy)


class Patch:
    def __init__(self, sites: set[Point]):
        self.cells = defaultdict(list)
        self.nearest = {}
        for x, y in sites:
            self.cells[x // 100, y // 100].append((x, y))

    def square(self, s: Point, r: int):
        x, y = s
        for i in range((x - r) // 100, (x + r) // 100 + 1):
            for j in range((y - r) // 100, (y + r) // 100 + 1):
                for u in self.cells.get((i, j), ()):
                    if abs(u[0] - x) <= r and abs(u[1] - y) <= r:
                        yield u

    def nearest_sq(self, s: Point) -> int:
        if s not in self.nearest:
            # 枢纽的 (90, -90) 有两个并列最近邻，平方距离均为 12200。
            d = min(sq(s, t) for t in self.square(s, 150) if t != s)
            check(0 < d <= 12200, "最近邻半径", s, d)
            self.nearest[s] = d
        return self.nearest[s]

    def rows(self, s: Point) -> Rows:
        """在方框内列出全部残余行，删除重复行和严格超集，再检验方框外。"""
        d = self.nearest_sq(s)
        must = {u for u in self.square(s, 150)
                if u != s and sq(s, u) in (d, self.nearest_sq(u))}
        x, y = s
        if {(x + 100, y), (x - 100, y), (x, y + 100), (x, y - 100)} <= must:
            # 四个必选格邻点已处理方框外的所有目标。
            if all(t == s for t in self.square(s, 50)):
                return ()
        candidates = set()
        for t in self.square(s, RADIUS):
            d = sq(s, t)
            if not d or any(sq(u, t) < d for u in must):
                continue
            row = frozenset(u for u in self.square(t, isqrt(d - 1)) if sq(u, t) < d)
            check(t in row and s not in row and len(row) >= 2, "残余行", s, t)
            candidates.add(row)
        # 对半径 2172 的截取样本也成立。长于 150 的边在近目标行中总有另一候选，
        # 在远目标行中由四边证书给出另一候选，故截取不会产生与源相接的长必选边。
        minimal = tuple(sorted(tuple(sorted(a)) for a in candidates
                               if not any(b < a for b in candidates)))
        check(all(max(abs(u[0]-x), abs(u[1]-y)) <= 2172 for row in minimal for u in row),
              "有限行半径", s)
        check_rays(s, [(u,) for u in must] + list(minimal))
        return minimal


def local_rows(tag: str) -> Live:
    sites = template(tag)
    patch = Patch(sites)
    return {s: rows for s in sorted(sites) if size(s) <= INNER and (rows := patch.rows(s))}


def check_straight(live: Live) -> None:
    """相邻边能够单独满足每一行。两条相邻目标行没有第三个共同的活跃邻点。"""
    check(set(live) == {station(E, N, a) for a in range(-INNER, INNER + 1, 50)},
          "直线活跃源")
    sites = template("T")
    for a in [0, 50]:
        s = station(E, N, a)
        adjacent = {station(E, N, a - 50), station(E, N, a + 50)}
        check(len(live[s]) == (3 if a == 0 else 4), "直线行数", s)
        check(all(adjacent <= set(row) for row in live[s]), "直线原始解", s)
        witnesses = [tuple(sorted(u for u in sites if sq(u, t) < sq(s, t)))
                     for t in adjacent]
        check(all(row in live[s] for row in witnesses), "直线两条目标行", s)
        check(set(live).intersection(*witnesses) == adjacent, "直线公共活跃邻点", s)


def check_arms(tag: str, live: Live, straight: Live) -> tuple[set[Point], list[Edge]]:
    """用 500 以外的活跃源清单，核对各臂形状。逐项比较端口以外的全部行。"""
    arms = ARMS[tag]
    expected = {station(v, n, a) for v, n, _ in arms for a in range(500, INNER + 1, 50)}
    check({s for s in live if size(s) >= 500} == expected, "臂上活跃源", tag)
    core = set(live)
    ports = []
    for v, n, cut in arms:
        ports.append(edge(station(v, n, cut), station(v, n, cut + 50)))
        for a in range(cut + 50, INNER + 1, 50):
            s = station(v, n, a)
            source = station(E, N, a % 100)
            translated = tuple(sorted(tuple(sorted(frame(v, n, x + a - a % 100, y)
                                                   for x, y in row)) for row in straight[source]))
            check(live[s] == translated, "直线接续", tag, s)
            core.remove(s)
    check(all(size(s) <= 800 for s in core), "核心边界", tag)
    return core, ports


def records(text: str) -> dict[tuple[str, str], list[int]]:
    data = {}
    for line in text.splitlines():
        match = re.fullmatch(r"\\navrecord\{([ABCH])\}\{([PD][012])\}\{([0-9 ]+)\}", line)
        check(match, "证书格式", line)
        tag, name, values = match.groups()
        check((tag, name) not in data, "证书重复", tag, name)
        data[tag, name] = list(map(int, values.split()))
    expected = {(tag, name) for tag in EXPECTED for name in ("P0", "P1", "D0", "D1")}
    check(set(data) == expected | {("H", "D2")}, "证书目录")
    return data


def core_matrix(tag: str, live: Live, straight: Live):
    core, ports = check_arms(tag, live, straight)
    rows = [(s, row) for s in sorted(core) for row in live[s]]
    columns = sorted({edge(s, u) for s, row in rows for u in row})
    check(all(size(u) <= INNER for e in columns for u in e), "候选点范围", tag)
    external = {e for e in columns if any(u in live and u not in core for u in e)}
    check(set(ports) <= external and len(set(ports)) == len(ports), "端口", tag)
    info = (len(core), len(rows), len(columns), len(external), tuple(columns.index(p) for p in ports))
    check(info == EXPECTED[tag][1:], "核心计数", tag, info)
    return rows, columns, ports, external


def check_core(tag: str, matrix, data) -> None:
    rows, columns, ports, external = matrix
    base = EXPECTED[tag][0]
    for bit in (0, 1):
        indices = data[tag, f"P{bit}"]
        check(all(0 <= i < len(columns) for i in indices), "原始解下标", tag)
        solution = {columns[i] for i in indices}
        check(len(indices) == len(solution) == base - bit, "原始解费用", tag, bit)
        check(solution.isdisjoint(external), "原始解外部边", tag, bit)
        if bit:
            solution.update(ports)
        for s, row in rows:
            check(any(edge(s, u) in solution for u in row), "未覆盖", tag, bit, s, row)
    for i, port in enumerate(ports):
        indices = data[tag, f"D{i}"]
        check(len(indices) == 2 * base, "对偶总权", tag, i)
        weights = Counter()
        for j in indices:
            check(0 <= j < len(rows), "对偶下标", tag, i, j)
            s, row = rows[j]
            weights.update(edge(s, u) for u in row)
        for e in columns:
            if e in ports:
                cap = 2 if e == port else 0
            else:
                cap = 1 if e in external else 2
            check(weights[e] <= cap, "超出列容量", tag, i, e, weights[e], cap)



def lean_chart(tag: str, matrix, data) -> str:
    """用第 j 个二进制位标记第 j 列，固定顺序供 Lean 内核直接核对。"""
    rows, columns, ports, external = matrix
    index = {e: j for j, e in enumerate(columns)}
    outside = sum(1 << index[e] for e in external if e not in ports)
    masks = [sum(1 << index[edge(s, u)] for u in row) for s, row in rows]
    entries = ",\n    ".join(hex(m) for m in masks)
    duals = ",\n    ".join(f"({index[p]}, {data[tag, f'D{i}']})" for i, p in enumerate(ports))
    return (
        f"def core{tag} : Chart where\n"
        f"  width := {len(columns)}\n"
        f"  base := {EXPECTED[tag][0]}\n"
        f"  outside := {hex(outside)}\n"
        f"  ports := {[index[p] for p in ports]}\n"
        f"  rows := [\n    {entries}]\n"
        f"  off := {data[tag, 'P0']}\n"
        f"  on := {data[tag, 'P1']}\n"
        f"  dual := [\n    {duals}]\n"
    )


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--lean", type=Path, help="同时核对指定的 Lean 矩阵源码")
    args = parser.parse_args()
    source = args.lean.read_text(encoding="utf-8") if args.lean else None
    check(INNER + RADIUS + isqrt(2 * RADIUS**2) <= OUTER, "局部支撑")
    check(800 + RADIUS + isqrt(2 * RADIUS**2) <= INNER, "核心候选点的活跃性")
    data = records(Path(__file__).with_name("planar-assembly.tex").read_text(encoding="utf-8"))
    straight = local_rows("T")
    check_straight(straight)
    print("直线的两类活跃点、相邻覆盖和远端方向已核验")
    for tag in EXPECTED:
        matrix = core_matrix(tag, local_rows(tag), straight)
        check_core(tag, matrix, data)
        if source is not None:
            check(source.count(lean_chart(tag, matrix, data)) == 1, "Lean 矩阵与坐标不符", tag)
        base, count, rows, columns, crossing, ports = EXPECTED[tag]
        print(f"{tag}  活跃源 {count}，残余行 {rows}，列 {columns}，通向外部活跃源 {crossing}，"
              f"端口 {ports}，费用 {base} 或 {base - 1}")
    if source is not None:
        print("四组 Lean 位图、端口编号、内外分类与原始对偶证书逐项一致")
    print("定理 19.5 的五个模板、八份原始解和九份对偶证书全部通过")


if __name__ == "__main__":
    main()
