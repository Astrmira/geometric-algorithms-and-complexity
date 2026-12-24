"""用整数和有理数核对祖先分界、根表示及平行截面的局部删棱公式。"""

from fractions import Fraction as Q
from itertools import combinations, product
from math import lcm
from random import Random

from weighted_cutting import dot, normal


def check_paths(rng):
    """逐段重算透视路径在二分树上满足的严格符号。"""
    tests = carried = local_only = 0
    for _ in range(110):
        a0, a1 = (rng.randrange(65) for _ in range(2))
        t0, t1 = (Q(rng.randrange(9), 8) for _ in range(2))
        if not t0 and not t1:
            continue

        def shore(z):
            den = (1-z)*t0+z*t1
            if not den:
                return Q(a0 if t0 else a1)
            return ((1-z)*t0*a0+z*t1*a1)/den

        for depth in range(1, 7):
            width = 64 >> depth
            cuts = [Q(0), Q(1)]
            for i in range(width, 64, width):
                f0, f1 = (a0-i)*t0, (a1-i)*t1
                if f0*f1 < 0:
                    cuts.append(f0/(f0-f1))
            cuts.sort()
            keep = set()
            for a, b in zip(cuts, cuts[1:]):
                x, y, w = shore(a), shore(b), shore((a+b)/2)
                lo = int(w//width)*width
                if w == 64:
                    lo -= width
                hi = lo+width
                if w in (lo, hi) and 0 < w < 64:
                    continue
                local_only += 1
                tests += 1
                assert lo <= min(x, y, w) <= max(x, y, w) <= hi
                # 父结点切一次，另一端若是旧分界，必须在祖先表中仍能找到。
                if 0 < lo and hi < 64 and x != y and {x, y} == {lo, hi}:
                    assert w == (hi-w)*lo/width+(w-lo)*hi/width
                    assert (lo//width) % 2 or (hi//width) % 2
                    carried += 1
                else:
                    assert a == 0 or b == 1
                    keep.add(lo)
            assert len(keep) <= 2
    assert carried > 100 and local_only > carried
    print("透视路径区间、需同时保留祖先分界的中段", tests, carried)


def cube(d):
    all_points = list(product((0, 1), repeat=d))
    edges = [(p, p[:i]+(1,)+p[i+1:])
             for p in all_points for i in range(d) if p[i] == 0]
    return all_points, edges


def section(edges, z, level, active):
    """把实际截面和只按开带邻接保留的点分开生成。"""
    full, kept = set(), set()
    for u, v in edges:
        if z[u] > z[v]:
            u, v = v, u
        if z[u] <= level <= z[v]:
            p = tuple(Q((z[v]-level)*x+(level-z[u])*y, z[v]-z[u])
                      for x, y in zip(u, v))
            full.add(p)
            if u in active or v in active:
                kept.add(p)
    return full, kept


def integer_tables(tables):
    scale = lcm(*(x.denominator for s in tables for p in s for x in p))
    return tuple({tuple(int(x*scale) for x in p) for p in s} for s in tables), scale


def inequalities(points):
    """三维满维时由全部非退化三元组求支撑半空间。"""
    forms = set()
    for a, b, c in combinations(sorted(points), 3):
        n = normal(a, b, c)
        if not any(n):
            continue
        h = dot(n, a)
        ds = [dot(n, p)-h for p in points]
        if min(ds) == max(ds):
            return ()
        if max(ds) == 0:
            forms.add((n, h))
        if min(ds) == 0:
            forms.add((tuple(-u for u in n), -h))
    return sorted(forms)


def check_membership(tables, scale):
    shapes = [inequalities(s) for s in tables]
    if not all(shapes):
        return 0, 0
    trials = gains = 0
    for point in product(range(7), repeat=3):
        x = tuple(a*scale for a in point)
        k, c, b, a = [all(dot(n, x) <= 6*h for n, h in shape) for shape in shapes]
        assert (c and not k) == (a and not b)
        trials += 1
        gains += int(c and not k)
    return trials, gains


def check_slabs(rng):
    hits = probes = drop = visited = grid = gain = 0
    for d in range(3, 9):
        vertices, edges = cube(d)
        for case in range(4 if d == 3 else 2):
            # 首组用二进制高度产生大量贯通长棱，再用不同正负号及非均匀高度。
            while True:
                normal_z = (tuple(2**i for i in range(d)) if case == 0 else
                            tuple(rng.randrange(-3000, 3001) for _ in range(d)))
                z = {p: dot(normal_z, p) for p in vertices}
                levels = sorted(set(z.values()))
                if len(levels) == len(vertices):
                    break
            directions = [tuple(rng.randrange(-9, 10) for _ in range(d)) for _ in range(6)]
            if d == 3:
                directions += list(product(range(-2, 3), repeat=3))
            intervals = [(0, len(levels)-1)]
            if d == 3:
                intervals += list(combinations(range(len(levels)), 2))
            while intervals:
                next_level = []
                for left, right in intervals:
                    if right-left <= 1:
                        continue
                    mid = (left+right)//2
                    a, c, b = (levels[i] for i in (left, mid, right))
                    active = {p for p in vertices if a < z[p] < b}
                    u, u0 = section(edges, z, a, active)
                    w, w0 = section(edges, z, c, active)
                    v, v0 = section(edges, z, b, active)
                    assert u0 and v0 and w0
                    assert len(u0)+len(w0)+len(v0) <= (2*d+1)*len(active)
                    tables, scale = integer_tables((u | v, u | w | v, u0 | v0, u0 | w0 | v0))
                    drop += len(tables[1])-len(tables[3])
                    visited += 1
                    if d == 3:
                        count, increased = check_membership(tables, scale)
                        grid += count
                        gain += increased
                    for f in directions:
                        k_val, c_val, b_val, a_val = (
                            max(dot(f, p) for p in s) for s in tables)
                        if c_val > k_val or a_val > b_val:
                            assert c_val == a_val and k_val == b_val
                            hits += 1
                        probes += 1
                    if d != 3:
                        next_level.extend(((left, mid), (mid, right)))
                intervals = next_level
    assert hits and drop and grid and gain
    print("三至八维高度带、略去的截面点、支撑方向、严格增益", visited, drop, probes, hits)
    print("三维有理网格上的成员关系、确在新增部分", grid, gain)


def main():
    if not __debug__:
        raise RuntimeError("请保留断言")
    rng = Random(11691172)
    check_paths(rng)
    check_slabs(rng)
    print("通过。有限核对不替代一般证明。")


if __name__ == "__main__":
    main()
