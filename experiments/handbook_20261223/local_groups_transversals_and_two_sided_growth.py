"""用有限整数表、有理数和全部小图复核行内与共点分组推导。"""

from fractions import Fraction as Q
from itertools import combinations, product
from math import isqrt
from random import Random


def check_cover_budget():
    """核对两种颜色计数中各个误差项的指数。"""
    cases = 0
    for i in range(1, 50):
        delta = Q(i, 100)
        eps = min(Q(1, 4), delta) / 21
        t = (1 + delta) / 2
        assert 1 - delta < 1 - delta / 2 < 1
        for j in range(51):
            q = 2 - eps + Q(j, 50) * (3 - t - (2 - eps))
            r, w = q + eps, 3 - q
            assert w >= t
            one = (r + 2*w - 3*t - 3, r + w - t - 3)
            two = (2*r + 2*w - 3*t - 5, 2*r + w - t - 5)
            assert one == (eps + 3 - q - 3*t, eps - t)
            assert two == (2*eps + 1 - 3*t, 2*eps + q - 2 - t)
            assert max(one + two) < 0
            cases += 1
    assert 1 - 2*Q(1, 2) == 0
    return cases


def check_grid(m=6):
    """在一份完整的整数窗口中检查所有外点、第三行和组对。"""
    rand = Random(2050)
    lines = list(product(range(1, m+1), range(1, m*m+1)))
    points = list(product(range(1, m+1), range(1, 3*m*m+1)))
    rows = {(s, b): [(x, s*x+b) for x in range(1, m+1)] for s, b in lines}
    owners = {p: set() for p in points}
    for i in lines:
        for p in rows[i]:
            owners[p].add(i)
    assert sum(map(len, owners.values())) == m**4
    groups = {}
    count = isqrt(m-1) + 1
    for i in lines:
        rand.shuffle(rows[i])
        groups[i] = [set(rows[i][r::count]) for r in range(count)]
        assert max(map(len, groups[i])) - min(map(len, groups[i])) <= 1
    d = 2*max(sum(a % k == 0 for k in range(1, a+1)) for a in range(1, 5*m*m+1))
    exterior = 0
    for i in lines:
        s, b = i
        for x, y in points:
            value = y - s*x - b
            if value == 0:
                continue
            exterior += 1
            slopes = set()
            for q in rows[i]:
                for j in owners[x, y] & owners[q]:
                    z = j[0] - s
                    assert z not in slopes and value == z * (x - q[0])
                    slopes.add(z)
            assert len(slopes) <= d
    group_pairs = 0
    max_third = 0
    for i, j in combinations(lines, 2):
        common = set(rows[i]) & set(rows[j])
        assert len(common) <= 1
        for g, h in product(groups[i], groups[j]):
            edges = []
            produced = set()
            for p, q in product(sorted(g), sorted(h)):
                if p == q:
                    continue
                through = owners[p] & owners[q]
                assert len(through) <= 1
                produced.update(through)
                if through and p not in common and q not in common:
                    edges.append((p, q))
            assert len(produced - {i, j}) == len(edges)
            used = set()
            for p, q in edges:
                if p not in used and q not in used:
                    used.update((p, q))
            assert all(p in used or q in used for p, q in edges)
            assert len(edges) <= len(used) * d
            max_third = max(max_third, len(edges))
            group_pairs += 1
    assert max_third > 0
    return exterior, group_pairs, max_third


def check_open_neighborhoods():
    """穷举六个顶点的无向图，分组中允许经过不合格的中间点。"""
    vertices = range(6)
    pairs = list(combinations(vertices, 2))
    cases, max_distance = 0, 0
    for mask in range(1 << len(pairs)):
        adj = [set() for _ in vertices]
        for i, (x, y) in enumerate(pairs):
            if mask >> i & 1:
                adj[x].add(y)
                adj[y].add(x)
        for t in (1, 2, 3, 4, 5):
            centers = {}
            for x in vertices:
                if len(adj[x]) < t:
                    continue
                chosen = next((z for z in centers if adj[x] & adj[z]), x)
                centers.setdefault(chosen, set()).add(x)
            assert t*len(centers) <= 6
            for members in centers.values():
                for p, q in combinations(sorted(members), 2):
                    reach = {p}
                    for step in range(1, 5):
                        reach = reach.union(*(adj[x] for x in reach))
                        if q in reach:
                            max_distance = max(max_distance, step)
                            break
                    assert q in reach
            cases += 1
    assert max_distance == 4
    return cases, max_distance


def check_growth():
    """逐次计算双向更新的分段仿射指数，核对两个不动值。"""
    def f(c, x):
        return min(x+c, (x+3*c)/2)

    passed = 0
    for i, j in product(range(1, 21), repeat=2):
        a, b = Q(i, 20), Q(j, 20)
        xp, yp = 2*b+a, 2*a+b
        assert f(a, xp) == yp and f(b, yp) == xp
        x = Q(0)
        for _ in range(32):
            y = f(a, x)
            z = f(b, y)
            assert x <= z <= xp and y <= yp
            x = z
        assert max(xp-x, yp-y) < Q(1, 10**7)
        assert (max(x, y) > 1) == (max(xp, yp) > 1)
        passed += 1
    return passed


def check_elimination():
    """同一未知数在两次读数中取平方和立方，检查归一化和重根。"""
    def residual(u, v, s, b, xi):
        return (v-b)**2-xi*(u-s)**3

    err = Q(1, 2**96)
    count = 0
    for s, b, theta, xi in product(
        (Q(-1, 5), Q(0), Q(1, 2)), (Q(1, 3), Q(0)),
        (Q(0), Q(-1, 4), Q(1, 8), Q(1, 2**36)),
        (Q(0), Q(1), Q(-3), Q(1, 2**40), Q(2**48))
    ):
        u, v = s+xi*theta**2, b+xi**2*theta**3
        if max(abs(u), abs(v)) > 1:
            continue
        norm = max(2, 3*abs(xi))
        assert residual(u, v, s, b, xi) == 0
        for e, f in product((-err, err), repeat=2):
            assert abs(residual(u+e, v+f, s, b, xi)) <= 10*norm*err
            if v == b:
                assert residual(u, v+f, s, b, xi) == f*f
            count += 1
    return count


if __name__ == "__main__":
    print("覆盖上界中各项的指数核对", check_cover_budget(), "组")
    print("整数窗口中的外点、异行组对和第三行数最大值", *check_grid())
    print("局部图与度数门槛的组合、同组最大路长", *check_open_neighborhoods())
    print("双向迭代与不动值核对", check_growth(), "组")
    print("共用未知数的消元、重根与有理扰动", check_elimination(), "组")
