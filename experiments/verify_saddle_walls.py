"""用整数平面和有理射线核验鞍面位置、方向选择及薄层预算。"""

from collections import Counter
from fractions import Fraction as F
from itertools import combinations, product
from math import gcd


def minus(x, y):
    return tuple(a - b for a, b in zip(x, y))


def dot(x, y):
    return sum(a * b for a, b in zip(x, y))


def cross(x, y):
    a, b, c = x
    d, e, f = y
    return b*f-c*e, c*d-a*f, a*e-b*d


def check_grid(m, h):
    """行列缩放后可使用整数坐标。任意过三个不共线点的平面都予以枚举。"""
    sites = [(x, y, x*y) for x, y in product(range(h), range(m))]
    planes = set()
    for p, u, v in combinations(sites, 3):
        n = cross(minus(p, u), minus(p, v))
        d = gcd(*n)
        if d == 0:
            continue
        if next(a for a in n if a) < 0:
            d = -d
        planes.add(tuple(a // d for a in n) + (dot(n, p) // d,))
    hits = [sum(dot(z[:3], p) == z[3] for p in sites) for z in planes]
    assert max(hits) == m+h-1
    return len(planes), sum(k == m+h-1 for k in hits)


def bundle(x, y):
    offsets = [F(i, 10000) for i in range(1, 10)]
    n = [(-y-a, -x-a*a, 1) for a in offsets]
    m = [(-a, -x-a*a, 1) for a in offsets]
    for group in [n, m]:
        for p, q, r in combinations(group, 3):
            assert dot(p, cross(q, r)) != 0
    return list(zip(offsets, n, m))


def check_rays():
    """以一对横截直线为换线模板，验证两个偏移符号及选择高低的符号。"""
    count = Counter()
    rho, delta, mu = F(1, 10**10), F(1, 10**13), F(1, 10**18)
    for x, y in product([F(1, 5), F(3, 5)], [F(1, 4), F(3, 4)]):
        probes = list(product(range(-2, 3), repeat=3))
        for v in probes:
            if v == (0, 0, 0):
                continue
            spoiled = 0
            for a, n, m in bundle_table[x, y]:
                nv, mv = dot(n, v), dot(m, v)
                if min(abs(nv), abs(mv)) < F(1, 10000):
                    spoiled += 1
                    continue
                sx, sy = (1 if nv > 0 else -1), (1 if mv > 0 else -1)
                center = x + sy * delta / 2
                distance = (sx * rho - y * (center - x)) / nv
                assert 0 < distance <= 2*rho*10000
                start = center - distance * v[0]
                z0 = start*y + a*start + a*a*y + 10*a
                y1, z1 = y + distance*v[1], z0 + distance*v[2]
                base = x*y1 + a*center + a*a*y1 + 10*a
                assert z1 == base + sx*rho
                assert 0 < start < 1 and 0 < y1 < 1
                for slope in (-1, 1):
                    assert sy*mv - 2*mu*slope*v[0]/delta > 0
                assert dot(cross((1, 0, y+a), v), (0, 1, x+a*a)) != 0
                assert 2*mu*abs(v[0])/abs(mv) < delta/2
                count[sx, sy] += 1
            assert spoiled <= 4
    assert len(count) == 4 and min(count.values()) > 0
    return count


def budgets():
    for k in range(2, 2001):
        size = k // 2
        groups = [min(k+1-i, size) for i in range(0, k+1, size)]
        assert len(groups) <= 4 and sum(groups) == k+1
        assert max(a+b for a, b in product(groups, repeat=2)) <= k
    for h in range(16, 257):
        for g in range(1, 65):
            m = h*g
            s = h // 16
            survives = m*h - s*(m+h-1) - m*(s+1)
            assert 4*survives >= 3*m*h


if __name__ == "__main__":
    plane_count = extremal = 0
    for rows, cols in [(4, 4), (6, 5), (8, 4), (9, 6)]:
        total, maxima = check_grid(rows, cols)
        plane_count += total
        extremal += maxima
    bundle_table = {(x, y): bundle(x, y)
                    for x, y in product([F(1, 5), F(3, 5)], [F(1, 4), F(3, 4)])}
    rays = check_rays()
    budgets()
    print(f"鞍面网格枚举 {plane_count:,} 张不同支撑平面，{extremal:,} 张达到行列上限")
    print(f"逐位置验证 {sum(rays.values()):,} 组射线，四种符号中每种至少 {min(rays.values()):,} 组")
    print("已验证 1,999 份薄层预算和 15,424 份位置剩余量")
