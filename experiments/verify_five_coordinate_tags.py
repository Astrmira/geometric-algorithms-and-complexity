"""用精确整数核验第十九章的五维标签、原坐标扰动和小规模源点最优值。"""
from itertools import combinations, product
from math import factorial


def inner(x, y):
    return sum(a * b for a, b in zip(x, y, strict=True))


def dist2(x, y):
    return sum((a - b) ** 2 for a, b in zip(x, y, strict=True))


def blocks(length, colors):
    count = length ** 2
    width = colors + 3
    c = 8 * length ** 2
    h = c * (1 + c * c * count ** 2 + 7 * length ** 4)
    roots = []
    labels = []
    for j in range(count):
        b, a = divmod(j, length)
        roots.append((c * j, b, a * a, 2 * a * b, b * b))
        labels.append([a + b * u for u in range(width)])
    tags = {(u, v): (2 * h * v // c, 2 * h * v * (u - length), -h, -h * u, -h * u * u)
            for u in range(width) for v in range(length * width + 1)}
    for j, x in enumerate(roots):
        deviations = {dist2(x, y) - c * c * (i - j) ** 2 for i, y in enumerate(roots)}
        assert min(deviations) >= 0 and max(deviations) <= 28 * length ** 4
        for (u, v), y in tags.items():
            assert inner(x, y) == h * (v * v - (v - labels[j][u]) ** 2)
        for i in range(j):
            assert sum(x == y for x, y in zip(labels[j], labels[i], strict=True)) <= 1
        for u, v in enumerate(labels[j]):
            di = dist2(roots[j], tags[u, v])
            assert all(labels[i][u] == v or dist2(y, tags[u, v]) > di
                       for i, y in enumerate(roots))
    return roots, tags


def separate(sites):
    n = len(sites)
    top = max(abs(x) for p in sites for x in p)
    largest = 2 * n ** 3 + n ** 2
    scale = 4 * (8 * top * largest + 2 * largest * largest + 1)
    result = []
    for i, p in enumerate(sites, 1):
        shift = 2 * n * n * i + i * i
        result.append(tuple(scale * x for x in p[:-1]) + (scale * p[-1] + shift,))
    order = sorted((dist2(sites[i], sites[j]), dist2(result[i], result[j]))
                   for i, j in combinations(range(n), 2))
    assert order[0][1] > 0 and all(x[1] < y[1] for x, y in zip(order, order[1:]))
    return result


def determinant(matrix):
    a = [list(row) for row in matrix]
    prev = sign = 1
    for i in range(len(a) - 1):
        r = next((j for j in range(i, len(a)) if a[j][i]), None)
        if r is None:
            return 0
        if r != i:
            a[i], a[r] = a[r], a[i]
            sign = -sign
        for j in range(i + 1, len(a)):
            for t in range(i + 1, len(a)):
                num = a[j][t] * a[i][i] - a[j][i] * a[i][t]
                assert num % prev == 0
                a[j][t] = num // prev
        prev = a[i][i]
    return sign * a[-1][-1]


def check_generic():
    for d in range(1, 7):
        pts = separate([(x,) * d for x in (0, 0, 1, 2, 3, 3, 4, 4, 5, 10)])
        p = 2 + max(abs(x) for row in pts for x in row) + len(pts) ** d
        scale = 4 * factorial(d + 2) * (48 * d * p ** 2) ** (d + 2)
        pert = [tuple(scale * x + i ** j for j, x in enumerate(row, 1))
                for i, row in enumerate(pts, 1)]
        edges = sorted((dist2(pts[i], pts[j]), dist2(pert[i], pert[j]))
                       for i, j in combinations(range(len(pts)), 2))
        assert all(x[1] < y[1] for x, y in zip(edges, edges[1:]))
        for group in combinations(pert, d + 1):
            assert determinant([(1,) + row for row in group])
        for group in combinations(pert, d + 2):
            assert determinant([(1,) + row + (inner(row, row),) for row in group])


def clique_pair(adjacent):
    # 两个单点色类，只保留非平凡测试。所有标签及其重复描述均参与扰动。
    roots, tags = blocks(2, 2)
    code = [(1, 1), (1, -1), (-1, 1)]
    tests = [(1, 0, -1, 0, 0, 0, 0, 0, 0), (0, 2, -1, 0, 0, 0, 0, 0, 0)]
    if not adjacent:
        tests.append((0, 0, -17, 34, -17, 0, 1, -2, 1))
    features = [(1,) + (x,) * 8 for x in (0, 1)]
    b = 3 + sum(inner(v, v) for v in features)
    a = b ** 2 + b
    d0 = 3 + sum(inner(v, v) for v in tests)
    s = 1 + 4 * max(inner(v, v) for v in [*roots, *tags.values()])
    raw = [(0,) * 12 + v for v in roots]
    raw += [(s * b,) + tuple(s * x for x in f) + (0,) * 7 for f in features]
    for f, w, tag in product(tests, code, tags.values()):
        raw.append((0,) + tuple(s * a * x for x in f)
                   + tuple(s * a * d0 * x for x in w) + tag)
    pts = separate(raw)
    pairs = {(i, j): dist2(pts[i], pts[j]) for i, j in combinations(range(len(pts)), 2)}

    def distance(i, j):
        return 0 if i == j else pairs[min(i, j), max(i, j)]

    # 只枚举最多两条核心边的全部并集，再对每种合法的根边列表核对可行性。
    core = range(len(roots), len(pts))
    for j in range(len(roots)):
        masks = [sum(1 << t for t in core if distance(i, t) < distance(j, t))
                 for i in range(len(pts))]
        covers = {0} | set(masks[len(roots):])
        unions = [set([0]), covers, {u | v for u in covers for v in covers}]
        all_core = sum(1 << t for t in core)
        sides = int(j > 0) + int(j + 1 < len(roots))
        assert all(distance(i, t) > distance(j, t)
                   for i in core for t in range(len(roots)))
        works = False
        for r in range(len(roots)):
            for chosen in combinations([t for t in range(len(roots)) if j != t], r):
                if not all(t == j or any(distance(i, t) < distance(j, t) for i in chosen)
                           for t in range(len(roots))):
                    continue
                assert r >= sides
                residual = all_core
                for i in chosen:
                    residual &= ~masks[i]
                if any(u & residual == residual for u in unions[sides + 2 - r]):
                    works = True
        assert works == adjacent
    return len(pts)


if __name__ == "__main__":
    check_generic()
    for size in (2, 3, 5, 8):
        for k in (2, 3, 6, 12):
            blocks(size, k)
    sizes = [clique_pair(t) for t in (True, False)]
    print(f"五维标签与无等距扰动核验通过，两个实例的点数为 {sizes}，共复核八个源点。")
