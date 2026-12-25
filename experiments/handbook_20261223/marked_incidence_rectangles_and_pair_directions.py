"""第 1623–1630 篇的整数与有理数复核。例子不替代一般证明。"""

from fractions import Fraction as Q
from math import lcm
from itertools import combinations, product

from residual_moments_and_moving_supports import span, traces


def directions():
    """逐个中心和邻居集核对方向、张成平面与采样度数的前两阶矩。"""
    points = [(0, 0, 0), (1, 0, 0), (2, 0, 0), (0, 1, 0), (0, 2, 0),
              (1, 1, 0), (0, 0, 1), (1, 1, 1), (2, 2, 2)]
    lines = list(traces(points, 1))
    planes = list(traces(points, 2))
    count = 0
    for center in range(len(points)):
        rays = [l for l in lines if center in l]
        neighborhoods = [j for j in range(len(points)) if j != center]
        groups = [tuple(j for j in l if j != center) for l in rays]
        assert sorted(j for g in groups for j in g) == neighborhoods
        for indices in combinations(range(len(rays)), 2):
            first, second = (rays[i] for i in indices)
            assert sum(first | second <= p for p in planes) == 1
        weights = {j: 1+j % 3 for j in neighborhoods}
        total = moment = second = 0
        for flags in product((0, 1), repeat=len(neighborhoods)):
            chosen = {j for j, f in zip(neighborhoods, flags) if f}
            size = len(chosen)
            mass = 1
            for j in neighborhoods:
                mass *= weights[j] if j in chosen else 4-weights[j]
            total += mass
            moment += size*mass
            second += size**2*mass
            for p in planes:
                if center not in p:
                    continue
                hit = [g for g in groups if set(g) & chosen & p]
                assert all(set(g) <= p for g in hit)
                assert sum(len(set(g) & chosen) for g in hit) == len(chosen & p)
                count += 1
        assert Q(moment, total) == Q(sum(weights.values()), 4)
        assert Q(second, total) == Q(moment, total)**2+sum(
            Q(w*(4-w), 16) for w in weights.values())
    return count


def sections():
    """在四维有理网格上同步截线，核查三条原线共面与三个截点共线的等价。"""
    pts = list(product((0, 1), repeat=4))
    lines = [(0, 1), (0, 2), (0, 3), (1, 2), (0, 4), (3, 6),
             (1, 8), (2, 9), (6, 8), (12, 13), (4, 15), (7, 9)]
    triples = {}
    for inds in combinations(range(len(lines)), 3):
        labels = set(j for i in inds for j in lines[i])
        triples[inds] = len(span(pts, labels)) == 3
    for base in range(2, 40):
        values = [1+sum(x*base**j for j, x in enumerate(p)) for p in pts]
        if any(values[a] == values[b] for a, b in lines):
            continue
        sample = [tuple(Q(values[a]*y-values[b]*x, values[a]-values[b])
                        for x, y in zip(pts[a], pts[b])) for a, b in lines]
        if len(set(sample)) < len(lines):
            continue
        den = lcm(*(v.denominator for s in sample for v in s))
        scaled = [tuple(int(den*x) for x in s) for s in sample]
        if all((len(span(scaled, inds)) == 2) == target for inds, target in triples.items()):
            assert all(1+sum(x*base**j for j, x in enumerate(s)) == 0 for s in sample)
            assert 0 < sum(triples.values()) < len(triples)
            return base, len(triples), sum(triples.values())
    raise AssertionError("未找到通过检验的共同截面")


def rectangle_masks(rows, n):
    """枚举完整矩形的闭包。"""
    sets = {(1 << n)-1}
    for row in rows:
        sets |= {row & s for s in sets if row & s}
    return [(s, tuple(i for i, row in enumerate(rows) if s & row == s)) for s in sets]


def marked():
    """允许同位置标签的选边不同，核对拆分、条件积分与双边三次矩。"""
    cases = rects = exchanges = 0
    for p in range(3, 8):
        vectors = [tuple(int(i == j) for i in range(p)) for j in range(p)]
        vectors += [vectors[0], tuple(int(j < 2) for j in range(p))]
        rows = [sum(1 << x for x, u in enumerate(vectors)
                    if sum(a*b for a, b in zip(u, v)) == 0) for v in vectors]
        n = len(rows)
        rectangles = rectangle_masks(rows, n)
        for seed in range(4):
            w = [1+(x+seed)**2 % 9 for x in range(n)]
            v = [1+(i+2*seed)**2 % 11 for i in range(n)]
            f = [[(1+x*x+2*i*i+3*x*i+seed) % 5 if row >> x & 1 else 0
                  for x in range(n)] for i, row in enumerate(rows)]
            pieces = [(i, j, sum(1 << x for x in range(n) if f[i][x] >= j))
                      for i in range(n) for j in range(1, 5)]
            assert len({s for i, j, s in pieces}) >= 2
            masses = [sum(w[x] for x in range(n) if mask >> x & 1)
                      for mask in range(1 << n)]
            for mask, ids in rectangles:
                direct = sum(v[i]*w[x]*f[i][x] for i in ids for x in range(n)
                             if mask >> x & 1)
                assert direct == sum(v[i]*masses[mask & u] for i, j, u in pieces if i in ids)
                rects += 1
            pairs = [[sum(v[i] for i, j, s in pieces if s >> x & s >> y & 1)
                      for y in range(n)] for x in range(n)]
            third = sum(w[x]*w[y]*pairs[x][y]**3 for x in range(n) for y in range(n))
            by_rows = sum(v[i]*v[k]*v[l]*masses[u & z & h]**2
                          for i, _, u in pieces for k, _, z in pieces for l, _, h in pieces)
            assert third == by_rows
            marked_mass = sum(v[i]*masses[u] for i, _, u in pieces)
            assert third*sum(w)**4*(4*sum(v))**3 >= marked_mass**6
            for bound in (1, 3, 8, 16, 30):
                graph = [(x, y) for x in range(n) for y in range(n)
                         if x != y and pairs[x][y] >= bound]
                by_pts = sum(w[x]*w[y]*pairs[x][y]**2 for x, y in graph)
                by_rows = sum(v[i]*v[k]*sum(w[x]*w[y] for x, y in graph
                              if (u & z) >> x & (u & z) >> y & 1)
                              for i, _, u in pieces for k, _, z in pieces)
                assert by_rows == by_pts and bound*by_pts <= third
                exchanges += 1
            cases += 1
    return cases, rects, exchanges


def row_duality():
    """对不等权的互不相交零块，分别构造最优原解与对偶解。"""
    count = 0
    for n in range(3, 8):
        columns = [1+(x*x+2*x) % 7 for x in range(2*n)]
        mu = [Q(v, sum(columns)) for v in columns]
        blocks = [(2*i, 2*i+1) for i in range(n)]
        rows = [sum(1 << x for x in b) for b in blocks]
        for reciprocal in range(2, 36):
            t = Q(1, reciprocal)
            mass = [sum(mu[j] for j in b) for b in blocks]
            cover = [max(0, 1-t/m) for m in mass]
            v = [1/m if m > t else 0 for m in mass]
            u = {(i, x): v[i]*mu[x] for i, b in enumerate(blocks) for x in b}
            assert all(m*(1-z) <= t for m, z in zip(mass, cover))
            for mask, ids in rectangle_masks(rows, 2*n):
                assert sum(u[i, x] for i in ids for x in range(2*n)
                           if mask >> x & 1) <= 1
            assert sum(cover) == sum(u.values())-t*sum(v)
            count += 1
    return count


def exponents():
    """独立写出各个指数的有理数恒等式，并检查两档求和的严格余量。"""
    atom = Q(7, 2)
    rectangle = atom+1
    trigger = Q(5, 2)
    power = Q(2, 3)
    assert 3*trigger == atom+2*2
    assert 2*rectangle-3*trigger == Q(3, 2)
    assert 2*rectangle+atom-5*trigger == 0
    assert 3-5*power == -Q(1, 3)
    assert 2*atom-1-2*3 == 0
    assert trigger-2+atom-1-3 == 0
    assert trigger+atom-6 == 0
    assert power+power*Q(2, 5)-1 == -Q(1, 15)
    assert power+power*Q(2, 5)-1+2*Q(1, 60) == -Q(1, 30)
    assert power-2*Q(2, 5) == -Q(2, 15)
    assert trigger-2-power/2 == Q(1, 6)
    for p in range(3, 8):
        q = Q(p, 2)+1
        for density in [Q(j, 64) for j in range(2, 65)]:
            assert (density-Q(1, 64))**2 <= density**(2*q)*64**p
    return 5*63


if __name__ == "__main__":
    print("邻居、方向与采样矩核验", directions(), "组")
    print("截面参数、三线组数、共面组数", sections())
    print("加权选边表、矩形、交换求和次数", marked())
    print("逐行分数覆盖与对偶值相等", row_duality(), "组")
    print("临界主幂、双档求和与费用界通过，密度取值", exponents(), "组")
