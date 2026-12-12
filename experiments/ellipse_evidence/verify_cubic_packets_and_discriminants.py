"""38gy 和 38gz 的有限有理算术核验。运行时保留断言。"""

from collections import Counter, defaultdict
from fractions import Fraction as F
from itertools import combinations, product
from math import prod
from random import Random


def val(p, x):
    a, b, c, d = p
    return ((a*x+b)*x+c)*x+d


def slope(p, x):
    a, b, c, _ = p
    return (3*a*x+2*b)*x+c


def sub(p, q):
    return tuple(a-b for a, b in zip(p, q))


def disc(p):
    a, b, c, d = p
    return b*b*c*c-4*a*c**3-4*b**3*d-27*a*a*d*d+18*a*b*c*d


def transform(p, t):
    # 二元三次型的换元。分别代入两条一次式，按降幂返回四个系数。
    a, b, c, d = t
    result = [0]*4
    for i, z in enumerate(p):
        factors = [(a, b)]*(3-i)+[(c, d)]*i
        for mask in product((0, 1), repeat=3):
            result[sum(mask)] += z*prod(f[k] for f, k in zip(factors, mask))
    return tuple(result)


def check_transform():
    p, q = (0, 1, 0, 0), (0, 0, 2, -1)
    assert disc(p) == disc(q) == disc(sub(p, q)) == 0
    assert disc(tuple(F(x+y, 2) for x, y in zip(p, q))) != 0
    rng = Random(381212)
    counts = Counter()
    for _ in range(320):
        t = tuple(rng.randrange(-5, 6) for _ in range(4))
        a, b, c, d = t
        det = a*d-b*c
        if not det:
            continue
        p = tuple(rng.randrange(-9, 10) for _ in range(4))
        moved = transform(p, t)
        assert disc(moved) == det**6*disc(p)
        x = F(rng.randrange(-20, 21), 7)
        u, v = (d*x-b)/det, (a-c*x)/det
        if abs(u) <= abs(v):
            z, f, scale, chart = u/v, moved, v, '正窗'
        else:
            z, f, scale, chart = v/u, moved[::-1], u, '换窗'
        assert abs(z) <= 1 and scale**3*val(f, z) == val(p, x)
        counts[chart+('正号' if scale > 0 else '负号')] += 1
    assert len(counts) == 4
    print('判别式、混合奇异例和射影换窗通过', dict(counts))


def check_packets():
    # 主曲线是抛物线的切线，邻接换手点全为有理数。其余列由非负三次式内缩。
    slopes = [F(j, 64) for j in range(-32, 33)]
    lines = [(F(0), F(0), s, -s*s/2) for s in slopes]
    eps = F(1, 2**17)
    curved = [(-eps, -(2-2*s)*eps, s-(s*s-4*s)*eps, -s*s/2-2*s*s*eps)
              for s in slopes]
    polys = lines+curved
    assert max(abs(v) for p in polys for v in p) <= 1
    stats = Counter()
    for r in (1, 2, 3):
        # 在 [-1,1] 上逐个求凸化包络减线性项后的极小点。
        cuts = {F(j, r) for j in range(-r, r+1)}
        walls = [F(-1)]+[(s+t)/2 for s, t in zip(slopes, slopes[1:])]+[F(1)]
        for j in range(-14*r+1, 14*r):
            target = F(j, r)
            for i, s in enumerate(slopes):
                if target <= s+8*walls[i+1]:
                    cuts.add(max(walls[i], (target-s)/8))
                    break
            else:
                cuts.add(F(1))
        ordered = sorted(cuts)
        assert len(ordered) <= 30*r
        sides, selected = {}, set()
        for x in ordered:
            h = max(val(p, x) for p in lines)
            wins = [p for p in lines if val(p, x) == h]
            selected.update((wins[0], wins[-1]))
            sides[x] = (wins[0][2]+8*x, wins[-1][2]+8*x)
        for l, v in zip(ordered, ordered[1:]):
            a, b = sides[l][1], sides[v][0]
            assert v-l <= F(1, r) and 0 <= b-a <= F(1, r)
            h0 = max(val(p, l) for p in lines)
            stats['小区间'] += 1
            for j in (1, 2, 3):
                u = l+(v-l)*j/4
                barrier = max(val(p, u) for p in selected)
                missing = [p for p in polys if val(p, u) > barrier]
                if not missing:
                    continue
                h = max(val(p, u) for p in polys)
                for p in missing:
                    assert 0 <= h-val(p, u) < F(1, r*r)
                    assert a < slope(p, u)+8*u < b
                    assert 0 <= h0-val(p, l) < F(1, r*r)
                    assert abs(slope(p, l)+8*l-a) <= F(17, r)
                    stats['漏列出现'] += 1
                # 直接枚举差，另检查不一定属于原始差集的凸组合。
                ds = [sub(p, q) for p, q in combinations(missing, 2)]
                if ds:
                    ds.append(tuple(F(sum(col), len(ds)) for col in zip(*ds)))
                    stats['凸组合'] += 1
                for diff in ds:
                    shifted = transform(diff, (1, u, 0, 1))
                    assert all(abs(z) <= w for z, w in
                               zip(shifted, (2, 8, F(1, r), F(1, r*r))))
                    assert disc(shifted) == disc(diff)
                    assert abs(disc(diff)) <= F(2516, r*r)
                    stats['判别式界'] += 1
                    stats['非奇异差或混合'] += disc(diff) != 0
    assert stats['非奇异差或混合'] and stats['凸组合']
    print('高度、导数和整组判别式通过', dict(stats))


def check_chains():
    rng = Random(381213)
    stats = Counter()
    for sizes in ((4,), (3, 6), (2, 5, 7), (2, 3, 4, 6), (1, 1, 5, 2)):
        points = [v for v in product(*(range(n) for n in sizes)) if rng.randrange(3)]
        d = len(sizes)
        for b in (2, 3, 4, 5, 8):
            long = [i for i, n in enumerate(sizes) if n >= b]
            if not long:
                long = [0]
                bins = sizes[0]
            else:
                bins = b
            short = [i for i in range(d) if i not in long]
            picked, rest = set(), set()
            for signs in product((-1, 1), repeat=d):
                chains = defaultdict(lambda: defaultdict(list))
                for p in points:
                    cell = tuple((p[i] if signs[i] > 0 else sizes[i]-1-p[i])*bins//sizes[i]
                                 for i in long)
                    step = min(cell)
                    key = tuple(p[i] for i in short)+tuple(x-step for x in cell)
                    chains[key][step].append(p)
                assert len(chains) <= prod(sizes[i] for i in short)*len(long)*bins**(len(long)-1)
                for chain in chains.values():
                    last = max(chain)
                    rep = chain[last][0]
                    picked.add(rep)
                    rest.update(chain[last])
                    for step, cell in chain.items():
                        if step == last:
                            continue
                        for p in cell:
                            assert all(s*(x-y) >= 0 for s, x, y in zip(signs, rep, p))
                            stats['逐坐标支配'] += 1
            assert picked <= rest <= set(points)
            assert len(picked) <= 2**d*d*b**(d-1)
            if max(sizes) >= b:
                assert b*len(rest) <= 4**d*d*prod(sizes)
            stats['缺列网格'] += 1
    assert stats['逐坐标支配']
    print('缺列网格、短轴和对角链计数通过', dict(stats))


def check_sharpness():
    total = 0
    for length, k in product((2, 3, 6, 11), (2, 3, 7)):
        for eps in (F(1, 4*length**2), F(1, 10**14)):
            groups = []
            centers = [F(i, length) for i in range(1, length+1)]
            for u in centers:
                tangent = (0, 0, 2*u, -u*u)
                diff = (1, 1-2*u, u*u-2*u, u*u+eps)
                assert abs(disc(diff)) == 4*(1+u)**3*eps+27*eps**2
                flip = diff[:3]+(u*u-eps,)
                assert disc(flip) == 4*(1+u)**3*eps-27*eps**2 > 0
                assert val(flip, 0) > 0 > val(flip, u) and val(flip, 2) > 0
                assert all(val(flip, x) > 0 for x in centers if x != u)
                groups.append([sub(tangent, [F(j, k-1)*c for c in diff]) for j in range(k)])
            for i, u in enumerate(centers):
                rank = sorted(((val(p, u), j) for j, group in enumerate(groups) for p in group),
                              reverse=True)
                assert {j for _, j in rank[:k]} == {i} and rank[k-1][0] > rank[k][0]
                total += 1
            lam = F(1, 100)
            delta = sub(groups[-1][0], groups[-1][-1])
            cross = sub(groups[-1][0], groups[0][0])
            mixture = [(x+lam*y)/(1+lam) for x, y in zip(delta, cross)]
            w = eps+lam*(1-F(1, length))**2
            assert disc(mixture) <= -31*w/(1+lam)**4
    print('定位量的紧例和整组排名通过，方向数', total)


def check_witnesses():
    # 有限仿射平面只用于复核无四圈的组合结论，不假设它有三次实现。
    rng = Random(381214)
    stats = Counter()
    for p in (3, 5, 7):
        rows = [{a*p+(y-a*x) % p for a in range(p)} | {p*p+x}
                for x, y in product(range(p), repeat=2)]
        rng.shuffle(rows)
        assert all(len(u & v) == 1 for u, v in combinations(rows, 2))
        for h in (1, 2):
            ends = [set() for _ in rows]
            for i in range(p*p+p):
                flags = [j for j, row in enumerate(rows) if i in row]
                for j in flags[:h]+flags[-h:]:
                    ends[j].add(i)
            assert sum(map(len, ends)) <= 2*h*(p*p+p)
            for j, row in enumerate(rows):
                for z in combinations(sorted(row), 3):
                    for i in z:
                        private = [q for q, other in enumerate(rows)
                                   if q != j and other.intersection(z) == {i}]
                        ok = min(sum(q < j for q in private), sum(q > j for q in private)) >= h
                        assert ok == (i not in ends[j])
                    stats['三元组'] += 1
                    if ends[j].isdisjoint(z):
                        stats['两侧均有私行'] += 1
    assert stats['两侧均有私行']
    for heights in product(range(3), repeat=5):
        rows = [{i for i, y in enumerate(heights) if y > level} for level in (-1, 0, 1)]
        assert rows[2] <= rows[1] <= rows[0]
        stats['同横标嵌套'] += 1
    print('真实私行要求的组合计数通过', dict(stats))


if __name__ == '__main__':
    if not __debug__:
        raise RuntimeError('请勿禁用断言')
    check_transform()
    check_packets()
    check_chains()
    check_sharpness()
    check_witnesses()
