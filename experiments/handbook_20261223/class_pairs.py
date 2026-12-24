"""第 1458–1461 篇的水平距离、组内割线、面积平移和历史计费复算。"""
from collections import Counter, defaultdict
from fractions import Fraction as F
from itertools import combinations, product
from random import Random

rng = Random(1461)


def dyad(z):
    assert z > 0
    z = F(z)
    k = z.numerator.bit_length()-z.denominator.bit_length()
    d = F(2)**k
    if d > z:
        d /= 2
    assert d <= z < 2*d
    return d


def line(u, v, x):
    return u[1]+F(v[1]-u[1], v[0]-u[0])*(x-u[0])


def area(p, q, r):
    return abs((q[1]-p[1])*(r[0]-p[0])-(r[1]-p[1])*(q[0]-p[0]))


def verify_distances():
    pairs = chords = translates = 0
    for _ in range(40):
        xs = [F(i) for i in sorted(rng.sample(range(-900, 901), 26))]
        mass = {x: rng.randrange(1, 30) for x in xs}
        total = sum(mass.values())
        for p, u in combinations(xs, 2):
            d = dyad(u-p)
            small = [{x for x in xs if abs(x-a) <= d/8} for a in (p, u)]
            large = [{x for x in xs if abs(x-a) <= 8*d} for a in (p, u)]
            assert small[0].isdisjoint(small[1])
            assert small[0] | small[1] <= large[0] & large[1]
            weights = [sum(mass[x] for x in s) for s in small+large]
            assert min(weights[:2])*2 <= min(weights[2:])
            assert min(weights[:2])*32**2 >= total
            pairs += 1
    for a, b in product([F(2)**i for i in range(-12, 13)], repeat=2):
        for j, k in product((-9, -1, 0, 4), repeat=2):
            u, p, v = (-a, -j*a), (F(0), F(0)), (b, k*b)
            z = abs(line(u, v, 0))
            s = abs(k-j)
            assert z == s*a*b/(a+b)
            assert s*min(a, b)/2 <= z <= s*min(a, b)
            chords += 1
    for span, z in product((1, F(7, 6), 2, F(15, 4), 4),
                           [F(j, 16)*F(2)**i for i in range(-10, 11) for j in range(16, 32)]):
        d = dyad(span*z)
        assert any(z <= length <= 4*z for length in (d, 2*d))
        translates += 1
    print("不等权端点、反向割线斜率差、双自由组平移", pairs, chords, translates)


def verify_secants():
    signs = extensions = shifts = 0
    # 任意起伏和共线输入都要覆盖，逐项核查坏对的方向。
    for y in product(range(1, 5), repeat=5):
        p, u, r, s, v = list(zip((5, 6, 7, 10, 11), y))
        assert (p[1] >= line(r, s, p[0])) == (r[1] <= line(p, s, r[0]))
        assert (v[1] >= line(r, s, v[0])) == (s[1] <= line(r, v, s[0]))
        assert (line(p, u, 0) < 0) == (p[1] < line((0, 0), u, p[0]))
        assert (line(p, u, r[0]) <= r[1]) == (u[1] <= line(p, r, u[0]))
        signs += 1
    # 两个短区间上独立选择割线，反射后重新核查近端和远端的角色。
    for rep in range(20):
        h = 2**43
        width = 2**18
        left = 2**16
        xs = [left+i for i in range(12)]+[left+2**15+i for i in range(12)]
        c = rng.randrange(left, left+2**15)
        points = [(x, h-rng.randrange(1, 4)*(x-c)**2) for x in xs]
        if rep % 3:
            points = [(x, h-(x-c)**2) for x in xs]
        for ref in (False, True):
            sites = ([(width-x, y) for x, y in reversed(points)] if ref else points)
            for r, s in product(sites[9:12], sites[12:15]):
                for i, j in combinations(sites[:9], 2):
                    if line(i, j, 0) < 0 or line(i, j, r[0]) <= r[1]:
                        continue
                    if any(line(r, s, p[0]) <= p[1] for p in (i, j)):
                        continue
                    d = dyad(j[0]-i[0])
                    for v in sites[15:]:
                        deficit = line(r, s, v[0])-v[1]
                        if deficit <= 0:
                            continue
                        z = line(i, j, v[0])-v[1]
                        det = area(i, j, v)
                        assert deficit <= z <= 2*h
                        assert z*(j[0]-i[0]) == det
                        base = dyad(det)/d
                        assert z/2 < base <= 2*z
                        extensions += 1
                        for p in (i, j):
                            near = line(r, s, p[0])-p[1]
                            if near <= deficit:
                                delta = (near+deficit)/2
                                assert delta <= F(h, 512)
                                lengths = [base*F(2)**e for e in range(-4, 2)]
                                move = next(a for a in lengths if delta <= a <= h/4)
                                assert 0 <= p[1]-move <= line(r, s, p[0])-delta
                                shifts += 1
    assert extensions > 10000 and shifts > 1000
    # 独立检查靠近两端的临界长度，特别是刚好需要第四次减半的情形。
    for delta in (F(1, 512), F(1, 2**80)):
        for z in (delta, 2*delta, F(1, 8), F(1, 4), 1, 2):
            for base in (z*F(101, 200), z, 2*z):
                assert any(delta <= base*F(2)**e <= F(1, 4) for e in range(-4, 2))
    print("任意高度方向、延长到远端、同一梯形内的副本", signs, extensions, shifts)


def verify_history():
    checks = choices = moves = 0
    for _ in range(120):
        rows = [set(rng.sample(range(14), rng.randrange(1, 10))) for _ in range(75)]
        history = defaultdict(list)
        for i, row in enumerate(rows):
            for p in row:
                history[p].append(i)
        for k in (1, 2, 5, 9):
            counts = Counter()
            for p, uses in history.items():
                for before, after in zip(uses, uses[k:]):
                    d = 1 << ((after-before).bit_length()-1)
                    j = after//d
                    assert max(0, (j-2)*d) <= before < after
                    counts[p, d, j] += 1
                    assert counts[p, d, j] <= k
                    checks += 1
    # 最大间隙树在标号总表上只建一次，逐色核对每个端点的指派。
    for _ in range(36):
        xs = sorted(rng.sample(range(800), 64))
        marks = Counter()
        owner = {}

        def split(ids):
            if len(ids) < 2:
                return
            i = max(range(1, len(ids)), key=lambda j: xs[ids[j]]-xs[ids[j-1]])
            lo, hi = ids[:i], ids[i:]
            gap = xs[hi[0]]-xs[lo[-1]]
            light = lo if len(lo) <= len(hi) else hi
            marks.update(light)
            for p, q in product(lo, hi):
                assert gap <= xs[q]-xs[p] <= len(xs)*gap
                owner[p, q] = p if p in light else q
            split(lo)
            split(hi)

        split(list(range(len(xs))))
        assert max(marks.values()) <= 6
        for b in range(1, 7):
            labels = [rng.randrange(b) for _ in xs]
            for color in range(b):
                ids = [i for i, c in enumerate(labels) if c == color]
                if len(ids) <= 4:
                    continue
                claimed = {owner[p, q] for p, q in combinations(ids, 2)}
                assert 4*len(claimed) >= len(ids)
                choices += len(claimed)
    # 对带外行列式逐一扰动六个坐标，检查高度范围和相邻计费块的分离。
    for a, b in combinations(range(2, 15), 2):
        i, j = (F(a, 16), F(0)), (F(b, 16), F(0))
        for c in (1, a, b, 15):
            v = (F(c, 16), F(1, 12))
            d = j[0]-i[0]
            assert area(i, j, v) > d/16
            for mask in product((-1, 1), repeat=6):
                rho = F(1, 2**100)
                tri = [tuple(p[t]+rho*mask[2*u+t] for t in range(2))
                       for u, p in enumerate((i, j, v))]
                assert d/20 <= area(*tri) <= 21*d*16
                moves += 1
    assert F(100, 16)**5 > 2*2*20*21
    print("历史分批、逐色端点指派、移动后的行列式", checks, choices, moves)


if __name__ == "__main__":
    verify_distances()
    verify_secants()
    verify_history()
