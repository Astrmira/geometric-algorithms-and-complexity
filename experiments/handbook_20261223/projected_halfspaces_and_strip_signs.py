"""复核 1517–1520。只使用整数和分数，证书不依赖搜索程序。"""

from fractions import Fraction
from itertools import combinations, product
from math import floor

POINTS = (
    (0, 0), (1, -23), (3, -16), (4, -26),
    (5, -1), (6, -29), (7, -20), (8, 0),
)
STRIPS = (
    (3, -132, -69), (4, 111, -495), (10, -26, -167), (13, -51, -38),
    (17, 16, -107), (22, 39, -261), (28, 46, -353), (34, -8, -257),
    (36, -39, 10), (44, -51, 24), (70, 0, -147), (72, 20, -293),
    (77, -8, -125), (78, 6, -195), (81, -17, -23), (84, 0, -135),
    (100, -36, 6), (104, 19, -327), (112, -56, 152), (129, 0, -3),
    (134, 12, -201), (140, 33, -315), (142, 25, -279), (148, 12, -141),
    (156, 38, -318), (160, 86, -706), (168, 56, -511), (192, 132, -1137),
    (198, 6, -174), (204, 25, -299), (206, 18, -261), (209, -8, -66),
    (212, 1, -136), (224, 86, -771),
)
CASES = {
    "26": ((14, 26, 28, 42, 46, 50, 56, 62), ("026", "126", "246"), ("+++", "++-", "+-+")),
    "12": ((12, 14, 22, 46, 54), ("012", "124", "125", "126"), ("+-++", "+---")),
    "15": ((8, 12, 16, 28, 44, 52, 60), ("015", "125"), ("+-",)),
    "24": ((26,), ("024", "124", "246"), ("++-",)),
    "02": ((16, 22), ("012", "024", "026"), ("++-", "+--")),
    "01": ((6, 16, 22, 34, 36, 50), ("012", "015"), ("+-",)),
}


def profile(rows, n):
    """枚举公共邻点，返回各行数下的最大值。"""
    bounds = [0] * len(rows)
    for size in range(1, len(rows) + 1):
        for block in combinations(rows, size):
            mask = (1 << n) - 1
            for v in block:
                mask &= v
            bounds[size - 1] = max(bounds[size - 1], mask.bit_count())
    return bounds


def check_graphs():
    for bits in range(1 << 12):
        rows = [(bits >> (4 * i)) & 15 for i in range(3)]
        cols = [sum((x >> j & 1) << i for i, x in enumerate(rows)) for j in range(4)]
        p, q = profile(rows, 4), profile(cols, 3)
        assert q == [sum(x > j for x in p) for j in range(4)]
        assert max((j + 1) * x for j, x in enumerate(p)) <= sum(p) == sum(q)
        for a, h in enumerate(p):
            assert sum(p) <= a * p[0] + h * q[0]
    return 1 << 12


def check_piercings():
    """在投影直线上逐个检查单点和双点表示，标号允许同横坐标。"""
    pts = tuple(product(range(-2, 3), range(-1, 2)))
    forms = tuple(product(range(-2, 3), range(-1, 2)))
    tests = 0
    for twice in range(-4, 5):
        lines = sorted(forms, key=lambda ab: -(ab[0] * twice + 2 * ab[1]))
        sets = [{p for p, (x, y) in enumerate(pts) if y <= a * x + b} for a, b in lines]
        for pos, allowed in enumerate(sets, 1):
            t = 1 << (pos.bit_length() - 1)
            marks = {p for p in allowed if 2 * sum(p in row for row in sets[:t]) >= t}
            for size in (1, 2):
                for part in combinations(allowed, size):
                    xx = [2 * pts[p][0] for p in part]
                    if min(xx) <= twice <= max(xx):
                        assert marks.intersection(part)
                        assert all(row.intersection(part) for row in sets[:t])
                        tests += 1
    return tests


def check_patterns():
    for m, a, b in STRIPS:
        values = [6 * y - a * x - b for x, y in POINTS]
        assert all(v not in (0, 132) and abs(v - 132) < 19 * 132 for v in values)
        assert m == sum((0 < v < 132) << i for i, v in enumerate(values))
    assert len(set(m for m, _, _ in STRIPS)) == 34
    constraints = []
    for omit, (expected, keys, signs) in CASES.items():
        keep = [i for i in range(8) if str(i) not in omit]
        restricted = set()
        for mask, _, _ in STRIPS:
            sub = sum((mask >> p & 1) << i for i, p in enumerate(keep))
            restricted.add(sub)
            restricted.add(63 - sub)
        missing = tuple(x for x in range(0, 64, 2) if x not in restricted)
        assert missing == expected
        options = set()
        for word in missing:
            det = {}
            for i, p in enumerate(keep):
                tag = "".join(sorted(omit + str(p)))
                det[tag] = (i ^ (word >> i)) & 1
            options.add("".join("+-"[det[v] ^ det[keys[0]]] for v in keys))
        assert options == set(signs)
        constraints.append((keys, options))
    names = sorted({v for keys, _ in constraints for v in keys})
    count = 0
    for seq in product(range(2), repeat=len(names)):
        state = dict(zip(names, seq))
        assert any("".join("+-"[state[v] ^ state[keys[0]]] for v in keys) not in options
                   for keys, options in constraints)
        count += 1
    return count


def dot(x, y):
    return sum(u * v for u, v in zip(x, y))


def check_copies():
    # 在一个足够大的整数表上，取不同锚点和全部额外符号组合。
    Q = 4096
    L = Q ** 2
    M = 64 * Q ** 4
    total = 0
    for s in range(1, 4):
        positions = [((x,) + (0,) * (s - 1), Fraction(y, 22)) for x, y in POINTS]
        for h in range(1, s):
            for y in (0, Fraction(1, 2)):
                positions.append((tuple(int(i == h) for i in range(s)), y))
        shifts = (-2, Fraction(-3, 4), Fraction(-1, 4), Fraction(1, 4))
        for mode in range(3):
            w = (M // Q + mode * (M // (2 * L)),) + (M // 3,) * (s - 1)
            base = (M // Q + (2 - mode) * (M // (2 * L)),) + (M // 4,) * (s - 1)
            b0 = M // 4 + mode * 7
            labels = []
            for X, Y in positions:
                x = [wi + L * xi for wi, xi in zip(w, X)]
                t = b0 + Fraction(dot(base, x), M) + Y
                x[0] += round(-Q * t) % Q
                v = b0 + Fraction(dot(base, x), M) + Y
                y = round(v)
                assert Q * abs(v - y) <= 2
                assert min(x) >= 0 and max(x) < M and 0 <= y < (s + 1) * M
                labels.append((x, y))
            for mask, A, B in STRIPS:
                beta = Fraction(B, 132)
                extra = set()
                for vals in product(shifts, repeat=s - 1):
                    alpha = (Fraction(A, 132),) + tuple(v - beta for v in vals)
                    delta = [floor(M * v / L) for v in alpha]
                    r = b0 + 1 + beta - Fraction(dot(delta, w), M)
                    delta[0] += round(Q * r) % Q
                    v = b0 + 1 + beta - Fraction(dot(delta, w), M)
                    b = round(v)
                    a = [aa + dd for aa, dd in zip(base, delta)]
                    assert Q * abs(b - v) <= 2
                    assert min(a) >= 0 and max(a) < M and 0 <= b < M
                    observed = 0
                    for j, ((X, Y), (x, y)) in enumerate(zip(positions, labels)):
                        h = Y - dot(alpha, X) - beta
                        u = y - b + 1 - Fraction(dot(a, x), M)
                        assert abs(u - h) < Fraction(1, 132)
                        assert abs(u - 1) <= 20
                        win = y == b + dot(a, x) // M
                        assert win == (0 < h < 1) == (0 < u <= 1)
                        observed |= win << j
                        total += 1
                    assert (observed & 255) == mask
                    extra.add(observed >> 8)
                assert len(extra) == 4 ** (s - 1)
    return total


def check_rectangles():
    # 同时枚举精确取整图和平方损失图，在各非空矩形上核对四项差分。
    total = 0
    for s, M in ((1, 2), (1, 3), (2, 2)):
        vec = list(product(range(M), repeat=s))
        rows = list(product(vec, range(M)))
        cols = list(product(vec, range((s + 1) * M)))
        exact = [sum((y == b + dot(a, x) // M) << j for j, (x, y) in enumerate(cols))
                 for a, b in rows]
        p = profile(exact, len(cols))
        assert sum(v.bit_count() for v in exact) == M ** (2 * s + 1)
        assert all(t * p[t - 1] >= M ** s for t in range(1, M + 1))
        for width in (1, 2):
            for size in range(1, len(rows) + 1):
                for block in combinations(rows, size):
                    valid = [(x, y) for x, y in cols
                             if all(abs((y - b) * M - dot(a, x)) <= width * M for a, b in block)]
                    if not valid:
                        continue
                    for (a, _), (aa, _) in combinations(block, 2):
                        diffs = [dot(a, x) - dot(aa, x) for x, _ in valid]
                        assert max(diffs) - min(diffs) <= 4 * width * M
                    total += 1
    return total


if __name__ == "__main__":
    print(f"公共邻点曲线 {check_graphs()} 张，投影表示 {check_piercings()} 个。")
    print(f"等宽带 34 条，八点证书的行列式符号赋值 {check_patterns()} 组均被排除。")
    print(f"整数嵌入 {check_copies()} 项，非空矩形列交 {check_rectangles()} 组。")
