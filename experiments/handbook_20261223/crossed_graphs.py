"""用有理数重放两套交错分段、红拆方向及截停概率。"""
from fractions import Fraction as Q
from itertools import combinations, permutations
from math import comb, factorial
from random import Random

from ordered_exits import floor_planes, open_cut, value


def clock_check():
    count = 0
    for w in range(1, 8):
        orders = 0
        thirds = [0]*(w+1)
        for perm in permutations(range(w+1)):
            count += 1
            if {perm[0], perm[1]} == {0, w}:
                orders += 1
                if w >= 2:
                    thirds[perm[2]] += 1
        assert Q(orders, factorial(w+1)) == Q(2, w*(w+1))
        if w >= 2:
            for v in range(1, w):
                assert Q(thirds[v], factorial(w+1)) == Q(2, (w-1)*w*(w+1))
        # 先列二色子集再排组内次序，直接求新缝在时钟之前和之后的权。
        for k in range(2, min(3, w+1)+1):
            for t in (Q(1, 13), Q(3, 5), Q(1)):
                tot, late = Q(0), Q(0)
                for j in range(w+2):
                    for a in combinations(range(w+1), j):
                        b = int(0 in a)+int(w in a)
                        fav = 0
                        if b == min(j, 2):
                            if j == 0:
                                fav = 2*factorial(w-1)
                            if j == 1:
                                fav = factorial(w-1)
                            if j >= 2:
                                fav = 2*factorial(j-2)*factorial(w+1-j)
                        weight = t**j*(1-t)**(w+1-j)*Q(fav, factorial(j)*factorial(w+1-j))
                        tot += weight
                        if j < k:
                            late += weight
                law = sum(comb(w+1, j)*t**j*(1-t)**(w+1-j) for j in range(k))
                assert tot == Q(2, w*(w+1)) and late == tot*law
    return count


def joins():
    slopes = list(map(Q, ("-1/4", "1/8", "-1/32", "3/8", "-3/32")))
    h = len(slopes)
    turn = [Q(0)]+[(v-u)/2 for u, v in zip(slopes, slopes[1:])]+[Q(0)]
    roof = [(slopes[j], -2*j-1, j*(j+1)) for j in range(h)]

    def corner(t, x):
        y = t+turn[t]*x
        z = min(value(f, (x, y, None)) for f in roof)
        return x, y, z

    def patch(i, j, l=Q(0), r=Q(1)):
        return floor_planes([corner(t, x) for t in (i, j) for x in (l, r)])

    dom = list(combinations(range(h+1), 2))
    fs = {key: patch(*key) for key in dom}
    parts = []
    for mask in range(1 << (h-1)):
        edges = [0]+[t for t in range(1, h) if mask & (1 << (t-1))]+[h]
        chunks = list(zip(edges, edges[1:]))
        parts.append((chunks, [f for z in chunks for f in fs[z]]))

    # 每个编号给出一个截面点，各支撑在此处的取值只需算一次。
    xy = [(Q(a, 6), Q(b, 8), None) for a in range(7) for b in range(8*h+1)]
    root = fs[0, h]
    child = [patch(0, h, Q(0), Q(1, 2)), patch(0, h, Q(1, 2), Q(1))]
    red_drop = 0
    vals = {f: [value(f, p) for p in xy] for rays in fs.values() for f in rays}
    for k, p in enumerate(xy):
        old = min(vals[f][k] for f in root)
        new = min(value(f, p) for f in child[int(p[0] > Q(1, 2))])
        assert new <= old
        red_drop += int(new < old)
    assert red_drop

    graphs = []
    for chunks, faces in parts:
        z = [min(vals[f][k] for f in faces) for k in range(len(xy))]
        for k, (x, y, _) in enumerate(xy):
            i, j = next((i, j) for i, j in chunks if i+x*turn[i] <= y <= j+x*turn[j])
            assert z[k] == min(vals[f][k] for f in fs[i, j])
        graphs.append(z)
    mixed = 0
    for idx, (old, _) in enumerate(parts):
        for jdx, (new, gs) in enumerate(parts):
            needed = [f for i, j in old if any(i < t < j for t, _ in new) for f in fs[i, j]]
            less = greater = False
            for k in range(len(xy)):
                a, b = graphs[idx][k], graphs[jdx][k]
                less |= a < b
                greater |= a > b
                short = min([b]+[vals[f][k] for f in needed])
                assert min(a, b) == short
            mixed += int(less and greater)
    assert mixed

    rng = Random(11161121)
    seen = [0]*3
    points = []
    for _ in range(48):
        line = []
        for _ in range(2):
            x, y = Q(rng.randrange(1, 1001), 1009), Q(rng.randrange(1, 5001), 1013)
            z = -y*y-Q(rng.randrange(-1120, 7310), 1019)
            line.append((x, y, z))
        points.append(line)
    for line in points:
        dif = {f: tuple(value(f, pt)-pt[2] for pt in line) for f in vals}
        cut = [tuple(y-i-turn[i]*x for x, y, _ in line) for i in range(h+1)]
        flip = lambda ab: (-ab[0], -ab[1])
        for _, faces in parts:
            above = [dif[f] for f in faces]
            intersects = {}
            for i, j in dom:
                bounds = above+[cut[i], flip(cut[j])]
                intersects[i, j] = any(open_cut(bounds+[flip(dif[f])]) for f in fs[i, j])
            for new, _ in parts:
                n = sum(intersects[key] for key in new)
                assert 0 <= n <= 2
                seen[n] += 1
    assert all(seen)
    print(f"两套分段 {len(parts)**2} 对，互有高低 {mixed} 对，红拆严格下降点 {red_drop} 个。")
    print(f"按直段和两套分段逐一裁剪，上部达到零段、一段、两段的次数依次为 {seen}。")


if __name__ == "__main__":
    print(f"核对 {clock_check()} 种局部次序、三个截停时刻及新缝为第三名的概率。")
    joins()
