"""用整数和有理数独立核对 559、562、564、566 的有限计数与 567 的算例。"""

from collections import Counter
from fractions import Fraction as Q
from itertools import combinations, product
from random import Random


def bank_checks(counts):
    def potential(d, h):
        return max(0, d - 2) + 2 * h

    for d, h in product(range(81), range(5)):
        for c in range(min(d, 2) + 1):
            old = potential(d, h)
            if h:
                assert potential(d + c, h - 1) <= old
                counts["不分离弧"] += 1
            for a in range(c, d + 1):
                b = d + c - a
                for p in range(h + 1):
                    assert potential(a, p) + potential(b, h - p) <= old
                    counts["分离弧"] += 1
    assert potential(1, 0) + potential(3, 0) > potential(2, 0)


def ceil_log(x):
    return ((x.numerator - 1) // x.denominator).bit_length()


def local_cost(size, switches, defects):
    scale = ceil_log(4 + min(Q(size), Q(switches, size + defects)))
    y, levels = 2 + scale, 1
    while y > 2:
        y, levels = ceil_log(y), levels + 1
    return min(size * levels, defects * scale)


def path_optimum(x, v, z, d):
    """路径按最后一段的起点递推。顶点权为 x、v，桥权为 z、d。"""
    n = len(x)
    best = [0]
    for right in range(n):
        switches, defects = 0, 0
        value = None
        for left in range(right, -1, -1):
            switches += x[left]
            defects += v[left] + (d[left] if left < right else 0)
            cost = best[left] + (z[left - 1] if left else 0)
            cost += local_cost(right + 1 - left, switches, defects)
            if value is None or cost < value:
                value = cost
        best.append(value)
    return best[-1]


def check_paths(counts):
    rng = Random(562)
    for n in range(1, 11):
        for _ in range(24):
            x = [rng.randrange(1, 60) for _ in range(n)]
            v = [rng.randrange(4) for _ in range(n)]
            z = [rng.randrange(1 + min(a, b)) for a, b in zip(x, x[1:])]
            d = [rng.randrange(6) for _ in z]
            check = sum(z) + 10 * sum(v + d) + 10 * n
            for mask in range(1 << len(z)):
                breaks = [i + 1 for i in range(len(z)) if mask >> i & 1]
                val = sum(z[j - 1] for j in breaks)
                for a, b in zip([0] + breaks, breaks + [n]):
                    val += local_cost(b - a, sum(x[a:b]), sum(v[a:b]) + sum(d[a:b - 1]))
                check = min(val, check)
                counts["删桥子集"] += 1
            assert path_optimum(x, v, z, d) == check
            counts["带权路径"] += 1


def graph(w, h):
    """列出网格内部和通到外界的边。两端记录点号和该端射线号。"""
    result = []
    for y, x in product(range(h), range(w)):
        i = x + w * y
        if x == 0:
            result.append(((i, 0),))
        if y == 0:
            result.append(((i, 2),))
        result.append(((i, 1), (i + 1, 0)) if x + 1 < w else ((i, 1),))
        result.append(((i, 3), (i + w, 2)) if y + 1 < h else ((i, 3),))
    return result


def brute_choices(edges, choices, counts):
    """独立遍历全部边子集，无边付漏点费，有边未按所选方向直通就付结点费。"""
    rays = [0] * len(choices)
    totals = set()
    for mask in range(1 << len(edges)):
        if mask:
            for i, r in edges[(mask & -mask).bit_length() - 1]:
                rays[i] ^= 1 << r
        a = sum(v != 0 and v != direction for v, direction in zip(rays, choices))
        totals.add((a, rays.count(0)))
        counts["直链边子集"] += 1
    return totals


def runs(edges, choices):
    """只按互选相邻边找列，未固定顶点至少有一个选定方向。"""
    nb = {i: [] for i, c in enumerate(choices) if c}
    stops = {i: [] for i in nb}
    through = {i: [] for i in nb}
    for k, edge in enumerate(edges):
        pts = [i for i, ray in edge if choices[i] >> ray & 1]
        for i in pts:
            through[i].append(k)
        if len(pts) == 2:
            a, b = pts
            nb[a].append(b)
            nb[b].append(a)
        elif pts and len(edge) == 2:
            stops[pts[0]].append(next(i for i, _ in edge if i != pts[0]))
    seen = set()
    for p in nb:
        assert len(through[p]) == 2
        if p in seen:
            continue
        stack, block, ends, selected = [p], [], [], set()
        while stack:
            i = stack.pop()
            if i not in seen:
                seen.add(i)
                stack.extend(nb[i])
                block.append(i)
                ends.extend(stops[i])
                selected.update(through[i])
        assert sum(len(nb[i]) for i in block) == 2 * (len(block) - 1)
        assert len(ends) <= 2
        yield block, ends, selected


def check_runs(edges, choices, counts):
    costs = brute_choices(edges, choices, counts)
    chains = list(runs(edges, choices))
    for price, miss in ((1, 1), (2, 1), (3, 2), (5, 1), (11, 3), (63, 1)):
        score = miss * choices.count(0)
        active, nodes = set(), set()
        for block, ends, keep in chains:
            if ends:
                score += min(price, len(block) * miss)
            if not ends or len(block) * miss >= price:
                active.update(keep)
                nodes.update(ends)
        rays = [0] * len(choices)
        for e in active:
            for i, r in edges[e]:
                rays[i] |= 1 << r
        for i, mask in enumerate(rays):
            if i not in nodes:
                assert mask == 0 or mask == choices[i]
        upper = len(nodes) * price + rays.count(0) * miss
        best = min(a * price + h * miss for a, h in costs)
        assert score <= 5 * best <= 5 * upper <= 10 * score
        counts["受阻列定价"] += 1
    counts["方向图"] += 1


def test_runs(counts):
    for w, h in ((1, 1), (2, 1), (3, 1), (2, 2)):
        edges = graph(w, h)
        for choices in product((0, 3, 12), repeat=w * h):
            check_runs(edges, choices, counts)
    # 从矩形边界或内部删边，保留 T 形接头和直行分点。
    edges = graph(2, 2)
    for removed in combinations(range(len(edges)), 2):
        sub = [e for i, e in enumerate(edges) if i not in removed]
        incident = [0] * 4
        for e in sub:
            for i, r in e:
                incident[i] |= 1 << r
        options = [[d for d in (3, 12) if mask & d == d] for mask in incident]
        for choices in product(*options):
            check_runs(sub, choices, counts)
    # 单列长段包含自由端、内部止点和多个固定分点。
    for choices in ((3,) * 5, (0, 3, 3, 3, 0), (3, 12, 3, 12, 3)):
        check_runs(graph(5, 1), choices, counts)

def solve_grid(choices, pins):
    """在非均匀横纵坐标上精确解选定方向的线性方程。"""
    coords = ((-3, 0, 2, 5, 9), (-4, 0, 1, 4, 8))
    points = list(product(range(1, 4), repeat=2))

    def roof(x, y):
        return Q(1000 - coords[0][x] ** 2 - 2 * coords[1][y] ** 2)

    matrix = []
    for i, p in enumerate(points):
        row = [Q(0)] * 10
        row[i] = Q(1)
        if i in pins:
            row[-1] = roof(*p)
        else:
            axis = choices[i]
            line = coords[axis]
            pos = p[axis]
            for sign in (-1, 1):
                q = list(p)
                q[axis] += sign
                q = tuple(q)
                weight = Q(abs(line[pos] - line[pos - sign]), line[pos + 1] - line[pos - 1])
                if q in points:
                    row[points.index(q)] -= weight
                else:
                    row[-1] += weight * roof(*q)
        matrix.append(row)
    original = [r[:] for r in matrix]
    for k in range(9):
        leader = next(i for i in range(k, 9) if matrix[i][k])
        matrix[k], matrix[leader] = matrix[leader], matrix[k]
        divisor = matrix[k][k]
        matrix[k] = [a / divisor for a in matrix[k]]
        for i in range(9):
            if i != k and matrix[i][k]:
                matrix[i] = [a - matrix[i][k] * b for a, b in zip(matrix[i], matrix[k])]
    result = [row[-1] for row in matrix]
    for i, row in enumerate(original):
        assert sum(a * b for a, b in zip(result, row)) == row[-1]
        assert result[i] <= roof(*points[i])
        if i in pins:
            assert result[i] == roof(*points[i])
    return result


def pin_checks(counts):
    for choices in product(range(2), repeat=9):
        old = solve_grid(choices, set())
        for fixed in ({4}, {1, 3, 6}, {0, 2, 4, 5, 7}):
            new = solve_grid(choices, fixed)
            assert all(x <= y for x, y in zip(old, new))
            counts["非均匀网格加点"] += 1


def strip_checks(counts):
    """核对 567 的弦高、真折棱、结点位置和路径费用。"""
    for g in (8, 9, 11, 13, 16, 24, 32, 64, 81, 128):
        width = g
        eta = Q(1, 4 * (width + 1))
        vertices = [i * (g + 1 - i) for i in range(g + 2)]
        slopes = [b - a for a, b in zip(vertices, vertices[1:])]
        assert all(a > b for a, b in zip(slopes, slopes[1:]))
        assert slopes[0] == -slopes[-1] == g

        def chord(x, y):
            return g * eta * y * (1 - 2 * (x - eta * y) / (g + 1))

        for j in range(1, width + 1):
            assert chord(eta * j, j) == g * eta * j
            assert chord(g + 1 + eta * j, j) == -g * eta * j
            for i in range(1, g + 1):
                assert chord(i, j) < vertices[i]
                counts["弦与折棱"] += 1
        for i in range(1, g):
            j = 2 + (i - 1) % (width - 3)
            x = Q(2 * i + 1, 2)
            assert 2 <= j < j + 1 <= width - 1
            for y in (j, j + 1):
                assert chord(x, y) < Q(vertices[i] + vertices[i + 1], 2)
                counts["横链上的接点"] += 1
        exact = path_optimum([width] * g, [0] * g, [width - 4] * (g - 1), [2] * (g - 1))
        assert g <= exact <= local_cost(g, g * width, 2 * (g - 1))
        counts["直带"] += 1


def main():
    counts = Counter()
    bank_checks(counts)
    check_paths(counts)
    test_runs(counts)
    pin_checks(counts)
    strip_checks(counts)
    for label, count in counts.items():
        print(label, count)
    print("整数与有理数核对通过")


if __name__ == "__main__":
    main()
