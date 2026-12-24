"""四维切割的有限核对。仅用整数和有理数检查内外分层、两岸差集及截面棱数。"""

from fractions import Fraction as Q
from itertools import combinations, product
from math import gcd
from random import Random

from weighted_cutting import diff, dot, hull


def adjacency(points):
    graph = {p: set() for p in points}
    for face in hull(points).values():
        for a, b in zip(face, face[1:]+face[:1]):
            graph[a].add(b)
            graph[b].add(a)
    return graph


def edges(graph):
    return {tuple(sorted((a, b))) for a in graph for b in graph[a]}


def check_edges():
    rng = Random(1163)
    pairs = planes = changed = multi = 0
    for r in (7, 10, 12):
        original = [(t, t*t, t*t*t) for t in range(-r, r+1)]
        graph = adjacency(original)
        while len(graph) >= 10:
            erase = set()
            for a in sorted(graph, key=lambda x: (len(graph[x]), x)):
                if len(graph[a]) <= 11 and not (graph[a] & erase):
                    erase.add(a)
            kept = [p for p in graph if p not in erase]
            new = adjacency(kept)
            old_edges, new_edges = edges(graph), edges(new)
            pairs += 1
            for a, b in new_edges-old_edges:
                assert graph[a] & graph[b] & erase
                changed += 1
            for _ in range(120):
                n = tuple(rng.randrange(-12, 13) for _ in range(3))
                intercept = 2*rng.randrange(-3*r*r, 3*r*r)+1
                high = {p for p in graph if 2*dot(n, p) > intercept}
                cut = lambda edge: len(high.intersection(edge)) == 1
                before = sum(map(cut, old_edges))
                after = sum(map(cut, new_edges))
                assert after <= 56*before
                if after > before:
                    multi += 1
                planes += 1
            graph = new
    # 逐点核对一只明显增加切棱数的角。抬高抛物线底端，另一顶点置于环内正上方。
    ring = [(x, x*x, int(x == 0)) for x in range(-4, 5)]
    tip = (0, 6, 1000)
    graph = adjacency(ring+[tip])
    new = adjacency(ring)
    assert graph[tip] == set(ring) and len(graph[tip]) <= 11
    cut = lambda edge: (edge[0][1] == 0) != (edge[1][1] == 0)
    before = sum(map(cut, edges(graph)))
    after = sum(map(cut, edges(new)))
    assert before < after <= 56*before
    assert all(tip in graph[a] & graph[b] for a, b in edges(new)-edges(graph))
    pairs += 1
    changed += len(edges(new)-edges(graph))
    multi += 1
    planes += 1
    print("删角层数、新棱共同邻点、平面与切棱增加实例", pairs, changed, planes, multi)
    assert changed > 0 and multi > 0


def check_polar():
    points = list(product((-1, 1), repeat=3))
    graph = adjacency(points)
    erase = {p for p in points if p[0]*p[1]*p[2] > 0}
    kept = set(points)-erase
    assert all(not (graph[p] & erase) for p in erase)
    assert all(h > 0 for n, h in hull(kept))
    hits = checked = 0
    for x in product(range(-8, 9), repeat=3):
        bad = {p for p in points if dot(p, x) > 6}
        local = {p for p in erase if p in bad and not (bad & graph[p])}
        if not bad.intersection(kept) and bad:
            assert len(bad) == 1 and local == bad
            hits += 1
        else:
            assert not local
        checked += 1
    print("极体外扩测试点与单角命中", checked, hits)
    assert hits > 0


def det3(rows):
    (a, b, c), (d, e, f), (g, h, i) = rows
    return a*(e*i-f*h)-b*(d*i-f*g)+c*(d*h-e*g)


def hull4(points):
    """用四阶支撑等式列出有界满维凸包的所有面。"""
    facets = set()
    for sample in combinations(points, 4):
        mat = [diff(p, sample[0]) for p in sample[1:]]
        n = tuple((-1)**j*det3([row[:j]+row[j+1:] for row in mat]) for j in range(4))
        g = gcd(*n)
        if not g:
            continue
        n = tuple(v//g for v in n)
        h = dot(n, sample[0])
        low, high = min(dot(n, p) for p in points), max(dot(n, p) for p in points)
        assert low < high
        if high == h:
            facets.add((n, h))
        if low == h:
            facets.add((tuple(-v for v in n), -h))
    assert len(facets) >= 5
    return facets


def check_join():
    cube = list(product((-3, 3), repeat=3))
    graph = adjacency(cube)
    erase = [p for p in cube if p[0]*p[1]*p[2] > 0]
    keep = [p for p in cube if p not in erase]
    rng = Random(11601161)
    tested = valid = chord = two = 0
    for skew in (0, 1):
        pole = [(-4, -3, -1), (4, -2, -1), (0, 4, -2), (1, 0, 6), (0, 0, -5)]
        other = [p+(6+skew*p[0],) for p in pole]

        def join(sub):
            return hull4([p+(0,) for p in sub]+other)

        body, retained = join(cube), join(keep)
        caps = [(join([a, *graph[a]]), join(list(graph[a]))) for a in erase]
        planes = body | retained
        for c, f in caps:
            planes = planes | c | f

        def verify_point(x, den):
            nonlocal tested, valid
            inside = lambda p: all(dot(n, x) <= den*h for n, h in p)
            membership = inside(body) and not inside(retained)
            ids = [i for i, (c, f) in enumerate(caps) if inside(c) and not inside(f)]
            assert len(ids) == int(membership)
            tested += 1
            valid += int(membership)
            return ids

        for x in product(range(-4, 5), repeat=4):
            verify_point(x, 1)
        for _ in range(128):
            start = tuple(rng.randrange(-3, 4) for _ in range(3))+(rng.randrange(0, 6),)
            delta = tuple(rng.randrange(-9, 10) for _ in range(4))
            cuts = sorted({Q(h-dot(n, start), dot(n, delta))
                           for n, h in planes if dot(n, delta)})
            seen = set()
            previous = None
            for u, w in zip(cuts, cuts[1:]):
                mid = (u+w)/2
                x = tuple(mid.denominator*a+mid.numerator*b for a, b in zip(start, delta))
                ids = verify_point(x, mid.denominator)
                if ids:
                    if previous is not None:
                        # 两段也可能仅被小体的一个切点隔开。
                        border = tuple(u.denominator*a+u.numerator*b for a, b in zip(start, delta))
                        if verify_point(border, u.denominator):
                            assert previous == ids[0]
                    previous = ids[0]
                    seen.update(ids)
                else:
                    previous = None
            assert len(seen) <= 2
            two += int(len(seen) == 2)
            chord += 1
    print("两岸凸包内外判别、差集命中、整线分段、经过两角", tested, valid, chord, two)
    assert two > 0


def check_scale():
    total = 0
    for k in (3, 30, 300, 3000):
        delta = Q(1, 1000)
        alpha = delta/(8*k)
        beta = alpha/(100*k+500)
        # 逐项检查用于吸收对数的严格正幂余量。
        exps = [1-alpha+(7*k+7)*beta,
                2-delta+k*alpha+(7*k+14)*beta,
                3-Q(1, 2)+k*alpha+(7*k+39)*beta, 2+64*beta, 3-beta]
        assert all(x < y for x, y in zip(exps, (1, 2, 3, 3, 3)))
        for s, big in product((2**10, 2**67), (1, 10**4, 10**40)):
            w = [1, max(1, Q(8*big, s**3))]
            w.append(max(1, Q(8*big, s**3)*(1+w[1])))
            for f, x, y, bound in product((1, 12), (0, 13), (0, 28), (2, 80)):
                diag = Q(s**3, 8)
                new = (diag*f+big*(x+y+bound), diag*x+big*(y+bound), diag*y+big*bound)
                assert dot(new, w) <= Q(s**3, 2)*dot((f, x, y), w)+sum(w)*big*bound
                total += 1
    print("四维幂次余量与三项加权归纳", total)


def main():
    if not __debug__:
        raise RuntimeError("请保留断言")
    check_edges()
    check_polar()
    check_join()
    check_scale()
    print("通过。有限构型只核对局部等式与费用，不替代一般证明。")


if __name__ == "__main__":
    main()
