"""精确复核第一批原边墙的截停、竖向接缝和按比例抬升的三角形。"""

from collections import Counter
from fractions import Fraction as F
from itertools import combinations
from random import Random

from verify_continuous_channels import family, value
from verify_crossed_channels import arrangement, contacts, row, window


counts = Counter()
WIDTH = 100
HEIGHT = 2_000_000
FRAME = {-2: (-WIDTH, WIDTH, 0, -HEIGHT), -1: (-WIDTH, WIDTH, 0, HEIGHT)}


def switch(ell, other):
    return F(other[1]-ell[1], ell[0]-other[0])


def boundary(a, b):
    k = F(b[1]-a[1], b[0]-a[0])
    return k, a[1] - k*a[0]


def substitute(z, ell):
    return z[0]+ell[0]*z[1], z[2]+ell[1]*z[1]


def trace(triangle, ell):
    points, z = triangle
    sides = [y-ell[0]*x-ell[1] for x, y in points]
    assert all(sides)
    borders = []
    for i, j in combinations(range(3), 2):
        if sides[i]*sides[j] < 0:
            # 直接按符号距离插值，允许投影边平行于纵坐标轴。
            t = F(sides[i], sides[i]-sides[j])
            borders.append(points[i][0]+t*(points[j][0]-points[i][0]))
    if not borders:
        return None
    assert len(borders) == 2
    return min(borders), max(borders), *substitute(z, ell)


def make_edges(triangles):
    edges = []
    for i, (pts, z) in enumerate(triangles):
        for a, b in combinations(pts, 2):
            ell = boundary(a, b)
            e = (*sorted([a[0], b[0]]), *substitute(z, ell))
            table = {j: s for j, tri in enumerate(triangles)
                     if i != j and (s := trace(tri, ell)) is not None}
            lines, bands = arrangement(table, FRAME)
            hits = contacts(lines, bands, e)
            counts["通道经过真面横穿后继续"] += sum(
                (e[0] < l and b.spans[0][0] < l) + (r < e[1] and r < b.spans[-1][1])
                for b, (l, r) in hits)
            edges.append((i, e, ell, lines, hits))
    return edges


def span_at(b, lines, x):
    for u, v, lo, hi in b.spans:
        if u <= x <= v:
            return value(lines[lo], x), value(lines[hi], x)
    raise AssertionError("越过通道定义域")


def build(edges, order):
    panels = {}
    for i in order:
        _, _, ell, lines, hits = edges[i]
        walls = []
        for b, (l, r) in hits:
            left, right = b.spans[0][0], b.spans[-1][1]
            for j, built in panels.items():
                x = switch(ell, edges[j][2])
                if not (left < x < l or r < x < right):
                    continue
                low, high = span_at(b, lines, x)
                for earlier, a, d in built:
                    if not a <= x <= d:
                        continue
                    y, z = span_at(earlier, edges[j][3], x)
                    if max(low, y) < min(high, z):
                        assert y <= low and high <= z
                        if x < l:
                            left = x
                        else:
                            right = x
                        counts["严格侧向截停"] += 1
                        break
            walls.append((b, left, right))
        panels[i] = walls
    return panels


def rays(edges, panels, i, x, z):
    left = right = False
    for b, a, c in panels[i]:
        if a <= x <= c:
            u, v = span_at(b, edges[i][3], x)
            if u < z < v:
                left |= a < x
                right |= x < c
    return left, right


def check_join(edges, panels):
    for i, j in combinations(range(len(edges)), 2):
        x = switch(edges[i][2], edges[j][2])
        if not -WIDTH < x < WIDTH:
            continue
        levels = {-HEIGHT, HEIGHT}
        for k in (i, j):
            _, e, _, lines, _ = edges[k]
            levels.update(value(s, x) for s in [e, *lines.values()] if s[0] <= x <= s[1])
        heights = sorted(levels)
        for lo, hi in zip(heights, heights[1:]):
            z = F(lo+hi, 2)
            a, b = rays(edges, panels, i, x, z), rays(edges, panels, j, x, z)
            if any(a) or any(b):
                assert all(a) or all(b)
                counts["两墙都有接触"] += int(any(a) and any(b))
                counts["接缝仅一面贯穿"] += int(all(a) != all(b))
                counts["正长竖向扇区"] += 1

    for i, (_, e, _, lines, hits) in enumerate(edges):
        # 截面中凡邻接原边的列，在截停后仍须保留完整空隙。
        for b, (l, r) in hits:
            for a, c, u, v in b.spans:
                left, right = max(a, l), min(c, r)
                if left < right:
                    x = F(left+right, 2)
                    assert value(lines[u], x) < value(e, x) < value(lines[v], x)
                    active = [segment for segment in panels[i]
                              if segment[0] is b and segment[1] < x < segment[2]]
                    assert len(active) == 1
                    counts["直接射线整列"] += 1


def wall_checks(rng):
    for n in (4, 6, 9, 12):
        for _ in range(5):
            xx = iter(rng.sample(range(-80000, 80001), 3*n))
            triangles = []
            for _ in range(n):
                pts = [(F(next(xx), 1000), F(rng.randint(-70000, 70000), 1000)) for _ in range(3)]
                z = tuple(F(rng.randrange(-85000, 85000), d) for d in (1000, 1000, 27))
                triangles.append((pts, z))
            edges = make_edges(triangles)
            order = list(range(len(edges)))
            for _ in range(4):
                rng.shuffle(order)
                check_join(edges, build(edges, order))
                counts["空间墙顺序"] += 1


def bits(n, mask):
    return [i for i in range(n) if mask >> i & 1]


def expectations(pool, s, costs, probabilities):
    # 小输入按子集大小合并独立选择的精确权，和按顺序的动态规划分开。
    other = pool ^ (1 << s)
    m = other.bit_count()
    totals = Counter()
    part = other
    while part:
        totals[part.bit_count()] += costs[s, part]
        part = (part-1) & other
    return [sum(t*p**k * (1-p)**(m-k) for k, t in totals.items()) for p in probabilities]


def common_order(n, costs):
    grid = [F(j, n**3) for j in range(n*n, n**3+1)]
    weights = [F(1) for _ in grid]
    pool = (1 << n)-1
    order = []
    logn = (n+1).bit_length()
    while pool:
        candidates = {}
        for s in bits(n, pool):
            vals = expectations(pool, s, costs, grid)
            factors = [F(c, p*n*logn) for p, c in zip(grid, vals)]
            candidates[s] = sum(w*x for w, x in zip(weights, factors)), factors
        s = min(candidates, key=lambda i: candidates[i][0])
        assert candidates[s][0]*len(candidates) <= sum(v[0] for v in candidates.values())
        weights = [w*(1+x) for w, x in zip(weights, candidates[s][1])]
        order.append(s)
        pool ^= 1 << s
        counts["同时排序的门槛步"] += len(grid)
    return order


def lifting_checks(rng):
    for n in (5, 6, 7):
        for _ in range(3):
            segs, _ = family(rng, n)
            full = dict(enumerate(segs))
            frame = window(full)
            costs = {}
            subsets = range(1 << n)
            for mask in subsets:
                lines, bands = arrangement({i: full[i] for i in bits(n, mask)}, frame)
                for i in bits(n, ((1 << n)-1) ^ mask):
                    costs[i, mask] = len(row(lines, bands, full[i])[0])
            order = common_order(n, costs)
            # 本组有限输入的所有真交点横坐标由小整数产生，取远小于其最小间距的扰动。
            m = 10**5
            areas = {}
            for rank, i in enumerate(order):
                a, b, k, t = full[i]
                h = F(1, 10**(17*(n-1-rank)))
                areas[i] = ([(a, -h), (b, -h), (b, m*h)], (k, 0, t))
            for rank, i in enumerate(order):
                high = sum(1 << j for j in order[rank+1:])
                pts, _ = areas[i]
                for j in (1, 2):
                    ell = boundary(pts[0], pts[j])
                    pieces = {k: line for k in full if k != i
                              and (line := trace(areas[k], ell)) is not None}
                    for mask in subsets:
                        if mask >> i & 1:
                            continue
                        actual = {k: v for k, v in pieces.items() if mask >> k & 1}
                        lines, bands = arrangement(actual, frame)
                        value_ = len(row(lines, bands, full[i])[0])
                        expected = costs[i, mask & high]
                        assert value_ <= expected, (i, mask, j, full, order)
                        if not mask & ~(high | (1 << i)):
                            assert value_ == expected
                        counts["提升后的非零换线"] += value_
                        counts["提升切片与子表比较"] += 1
                # 第三条投影边是 x=b_i，沿它的非空截段高度必须两两分离。
                x = full[i][1]
                heights = [value(s, x) for k, s in full.items() if k != i and s[0] < x < s[1]]
                assert len(heights) == len(set(heights))


def main():
    rng = Random(268270)
    wall_checks(rng)
    lifting_checks(rng)
    print("三维通道接缝与共同排序提升复核通过")
    for key in sorted(counts):
        print(f"{key} {counts[key]:,}")
    assert counts["严格侧向截停"] and counts["接缝仅一面贯穿"] and counts["提升后的非零换线"]


if __name__ == "__main__":
    main()
