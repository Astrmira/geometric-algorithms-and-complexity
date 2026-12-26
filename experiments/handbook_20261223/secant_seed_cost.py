"""核对两邻居生成的割边计数、规模指数与射影清单拉回的微分秩。"""

from fractions import Fraction as Q
from itertools import combinations, product
from math import gcd


def check_cuts():
    """遍历小二分图及已知集，不假设两侧平衡、连通或度数一致。"""
    count = 0
    n = 7
    possible = list(product(range(3), range(3, n)))
    for mask in range(1 << len(possible)):
        edges = [(i, j) for k, (i, j) in enumerate(possible) if mask >> k & 1]
        neighbors = [0]*n
        for i, j in edges:
            neighbors[i] |= 1 << j
            neighbors[j] |= 1 << i
        degrees = [row.bit_count() for row in neighbors]
        for known in range(1 << n):
            new = known
            for i, row in enumerate(neighbors):
                if (row & known).bit_count() >= 2:
                    new |= 1 << i
            cut = touch = internal = 0
            for i, j in edges:
                x, y = known >> i & 1, known >> j & 1
                cut += x != y
                touch += x or y
                internal += (new >> i & 1) & (new >> j & 1)
            moved = sum(d for i, d in enumerate(degrees) if (new ^ known) >> i & 1)
            assert touch <= internal + n-new.bit_count()
            assert moved >= cut-(n-new.bit_count())
            if cut >= 4*(n-known.bit_count()):
                assert 4*moved >= 3*cut
            count += 1
    print("割边及一轮生成量通过，图与已知集组合数", count)


def cross(x, y):
    return (x[1]*y[2]-x[2]*y[1], x[2]*y[0]-x[0]*y[2], x[0]*y[1]-x[1]*y[0])


def dot(x, y):
    return sum(a*b for a, b in zip(x, y, strict=True))


def normalize(x):
    scale = gcd(*x)
    if next(z for z in x if z) < 0:
        scale = -scale
    return tuple(z//scale for z in x)


def rank(rows):
    pivots = {}
    for row in rows:
        for col in sorted(pivots):
            if row[col]:
                row = [a-row[col]*b for a, b in zip(row, pivots[col], strict=True)]
        k = next((j for j, u in enumerate(row) if u), None)
        if k is not None:
            pivots[k] = [u/row[k] for u in row]
    return len(pivots)


def check_grid(h, expected):
    """保留正方形四角，另给三个活动种子，用两列叉积求值并传递六个偏导。"""
    points = [(*xy, 1) for xy in product(range(h+1), repeat=2)]
    lines = sorted({normalize(cross(a, b)) for a, b in combinations(points, 2)})
    columns = points+lines
    edges = [(i, j) for i, point in enumerate(points)
             for j, line in enumerate(lines, len(points)) if not dot(point, line)]
    incident = [[] for _ in columns]
    for i, j in edges:
        incident[i].append(j)
        incident[j].append(i)
    seeds = ((0, 0), (0, h), (h, 0), (h, h), (1, 1), (2, 1), (1, 2))
    initial = [points.index((x, y, 1)) for x, y in seeds]
    size = 2*(len(initial)-4)
    zero = (Q(0),)*3
    deriv = {v: [zero]*size for v in initial}
    for k, i in enumerate(initial[4:]):
        for r in range(2):
            deriv[i][2*k+r] = tuple(Q(j == r) for j in range(3))

    depth = 0
    defining = set()
    while len(deriv) < len(columns):
        new = {}
        for i, target in enumerate(columns):
            if i in deriv:
                continue
            ns = [v for v in incident[i] if v in deriv]
            if len(ns) < 2:
                continue
            a, b = ns[:2]
            defining.update((min(i, j), max(i, j)) for j in (a, b))
            v, w = columns[a], columns[b]
            x = cross(v, w)
            j = max(range(3), key=lambda z: abs(target[z]))
            scale = Q(x[j], target[j])
            assert scale and tuple(u/scale for u in x) == target
            new[i] = []
            for dv, dw in zip(deriv[a], deriv[b], strict=True):
                first, second = cross(dv, w), cross(v, dw)
                dx = [r+s for r, s in zip(first, second, strict=True)]
                ds = dx[j]/target[j]
                gradient = tuple((r-s*ds)/scale for r, s in zip(dx, target, strict=True))
                assert gradient[j] == 0
                new[i].append(gradient)
        assert new, "两邻居生成提前停止"
        depth += 1
        deriv.update(new)
    rows = []
    for i, j in edges:
        row = [dot(u, columns[j])+dot(v, columns[i])
               for u, v in zip(deriv[i], deriv[j], strict=True)]
        if (i, j) in defining:
            assert not any(row)
        rows.append(row)
    reduced = rank(rows)
    assert (len(columns), len(edges), depth) == expected
    assert reduced == size == 6
    print("网格边长", h+1, "点线总数", len(columns), "旗数", len(edges),
          "轮数", depth, "种子方程秩", reduced)


def check_powers():
    # 分块时 r 的指数是六分之一。末块超出门槛的损失与子块度数的三次方相消。
    cut = Q(1, 6)
    assert -3*cut-3*(1-cut) == -3
    child = Q(27, 10)*Q(4, 5)
    first = Q(1485, 1000)+child/2
    second = Q(1485, 1000)+first/2
    assert child+Q(99, 100) > Q(301, 100)
    assert first > Q(256, 100) and second > Q(27, 10)
    p = Q(11, 20)
    power = 2-2*p
    assert power == Q(9, 10)
    assert 20*(4+power/2) == 89
    assert 90*p + Q(1, 2) < 51
    relative = -power+2*(Q(2, 3)-p)
    assert relative == Q(-2, 3) and -3*relative/2 == 1
    print("递归成本、两轮增长和相对密度指数通过")


if __name__ == "__main__":
    check_cuts()
    check_powers()
    for side, values in enumerate(((78, 148, 7), (165, 340, 5), (342, 724, 7),
                                   (585, 1284, 7), (1002, 2220, 7)), 3):
        check_grid(side, values)
