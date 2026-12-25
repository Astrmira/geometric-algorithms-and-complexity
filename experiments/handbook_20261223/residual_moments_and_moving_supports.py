"""第 1602–1607 篇的有理核验。有限枚举不用于替代任一渐近论证。"""

from collections import defaultdict
from fractions import Fraction as Q
from itertools import combinations, product
from math import comb, gcd


def join(space, point):
    """以整数消元得到仿射张成空间的齐次行基。"""
    vec = list(point) + [1]
    for pivot, row in space:
        m = vec[pivot]
        if m:
            vec = [row[pivot]*x - m*y for x, y in zip(vec, row)]
            d = gcd(*vec) or 1
            vec = [x//d for x in vec]
    for j, x in enumerate(vec):
        if x:
            return tuple(sorted(space + ((j, tuple(vec)),)))
    return space


def span(points, subset):
    space = ()
    for i in subset:
        space = join(space, points[i])
    return space


def traces(points, k):
    """每个被张成的空间由其点迹唯一确定。"""
    out = {}
    for indices in combinations(range(len(points)), k + 1):
        space = span(points, indices)
        if len(space) != k + 1:
            continue
        labels = frozenset(i for i, x in enumerate(points) if join(space, x) == space)
        out[labels] = space
    return out


def audit_flats(points, weights, top):
    total = sum(weights)
    universe = [traces(points, j) for j in range(top + 1)]

    def mass(labels):
        return sum(weights[i] for i in labels)

    cases = 0
    for k in range(1, top + 1):
        rich = universe[k]
        sub = universe[k-1]
        pieces = {f: [g for g in sub if g < f] for f in rich}
        multi = defaultdict(int)
        for f in rich:
            for g in pieces[f]:
                multi[g] += 1
        assert sum(comb(m, 2) for m in multi.values()) <= comb(len(rich), 2)
        assert sum(multi.values()) <= comb(len(points), k) + comb(len(rich), 2)
        for j in range(k):
            for a, start in universe[j].items():
                cost = 0
                for f in rich:
                    if not a < f:
                        continue
                    sigma = mass(f) - max(mass(g) for g in pieces[f])
                    assert sigma > 0
                    states = {a: (start, 1)}
                    for _ in range(k - j):
                        layer = {}
                        for g, (s, count) in states.items():
                            assert mass(f - g) >= sigma
                            for i in f - g:
                                h = join(s, points[i])
                                child = frozenset(u for u in f if join(h, points[u]) == h)
                                layer[child] = (h, layer.get(child, (h, 0))[1]+count*weights[i])
                        states = layer
                    assert set(states) == {f} and states[f][1] >= sigma**(k-j)
                    cost += states[f][1]
                    cases += 1
                assert cost <= total**(k-j)
    return cases


def sphere_traces():
    """在整数网格上比较球面判据、仿射提升和截取。"""
    points = list(product(range(-1, 2), repeat=3))
    features = [p + (sum(x*x for x in p),) for p in points]
    count = 0
    for center in product(range(-1, 2), repeat=3):
        for r2 in range(1, 8):
            beta = r2 - sum(x*x for x in center)
            f = {i for i, p in enumerate(points)
                 if sum((x-c)**2 for x, c in zip(p, center)) == r2}
            g = {i for i, p in enumerate(features)
                 if p[-1] == 2*sum(x*c for x, c in zip(p, center)) + beta}
            assert f == g and len(span(features, f)) == len(span(points, f))
            for axis in range(3):
                for offset in range(-1, 2):
                    s = {i for i in f if points[i][axis] == offset}
                    residual = r2 - (center[axis]-offset)**2
                    assert len(span(features, s)) <= 3
                    assert residual > 0 or len(s) <= 1
                    if residual < 0:
                        assert not s
                    count += 1
    return count


def costs(e, k, b, a):
    return (e, b+(e+1-b)*a, k-(k-1)*a, (k+2-(k-e)*a)/2)


def balances():
    count = 0
    for e in range(2, 41):
        for k in {e, e+1, *[comb(e+1+j, j)-2 for j in range(1, 15)]}:
            a = 1-Q(e, k)
            values = costs(e, k, e, a)
            assert max(values) == values[1] == values[2] == e+a
            assert 2*(e+a-values[3]) == (e-2)*(1-a)
            count += 1
        if e >= 3:
            b = Q(7, 3) if e == 3 else e-1
            assert max(costs(e, e+1, b, Q(3, 8))[1:]) < e
    assert max(costs(2, 3, Q(5, 3), Q(5, 11))) == Q(25, 11)
    for j in range(2, 60):
        b = Q(5, 3)-Q(1, j)
        a = Q(5, 11)+Q(1, 8*j)
        assert max(costs(2, 3, b, a)) < Q(25, 11)
        count += 1
    return count


def main():
    grid = list(product(range(3), range(3))) + [(3, 0), (4, 0), (5, 0)]
    cube = list(product(range(2), repeat=3)) + [(0, 0, 2), (0, 0, 3)]
    simplex = [tuple(int(i == j) for j in range(4)) for i in range(5)]
    simplex += [(2, 0, 0, 0), (0, 3, 0, 0), (1, 1, 1, 1)]
    n = 0
    for pts in (grid, cube, simplex):
        for weights in ([1]*len(pts), [1+i*i for i in range(len(pts))]):
            n += audit_flats(pts, weights, len(pts[0]))
    print("各维整数权、退化子空间与独立扩张核验", n, "组")
    print("球面提升及其平面截取核验", sphere_traces(), "组")
    print("支撑维数、次数及幂次平衡核验", balances(), "组")


if __name__ == "__main__":
    main()
