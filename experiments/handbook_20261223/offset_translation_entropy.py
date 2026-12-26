"""核验半整数对称平移表。使用整数计数及向外舍入的对数区间。"""

from collections import Counter
from fractions import Fraction as Q
from itertools import product

from position_entropy import entropy, linear


HALF = (
    (0, 3, 1, 0, 0, 0, 0),
    (39, 1889, 1173, 5, 0, 0, 0),
    (1550, 208217, 357342, 7326, 0, 0, 0),
    (12829, 5053943, 24604591, 1802770, 538, 0, 0),
    (23542, 33144731, 457737807, 98351652, 158565, 0, 0),
    (10737, 67681118, 2584503945, 1535498735, 11083381, 169, 0),
    (1427, 48622664, 5444889475, 9176516497, 236714316, 24435, 0),
    (53, 12309619, 4926276558, 23551799094, 1781604912, 994349, 0),
)


def check():
    table = HALF + tuple(r[::-1] for r in reversed(HALF))
    counts = [Counter() for _ in range(12)]
    for j, row in enumerate(table, -7):
        xs = [(j+i)//3 for i in range(3)]
        assert sum(xs) == j
        for u, w in enumerate(row, -3):
            assert w == table[8-j][3-u] and w >= 0
            if not w:
                continue
            for bit in (0, 1):
                out = (j, u, (j, u), *xs, *(x-u for x in xs),
                       *(2*x+bit-u for x in xs))
                for c, value in zip(counts, out, strict=True):
                    c[value] += w
    assert {sum(c.values()) for c in counts} == {2*99999999994}
    data = [entropy(c) for c in counts]
    j, p, ju = data[:3]
    h = linear((1, ju), (-1, j))
    e, y, r = [linear(*[(1, x) for x in data[k:k+3]]) for k in (3, 6, 9)]
    extra = linear((Q(2, 3), p), (Q(1, 3), e), (Q(-1, 3), y))
    denom = linear((1, h), (1, extra))
    numer = linear((1, e), (-1, j), (2, p))
    assert p[0] > 0 and h[0] > 0 and extra[0] > 0
    assert y[0] + 3 - r[1] > Q(5138, 10000)
    ratio = numer[0]/denom[1], numer[1]/denom[0]
    assert ratio[1] < Q(19672328776, 10**10)
    assert numer[1]*10**11 < 319272134157 and denom[0]*10**11 > 162295037768
    assert Q(319272134157, 162295037768) < Q(19672328776, 10**10)
    for label, bounds in (
        ("行熵", j), ("平移熵", p), ("条件熵", h), ("原位和", e), ("移后和", y),
        ("加比特后和", r), ("补入量", extra), ("总时刻", denom),
        ("分子", numer), ("指数", ratio),
    ):
        a, b = bounds
        lo, hi = a*10**11//1, -((-b*10**11)//1)
        assert 0 <= hi-lo <= 3
        print(label, "乘一千亿向外取整", lo, hi)


def check_negative_column():
    """逐项检查特殊列为负号列时的两种解码及各自的取值盒。"""
    cases = 0
    for m in range(1, 7):
        seen_f, seen_i = set(), set()
        for r in range(m):
            d = [2*int(k == r) for k in range(m)]
            for w in product(range(4), repeat=m):
                if w[r] < 2:
                    continue
                f = tuple(3*x-y for x, y in zip(d, w))
                i = tuple(4*x-2*y for x, y in zip(d, w))
                assert f not in seen_f and i not in seen_i
                assert [k for k, u in enumerate(f) if u > 0] == [r]
                assert [k for k, u in enumerate(i) if u > 0] == [r]
                assert all(0 <= y-x < 4 and 0 <= y-x//2 < 4 for x, y in zip(d, w))
                seen_f.add(f)
                seen_i.add(i)
        assert len(seen_f) == len(seen_i) == m*4**m//2
        cases += len(seen_f)
    print("负号特殊列两码逐项通过，记录数", cases)


if __name__ == "__main__":
    check_negative_column()
    check()
