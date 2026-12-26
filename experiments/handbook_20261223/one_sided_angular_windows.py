"""笔记 1668–1670 的离散复算。所有数值均为整数或有理数。"""

from collections import Counter
from fractions import Fraction as F
from itertools import combinations, product
from random import Random


def spans(gaps):
    """在同一点用五个彼此严格分开的闭区间。"""
    endpoints = [0]
    for gap in gaps:
        endpoints.append(endpoints[-1]+gap)
    return endpoints[::2], endpoints[1::2]


def five(stats):
    """逐一取秩块分界允许的极端位置，中间位置由单调性夹住。"""
    for gaps in product((1, 5, 4096), repeat=9):
        u, v = spans(gaps)
        d = v[-1]-u[0]
        long = next((j for j in range(5) if 10*(v[j]-u[j]) >= d), None)
        if long is not None:
            j = long
            if j <= 2:
                diffs = [u[e]-u[j] for e in (3, 4)]
                stats["长段由斜率识别"] += 1
            else:
                diffs = [v[j]-v[e] for e in (0, 1)]
                stats["长段由截距识别"] += 1
            assert all(v[j]-u[j] <= z <= 10*(v[j]-u[j]) for z in diffs)
        else:
            if 20*(u[2]-u[0]) >= 9*d:
                j, pair = 0, (2, 3)
                stats["短段由左端识别"] += 1
            else:
                j, pair = 4, (1, 2)
                stats["短段由右端识别"] += 1
            for a, b in product(pair, repeat=2):
                x, y = abs(u[j]-u[a]), abs(v[j]-v[b])
                assert 0 < x <= 16*y and y <= 16*x
                stats["两类分界独立选择"] += 1
    assert sum(v for k, v in stats.items() if k.endswith("识别")) == 3**9


def blocked(values, r):
    """按秩分块，每一条边界取相邻两块中较大块值一侧的端点。"""
    order = sorted(range(len(values)), key=values.__getitem__)
    block = {j: t*r//len(values) for t, j in enumerate(order)}
    keys = [values[order[t]] for t in range(1, len(values))
            if block[order[t]] != block[order[t-1]]]
    return block, keys


def missing(rng, stats):
    """强制制造首表全部失效的例子，核对四条匹配边的作用。"""
    for trial in range(120):
        n = rng.randrange(5, 13)
        if trial < 20:
            gaps = [128**j for j in range(2*n-1)]
        else:
            gaps = [2**rng.randrange(250) for _ in range(2*n-1)]
        s, v = spans(gaps)
        # 横距已约去，截距再乘一个共同横距不会改变以下比较。
        b = [-z for z in v]
        tau = max(v[i]-s[i] for i in range(n))
        for r in range(1, n+1):
            bs, ks = blocked(s, r)
            bb, kb = blocked(b, r)
            miss = [j for j in range(n)
                    if not any(0 < abs(b[j]-a) <= 16*abs(s[j]-z)
                               and abs(s[j]-z) <= 16*abs(b[j]-a)
                               for a, z in product(kb, ks))]
            stats["横距档遗漏"] += len(miss)
            for q in combinations(miss, 3):
                if len({bs[i] for i in q}) == len({bb[i] for i in q}) == 3:
                    assert s[q[-1]]-s[q[0]] <= 8*tau
                    assert b[q[0]]-b[q[-1]] <= 9*tau
                    stats["遗漏三元组"] += 1
            if any(len({bs[i] for i in q}) == len({bb[i] for i in q}) == 4
                   for q in combinations(miss, 4)):
                assert max(b[i] for i in miss)-min(b[i] for i in miss) <= 27*tau
                stats["四匹配后的整束"] += 1
            if trial < 20 and r == n:
                assert len(miss) == n


def propagate(rng, stats):
    """沿右段连接的长路径，左段的误差不依赖分界值的倒数。"""
    for j in (-2000, -123, -9, 0, 31, 500):
        x0 = F(2)**j
        for _ in range(24):
            tau = F(rng.randrange(1, 50), 31)
            s = b = F(0)
            for d in range(1, 80):
                x = x0*rng.randrange(1, 850)
                nb = b+tau*rng.randint(-30, 30)
                h1, h2 = (tau*F(rng.randrange(1, 21), 20) for _ in range(2))
                ns = (s*x+b+h1-h2-nb)/x
                assert ns*x+nb+h2 == s*x+b+h1
                assert x0*abs(ns-s) <= 32*tau
                z = F(rng.randrange(1, 41), 40)*x0
                assert abs(ns*z+nb+h1) <= (62*d+1)*tau
                s, b = ns, nb
                stats["两段间的逐步误差"] += 1


def chart(rng, stats):
    """两种横坐标的区间端点、梯形内外关系和跨段刺点。"""
    for _ in range(1800):
        x1, x, x2 = sorted(F(i, 128) for i in rng.sample(range(1, 128), 3))
        c, e = (F(rng.randint(-60, 60), 11) for _ in range(2))
        h1, h, h2 = (F(rng.randint(1, 100), 17) for _ in range(3))

        def base(z):
            return c*(1-z)+e*z

        y = base(x)+h
        a0, a1 = e-c-h/(1-x), e-c+h/x
        assert y+a0*(1-x) == e and y+a1*(1-x) == e+h/x
        assert y-a0*x == c+h/(1-x) and y-a1*x == c
        stats["单侧区间端点"] += 4
        za = base(x1)+h1
        zb = base(x2)+h2
        top = ((x2-x)*za+(x-x1)*zb)/(x2-x1)
        for sign in (1, -1):
            def den(u):
                return (1-u) if sign == 1 else u

            def horizontal(u):
                return (1-den(u))/den(u)

            t = (horizontal(x)-horizontal(x1))/(horizontal(x2)-horizontal(x1))
            assert 0 < t < 1
            assert base(x)/den(x) == ((1-t)*base(x1)/den(x1)
                                       + t*base(x2)/den(x2))
            assert top/den(x) == (1-t)*za/den(x1)+t*zb/den(x2)
            z = y-h/2
            assert z/den(x) == y/den(x)-h/(2*den(x))
            assert (base(x) <= z <= top) == (base(x)/den(x) <= z/den(x) <= top/den(x))
            stats["两图平移与梯形"] += 1
        for r, s in product((0, F(1, 3), 1), repeat=2):
            a = min(c+r*h1/(1-x1), c+s*h2/(1-x2))
            b = min(e+(1-r)*h1/x1, e+(1-s)*h2/x2)
            assert base(x) <= a*(1-x)+b*x <= top
            stats["端点取小后的刺点"] += 1


def prefix(rng, stats):
    """保留同高的整组，枚举每行所有抽样子集以及退化梯形。"""
    n, t = 8, 5
    x = [F(j, 9) for j in range(n+2)]
    for _ in range(12):
        y = [0]+[F(rng.randrange(10, 14)) for _ in range(n)]+[0]
        rows = [sorted(rng.sample(range(1, n+1), t)) for _ in range(10)]
        weights = [F(rng.randrange(1, 14, 2), 13) for _ in rows]
        d = sum(weights)*t/n
        lines = [(rng.randint(-2, 2), rng.randint(-2, 2)) for _ in range(4)]
        base = [[s*z+b for z in x] for s, b in (lines[i % 4] for i in range(len(rows)))]
        flags = [(i, p, weights[i]) for i, r in enumerate(rows) for p in r]
        loads = {(i, p): sum(w for j, q, w in flags if p == q and base[j][p] >= base[i][p])
                 for i, p, _ in flags}
        assert sum(w for i, p, w in flags if loads[i, p] < d/8) <= n*d/8
        assert sum(w for i, p, w in flags if loads[i, p] >= d/8) >= 7*sum(weights)*t/8
        stats["同高整组的前缀"] += len(flags)
        for i, r in enumerate(rows):
            height = [y[p]-base[i][p] if p in r else 0 for p in range(n+2)]

            def inside(a, b, p, z):
                return (a <= p <= b and 0 <= z
                        and (z <= height[a] if a == b
                             else (b-a)*z <= (b-p)*height[a]+(p-a)*height[b]))

            def cross(a, b, p):
                return (b-a)*(height[p]-height[a])-(p-a)*(height[b]-height[a])

            shifts = [(p, (y[p]+base[j][p])/2-base[i][p], w) for j, p, w in flags]
            ends = [0]+r+[n+1]
            mass = {(a, b): sum(w for p, z, w in shifts if inside(a, b, p, z))
                    for a in ends for b in ends if a <= b}
            for p in r:
                assert mass[p, p] >= loads[i, p]
                stats["退化梯形的单点前缀"] += 1
            loss = count = 0
            for bits in product((0, 1), repeat=t):
                chosen = [p for p, bit in zip(r, bits) if bit]
                chain = [0]
                for p in chosen+[n+1]:
                    while len(chain) > 1 and cross(chain[-2], chain[-1], p) >= 0:
                        chain.pop()
                    chain.append(p)
                pairs = list(zip(chain, chain[1:]))
                enclosed = [p for p in r if any(inside(a, b, p, height[p]) for a, b in pairs)]
                good = [p for p in enclosed if loads[i, p] >= d/8]
                total = sum(mass[ab] for ab in pairs)
                assert len(good)*d/8 <= sum(loads[i, p] for p in enclosed) <= total
                assert total <= (len(chosen)+1)*max(mass.values())
                count += len(good)
                loss += sum(p in chosen and p not in chain for p in good)
                stats["上链样本与带权覆盖"] += 1
            assert 2*loss <= count
            stats["逐行留一计数"] += 1


def main():
    rng = Random(20261226)
    stats = Counter()
    five(stats)
    missing(rng, stats)
    propagate(rng, stats)
    chart(rng, stats)
    prefix(rng, stats)
    for title, n in stats.items():
        print(f"{title}通过 {n} 项")


if __name__ == "__main__":
    main()
