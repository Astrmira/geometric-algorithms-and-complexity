"""用有理数核对笔记 303–306 的截面高度、三角形、体积档和条件抽样。"""

from collections import Counter, defaultdict
from fractions import Fraction as F
from itertools import combinations, permutations, product


def determinant(rows):
    """沿首行按非零项展开。空行列式取一。"""
    if not rows:
        return 1
    return sum(
        (-1) ** j * x * determinant([r[:j] + r[j + 1:] for r in rows[1:]])
        for j, x in enumerate(rows[0]) if x
    )


def affine(points):
    base = points[0]
    return determinant([tuple(x - y for x, y in zip(p, base)) for p in points[1:]])


def level(ratio):
    """精确求正有理数的二进档，包含负指数和二的整数次幂。"""
    assert ratio > 0
    j = ratio.numerator.bit_length() - ratio.denominator.bit_length()
    return j - int(ratio < F(2) ** j)


def inside(point, vertices):
    """判定闭三角形，退化时再限制到包围盒。"""
    if any(not min(z) <= x <= max(z) for x, z in zip(point, zip(*vertices))):
        return False
    turns = [affine((vertices[i - 1], vertices[i], point)) for i in range(3)]
    return min(turns) >= 0 or max(turns) <= 0


def section(a):
    """用仿射无关的投影锚和最后一个标号，令截面中心为零。"""
    anchors = [tuple(int(i == j) for j in range(a)) + (i - 1, 1 - i * i) for i in range(a)]
    inputs = [(-4, 1), (-1, 2), (-1, 2), (2, 3), (4, -3), (-2, -4), (0, 0), (7, 7)]
    labels, sections, coeffs = [], [], []
    for k, (x, y) in enumerate(inputs):
        v = tuple(1 + ((k if k != 2 else 1) + j * j) % 4 for j in range(a))
        label = tuple(-j for j in v) + (x, y)
        labels.append(label)
        delta = abs(affine([z[:a] for z in anchors + [label]]))
        coeffs.append(F(1, delta))
        assert delta == 1 + sum(v)
        sections.append(tuple(
            F(label[j] + sum(t * z[j] for z, t in zip(anchors, v)), delta) for j in (-2, -1)
        ))
    counts = Counter()
    for p, q, r in product(range(len(labels)), repeat=3):
        source = anchors + [labels[p], labels[q], labels[r]]
        area = abs(affine((sections[p], sections[q], sections[r])))
        volume = abs(affine(source))
        assert volume * coeffs[p] * coeffs[q] * coeffs[r] == area
        counts["截面恒等式"] += 1
        if sections[p] == sections[q]:
            if sections[p] == sections[r]:
                assert inside(sections[r], (sections[p], sections[q], sections[r]))
                counts["重合点"] += 1
            continue
        axis = max(range(2), key=lambda j: abs(sections[p][j] - sections[q][j]))
        chart = [z[::1 - 2 * axis] for z in sections]
        xp, yp = chart[p]
        xq, yq = chart[q]
        xr, yr = chart[r]
        minor = abs(affine([z[:a] + (z[a + axis],) for z in source[:-1]]))
        assert minor * coeffs[p] * coeffs[q] == abs(xq - xp)
        def height(x):
            return yp + (yq - yp) * (x - xp) / (xq - xp)

        h = yr - height(xr)
        assert abs(h) * minor == volume * coeffs[r]
        if not min(xp, xq) <= xr <= max(xp, xq):
            continue
        mid = (xp + xq) / 2
        for xu, yu in chart:
            vertices = ((xp, yp), (xq, yq), (xu, yu))
            if not h:
                assert inside((xr, yr), vertices)
                counts["弦上记录"] += 1
                continue
            hu = yu - height(xu)
            if hu * h <= 0 or level(abs(hu)) != level(abs(h)):
                continue
            if not (min(xp, xq) <= xu <= xr <= mid or mid <= xr <= xu <= max(xp, xq)):
                continue
            unit = F(2) ** level(abs(h)) / 16
            steps = abs(h) // unit - 2
            assert 14 <= steps <= 29
            assert inside((xr, yr - (1 if h > 0 else -1) * steps * unit), vertices)
            counts["三角形内平移"] += 1
    return counts


def lacunary(n, s):
    """遍历所有子表和正体积元组，直接计算条件重抽概率。"""
    points = [(16 ** i, 16 ** (2 * i)) for i in range(1, n + 1)]
    volumes = {(p, q, r): abs(affine([points[i] for i in (p, q, r)]))
               for p, q, r in permutations(range(n), 3)}
    maximum = max(volumes.values())
    extension = {(p, q): max(volumes[p, q, r] for r in range(n) if r not in (p, q))
                 for p, q in permutations(range(n), 2)}
    bins = {e: (level(F(v, extension[e[:2]])), level(F(v, maximum))) for e, v in volumes.items()}
    rows = defaultdict(set)
    for p, r, q in combinations(range(n - 1), 3):
        b, c = bins[p, q, r]
        rows[r, b].add(q)
        assert sum(bins[p, q, u][1] == c for u in range(n) if u not in (p, q)) == 1
    assert max(map(len, rows.values())) == 1
    accepted = []
    size = (n - 1) // 3
    triples = 0
    total_b, by_b, total_c, by_c = (Counter() for _ in range(4))
    for subset in combinations(range(n), s):
        for p, q, r in permutations(subset, 3):
            triples += 1
            if (p // size, r // size, q // size) != (0, 1, 2):
                continue
            b, c = bins[p, q, r]
            column = (subset, p, q)
            total_b[r] += 1
            by_b[r, b] += 1
            total_c[column] += 1
            by_c[column, c] += 1
            accepted.append((r, column, b, c))
    collision = sum(
        F(by_b[r, b], total_b[r]) * F(by_c[column, c], total_c[column])
        for r, column, b, c in accepted
    ) / len(accepted)
    # 分别数第一、三段的两点入表和三段各一点入表，再用第一种回档概率的上界。
    assert F(1, 2 * n * s) <= collision <= F(n - 2, (s - 2) * size ** 2)
    assert all(by_c[column, c] == 1 for _, column, _, c in accepted)
    return triples, len(accepted), collision


if __name__ == "__main__":
    totals = sum((section(a) for a in range(5)), Counter())
    print("二维至六维的截面和三角形复算通过", dict(totals))
    for n, s in ((12, 6), (13, 7), (16, 16)):
        triples, accepted, collision = lacunary(n, s)
        print(f"点数 {n}，子表大小 {s}，正体积元组 {triples}，接受 {accepted}，同时回档概率 {collision}")
