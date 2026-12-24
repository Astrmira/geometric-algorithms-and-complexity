"""第 1454–1457 篇的前缀抽样、公共边和局部三角形计算。"""
from fractions import Fraction as F
from itertools import combinations, product
from math import comb
from random import Random

rng = Random(1457)


def verify_prefixes():
    # 枚举两半等长的带标号样本，不把重合的几何位置合并。
    tests = traces = 0
    for n in range(1, 7):
        for t in range(1, 5):
            rows = [list(range(i, 2*n, t)) for i in range(t)]
            for k in range(1, n+1):
                prefs = [frozenset(z for row, a in zip(rows, lengths) for z in row[:a])
                         for lengths in product(*(range(len(row)+1) for row in rows))
                         if sum(lengths) == k]
                assert len(set(prefs)) == len(prefs) <= comb(k+t-1, t-1)
                hits = 0
                for selection in combinations(range(2*n), n):
                    half = set(selection)
                    available = sum(next((j for j, z in enumerate(row)
                                          if z not in half), len(row)) for row in rows)
                    ok = any(a <= half for a in prefs)
                    assert ok == (available >= k)
                    hits += ok
                    traces += 1
                assert hits * 2**k <= len(prefs) * comb(2*n, n)
                tests += 1
    for t in range(1, 31):
        for k in range(16*t, 32*t+1):
            assert comb(k+t-1, t-1)**2 <= 2**k
            tests += 1
    print("前缀缩短、组合上界、均分位置核验", tests, traces)


def graph(u, v, x):
    return u[1] + (x-u[0]) * (v[1]-u[1]) / (v[0]-u[0])


def median_at(sites, s):
    vals = sorted((p[1]-s*p[0], w) for p, w in sites)
    target = sum(w for _, w in vals)
    a = 0
    for val, w in vals:
        a += w
        if 2*a >= target:
            return val
    raise AssertionError("空表没有中位数")


def verify_medians_and_edges():
    medians = edges = copies = 0
    for _ in range(186):
        a = [((F(i), F(rng.randrange(-80, 81))), rng.randrange(1, 10))
             for i in range(6)]
        b = [((F(i), F(rng.randrange(-80, 81))), rng.randrange(1, 10))
             for i in range(10, 16)]
        slopes = {(q[1]-p[1])/(q[0]-p[0]) for p, _ in a for q, _ in b}
        s = next(s for s in sorted(slopes) if median_at(a, s) == median_at(b, s))
        z = median_at(a, s)
        for side in (-1, 1):
            for block in (a, b):
                assert 2*sum(w for p, w in block if side*(p[1]-s*p[0]-z) >= 0) >= sum(
                    w for p, w in block)
                medians += 1
        for sign in (-1, 1):
            left = [(p[0], sign*p[1]) for p, _ in a]
            right = [(p[0], sign*p[1]) for p, _ in b]
            pairs = list(product(left, right))
            for outside in (False, True):
                query = F(-1) if outside else F(7)
                u, v = max(pairs, key=lambda uv: graph(*uv, query))
                assert all(p[1] <= graph(u, v, p[0]) for p in left)
                assert all((p[1]-graph(u, v, p[0]))*(1 if outside else -1) >= 0
                           for p in right)
                xs = [F(-10), F(-3, 5), F(0)] if outside else [F(5), F(19, 3), F(9), F(10)]
                for x in xs:
                    vals = [graph(i, j, x) for i, j in pairs]
                    assert graph(u, v, x) == max(vals)
                    edges += 1
                    y = max(vals) + F(7, 9)
                    lo, hi = y-max(vals), y-min(vals)
                    for height in (lo/2, hi*2, (lo+hi)/2):
                        assert min(vals) <= y-height/2 <= max(vals)+3*lo/4
                        copies += 1
    print("带权中位线、内外公共边、放宽后的竖移", medians, edges, copies)


def verify_triangles():
    old = fine = 0
    for c in map(F, (-7, 0, 15)):
        for m in map(F, (1, 3, 21)):
            for width in (m/5, m/2, m):
                for left in (c+m, c+m+3):
                    b = c + 2*(left+width-c)
                    for j in range(4):
                        x0 = left + j*width/4
                        for a, r in product(range(13), repeat=2):
                            x = x0 + a*width/48
                            xp = x0 + r*width/48
                            assert min((x-c)/(xp-c), (b-x)/(b-xp)) >= F(3, 4)
                            fine += 1
                            x = left + a*width/12
                            xp = left + r*width/12
                            assert min((x-c)/(xp-c), (b-x)/(b-xp)) >= F(1, 2)
                            old += 1
    print("原横距档、四等分档的端点内插", old, fine)


def floor_bin(x):
    assert x > 0
    j = x.numerator.bit_length()-x.denominator.bit_length()
    if F(2)**j > x:
        j -= 1
    assert F(2)**j <= x < F(2)**(j+1)
    return j


def verify_local_moves():
    counts = [0, 0, 0]
    for power in range(-8, 9):
        delta = F(2)**power
        for ratio in (F(1, 16), F(1), F(1024), F(2)**22):
            m = ratio*delta
            w = min(m, delta)/1024
            for order, side in product((-1, 1), repeat=2):
                for _ in range(12):
                    p, u = sorted([m + rng.randrange(13)*w/12,
                                   m + (rng.randrange(13)+F(1, 3))*w/13])
                    if order < 0:
                        p, u = u, p
                    v = m+w+delta if side > 0 else m-delta
                    if v <= 0:
                        continue
                    max_y = v/m if side > 0 else F(2)
                    y0 = F(rng.randrange(128, 256), 256)
                    y = y0 + F(rng.randrange(2), 256)
                    yy = y0 + F(rng.randrange(2), 256)
                    for far in (F(0), max_y, max_y/3):
                        val = y-graph((u, yy), (v, far), p)
                        assert abs(val) <= F(1, 64)
                        counts[0] += 1
                        if not val:
                            continue
                        area = abs((p-u)*(far-yy)-(v-u)*(y-yy))
                        assert area == abs(val)*abs(v-u)
                        j = floor_bin(area)
                        assert any(abs(val)/2 <= F(2)**j0/delta <= 2*abs(val)
                                   for j0 in (j-1, j))
                        counts[1] += 1
                        if val > 0:
                            for d in (val/2, 2*val):
                                assert 0 <= y-2*d <= y-val
                                counts[2] += 1
    print("近簇高度误差、面积档、共同梯形中的竖移", *counts)


def verify_extreme_counts():
    total = 0
    for r in range(2, 14):
        us = [(-F(2)**(-5*r*i), F(0)) for i in range(1, r+1)]
        vs = [(1+F(j, r+1), (1+F(j, r+1))*2**(4*j)) for j in range(1, r+1)]
        for m in (-1, 0, 1):
            dx = m * F(2)**(-10*r*r)
            vals = sorted(abs(graph(u, v, dx)-dx) for u, v in product(us, vs))
            assert len(vals) == r*r and all(b > 4*a for a, b in zip(vals, vals[1:]))
            total += len(vals)
    print("二次个两两分离的区间及中心小扰动", total)


if __name__ == "__main__":
    verify_prefixes()
    verify_medians_and_edges()
    verify_triangles()
    verify_local_moves()
    verify_extreme_counts()
