"""逐片核验四面体开冲突、重心、竖直面和独立角对的覆盖。"""
from collections import Counter
from fractions import Fraction as F
from itertools import combinations
from random import Random

from moving_prisms import area, clip, cross, dot, sub


BASE = [(0, 0), (1, 0), (0, 1)]
PAIRS = [(0, 1), (1, 2), (2, 0)]


def determinant(a, b, c):
    return dot(a, cross(b, c))


def plane(a, b, c):
    normal = cross(sub(b, a), sub(c, a))
    return lambda p: dot(normal, sub(p, a))


def det2(a, b, p):
    return (b[0]-a[0])*(p[1]-a[1])-(p[0]-a[0])*(b[1]-a[1])


def bary(t):
    return (1-t[0]-t[1], t[0], t[1])


def lower_or_upper(corner, columns):
    # 每列顺次给投影两坐标、底高和上端高度。
    return [row[:2]+(row[corner],) for row in columns]


def face_data(face, triangle):
    sign = det2(*triangle)
    if sign < 0:
        triangle = triangle[::-1]
    assert det2(*triangle) > 0
    boundaries = [tuple(det2(triangle[i], triangle[j], p) for p in face) for i, j in PAIRS]
    s = plane(*triangle)
    condition = [
        tuple((-1 if corner == 2 else 1)*s(p) for p in lower_or_upper(corner, face))
        for corner in (2, 3)
    ]
    return boundaries, condition


def strict_polygon(rows):
    result = list(BASE)
    for row in rows:
        if max(row) <= 0:
            return []
        result = clip(result, lambda p: dot(bary(p), row))
    return result if area(result) else []


def signs(poly, values):
    v = [dot(bary(t), values) for t in poly]
    return bool(v) and min(v) < 0 < max(v)


def open_interval(rows, i, j):
    a, b = 0, 1
    for row in rows:
        u, v = row[i], row[j]
        if max(u, v) <= 0:
            return False
        if u < 0:
            a = max(a, F(-u, v-u))
        if v < 0:
            b = min(b, F(u, u-v))
    return a < b


def vertex_inside(face, point):
    den = det2(*face)
    if den == 0:
        return False
    lam = [F(det2(face[i-2], face[i-1], point), den) for i in range(3)]
    assert sum(lam) == 1
    lo, hi = [dot(lam, [p[j] for p in face]) for j in (2, 3)]
    return min(lam) > 0 and lo < point[2] < hi


def check_face(face, triangle, stats):
    rows, (lo, hi) = face_data(face, triangle)
    d = strict_polygon(rows)
    if not signs(d, lo):
        return False
    stats["横穿"] += 1
    stats["竖直"] += det2(*face) == 0
    fixed = signs(d, hi)
    general = bool(strict_polygon(rows+[lo, hi]))
    assert fixed or general
    part = rows+[lo, hi]
    single = any(all(v[i] > 0 for v in part) for i in range(3))
    double = any(open_interval(part, i, j) for i, j in PAIRS)
    inside = any(vertex_inside(face, p) for p in triangle)
    if fixed:
        stats["固定"] += 1
    elif single:
        stats["单角"] += 1
    elif double:
        stats["角对"] += 1
    elif inside:
        stats["顶点"] += 1
    else:
        # 最大值点只能是上端等号或投影恰好退化的边界命中。
        t = max(d, key=lambda q: dot(bary(q), lo))
        lam = bary(t)
        assert dot(lam, lo) > 0
        support = sum(x > 0 for x in lam)
        incident = sum(dot(v, lam) == 0 for v in rows)
        assert dot(lam, hi) == 0 or (support == 1 and incident > 0) or (support == 2 and incident > 1)
        stats["等号例外"] += 1
    return True


def check_cell(cell, triangle, stats):
    tet = lower_or_upper(2, cell)
    assert determinant(*(sub(t, tet[0]) for t in tet[1:]))
    cuts = []
    for ids in combinations(range(4), 3):
        other = 6-sum(ids)
        plane_test = plane(*(tet[j] for j in ids))
        sign = 1 if plane_test(tet[other]) > 0 else -1
        cuts.append([sign*plane_test(p) for p in triangle])
    if not strict_polygon(cuts):
        return
    stats["开部"] += 1
    center = all(sum(v) > 0 for v in cuts)
    through = any(plane(*triangle)(p) == 0 for p in tet)
    fs = [check_face([cell[j] for j in ids], triangle, stats) for ids in combinations(range(4), 3)]
    assert center or through or any(fs)
    if center and not any(fs):
        stats["仅重心"] += 1


def main():
    rand = Random(20261223)
    stats = Counter()
    cells = [
        [(0, 0, 0, 8), (8, 0, 0, 7), (0, 8, 0, 9), (1, 2, 9, 10)],
        [(0, 0, 0, 1), (8, 0, -1, 8), (5, 0, 9, 9), (1, 5, 2, 10)],
        [(0, 0, -1, 7), (0, 0, 7, 9), (6, 0, 0, 1), (0, 6, 0, 1)],
        [(0, 0, -1, -1), (9, 0, 1, 1), (9, 8, 3, 3), (0, 8, 8, 8)],
    ]
    for _ in range(2100):
        tri = [tuple(rand.randrange(-4, 13) for _ in range(3)) for _ in range(3)]
        if det2(*tri):
            for cell in cells:
                check_cell(cell, tri, stats)
                stats["总对数"] += 1
    check_cell(cells[0], [(1, 1, 1), (2, 1, 1), (1, 2, 1)], stats)
    stats["总对数"] += 1
    assert all(stats[key] for key in ("仅重心", "固定", "单角", "角对", "顶点", "竖直", "等号例外"))
    print("逐面核验　"+"，".join(f"{k} {stats[k]}" for k in sorted(stats))+"。")


if __name__ == "__main__":
    main()
