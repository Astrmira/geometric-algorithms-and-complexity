"""核对两个乘积的混合对角线和两次抽取的熵恒等式。"""
from collections import Counter
from fractions import Fraction
from itertools import product

from two_offsets_in_the_seven_step_moment import reduce_rows


TABLE = """
1 - AC    1 - AQ   1 - CD   2 - CQ   2 - Cb
3 - GP    1 - Vg   1 - Vf   1 - DP   2 - DQ
1 - DU    3 - Dm   1 - Ql
1 G AC    1 l CV   1 g AD   1 k AD   1 W AG
1 W Cb    2 m CG   1 m GW   1 CW AG  1 mW Gg
1 AW CQ   1 gmW A
"""


SECOND = """
1 - AC    1 - AQ   1 - CD   2 - CQ   3 - GP
1 - Vg    1 - Vf   1 - DP   1 - DU   3 - Dm
1 - Ql    1 l CV   1 g AD   1 k AD   1 W CQ
1 W Cb    2 m CG   1 m GW   2 CW AG  1 mW CG
1 QW AC   1 CQW AG
"""


def vector(plus, minus=""):
    return tuple(plus.count(x) - minus.count(x) for x in "ACGVW") + (0, 0)


FORMS = {c: vector(c) for c in "ACGVW"}
FORMS.update({
    "D": vector("A", "V"), "P": vector("C", "V"), "Q": vector("G", "V"),
    "U": vector("G", "VW"), "b": vector("A", "G"), "g": vector("A", "C"),
    "l": vector("A", "CV"), "f": vector("AV", "G"), "k": vector("AW", "G"),
    "m": vector("CG", "V"), "F": vector("CG", "A"),
})


def label(word):
    """按行空间、两个抽样的对称性、主码单射依次合并。"""
    rows = [FORMS[c] for c in word]
    base = reduce_rows(rows)
    if base == reduce_rows(rows + [FORMS["F"]]):
        shifts = reduce_rows([(0, 0, 0, row[3], row[4], 0, 0) for row in rows])
        assert len(shifts) != 1 or shifts[0][3] * shifts[0][4] == 0
        return ("主码", len(shifts))
    other = [row[:3] + (row[4], row[3], 0, 0) for row in rows]
    return min(base, reduce_rows(other))


def entropy(second=False):
    fields = (SECOND if second else TABLE).split()
    assert len(fields) % 3 == 0
    result = Counter()
    for j in range(0, len(fields), 3):
        weight, cond, extra = fields[j:j + 3]
        weight = int(weight)
        assert weight > 0 and len(extra) in (1, 2)
        rest = cond.replace("-", "")
        result[label(rest)] -= weight
        for x in extra:
            result[label(rest + x)] += weight
        if len(extra) == 2:
            result[label(rest + extra)] -= weight
    result.pop((), None)
    if second:
        fixed = [result.pop(("主码", i), 0) for i in range(3)]
        assert fixed == [0, -7, -1]
        expected = {"A": 2, "C": 4, "G": 3, "D": 6, "P": 4, "U": 1, "Q": 4}
    else:
        shifted = 0
        for weight, cond, x in ((2, "G", "V"), (2, "b", "D"), (1, "AG", "V"), (1, "CG", "V")):
            result[label(cond + x)] += weight
            result[label(cond)] -= weight
            shifted += weight
        fixed = [result.pop(("主码", i), 0) for i in range(3)]
        assert fixed == [-3, -6, -1] and fixed[1] + 2 * fixed[2] - shifted == -14
        expected = {"A": 2, "C": 6, "D": 8, "P": 4, "U": 1, "GV": 3, "Q": 6}
    for word, target in expected.items():
        assert result.pop(label(word)) == target
    assert not any(result.values())
    return len(fields) // 3


def mixed(poly, s, t, m):
    out = Counter()
    for (i, j), a in poly.items():
        for u, p in enumerate(s):
            for v, q in enumerate(t):
                if i + j + u + v == m:
                    out[i + u] += a * p * q
    return {i: x for i, x in out.items() if x}


def diagonals():
    clocks = [(1,), (1, -1), (1, Fraction(-1, 2), 1), (1, 0, -1)]
    count = disjoint = 0
    for i, j, r, z, d0, d1 in product(range(-2, 2), range(-2, 2), (-2, 1, 2),
                                       (-1, 1, 2), clocks, clocks):
        # 第一层刻意抵消，第二层给出非零首项。
        poly = Counter({(i, j): 1, (i + r, j - r): -1})
        poly[i, j + 1] += z
        poly[i - 1, j + 3] -= 2
        m = i + j + 1
        p = mixed(poly, d0, d1, m)
        q = mixed(poly, d1, d0, m)
        assert sum(p.values()) == sum(q.values()) == z
        assert sum(k * a for k, a in p.items()) == sum(k * a for k, a in q.items())
        if p.keys().isdisjoint(q):
            assert max(len(p), len(q)) >= 2
            disjoint += 1
        count += 1
    assert disjoint > 0
    return count, disjoint


if __name__ == "__main__":
    n, split = diagonals()
    print(f"混合对角线的首项和一阶矩一致，共 {n} 组，其中两组非零支撑互斥的有 {split} 组。")
    print(f"两次平移的熵恒等式已核对，合并 {entropy()} 个非负项及四个条件熵下界。")
    print(f"不依赖变量数的恒等式合并 {entropy(True)} 个条件互信息，给出九比八的基本界。")
