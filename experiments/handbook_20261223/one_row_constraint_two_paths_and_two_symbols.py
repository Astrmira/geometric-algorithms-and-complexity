"""核对单约束的反解、指定位置的双向路径计数和两符号解码。"""
from collections import Counter
from fractions import Fraction as F
from itertools import combinations, product
from math import ceil


def interpolation():
    count = 0
    bad = 0
    xs = [-10, -6, -5, 2, 9, 12]
    d = 22
    for x, z in combinations(xs, 2):
        for a, b in product(range(-7, 8), repeat=2):
            magnitude = max(abs(a), abs(b))
            if not magnitude:
                continue
            exceptions = []
            for q in xs:
                r = F(q-x, z-x)
                det = a*r-b*(1-r)
                if abs(det)*4*d*d < magnitude:
                    exceptions.append(q)
                    continue
                f, g = F(13, 5), F(-17, 3)
                h = a*f+b*g
                value = (1-r)*f+r*g
                assert (r*h-b*value)/det == f
                assert (a*value-(1-r)*h)/det == g
                assert max(abs(a/det), abs(b/det)) <= 4*d*d
                count += 1
            assert len(exceptions) <= 1
            bad += len(exceptions)
    assert bad
    return count, bad


def path_counts():
    # 正则有向图用相同的前后度数，但两向邻点实际不同。
    n, r = 17, 6
    rows = range(n)
    edges = [[(i+s) % n for s in (1, 2, 5, 10)] for i in rows]
    colors = [j % 5 for j in rows]
    degree = len(edges[0])
    reverse = [[i for i in rows if j in edges[i]] for j in rows]
    assert all(len(v) == degree for v in reverse)
    max_mult = max(max(Counter(colors[y] for y in v).values()) for v in edges+reverse)
    triple = max(max(Counter(z for a in edges[i] for b in edges[a] for z in edges[b]).values())
                 for i in rows)
    total = count = 0
    for start in rows:
        # 每层保留不指定与指定两种分支，一次构造所有掩码。
        state = Counter({(start, ()): 1})
        for _ in range(r-1):
            step = Counter()
            for (i, mask), num in state.items():
                for j in edges[i]:
                    for color in (-1, colors[j]):
                        step[j, mask+(color,)] += num
            state = step
        by_end = Counter()
        any_end = Counter()
        for (i, mask), num in state.items():
            for j in edges[i]:
                by_end[j, mask] += num
                any_end[mask] += num
        for mask, num in any_end.items():
            l = len(mask)-mask.count(-1)
            assert num <= degree**(r-l)*max_mult**l
        for (j, mask), num in by_end.items():
            if any(a == b == -1 for a, b in zip(mask, mask[1:])):
                l = len(mask)-mask.count(-1)
                assert num <= degree**(r-l-3)*max_mult**l*triple
                count += 1
        total += len(any_end)
    return total, count


def exponents():
    value = F(0)
    for k in [2, 3]*3:
        value += min(1, (5-value)/k)
    assert value == F(41, 9)
    count = 0
    for q in range(3, 48):
        gap = F(1, q)
        limit = ceil(10/gap)
        r = 2*limit+4
        for l in range(r):
            for end in (0, 1):
                if not (l or end):
                    continue
                price = (2-gap)*l+(4+gap/4)*end
                extra = 0
                if end and l < limit:
                    assert r-1-l > l+1
                    extra = F(9, 2)
                gain = (2-gap/4)*l+extra
                assert gain-price > gap/4
                count += 1
    return count


def decode():
    prime = 1009
    # 三个实参数满足第三项为前两项之和。选取同时保留各方向的域值。
    w = (1, 37, 38)
    assert w[2] == w[0]+w[1]
    directions = [(1, 0), (0, 1)] + [(w[2]-i, i) for i in range(1, 16)]
    count = 0
    for (a, b), (c, d) in combinations(directions, 2):
        inv = pow(a*d-b*c, -1, prime)
        for x, y in product([0, 1, 378, 1008], repeat=2):
            for k, h in [(0, 0), (1, -13), (-13, 7)]:
                v = (prime**2*(a*x+b*y)+k*x+h*y) % prime**3
                z = (prime**2*(c*x+d*y)-h*x+k*y) % prime**3
                u = round(F(v, prime**2))
                t = round(F(z, prime**2))
                assert (d*u-b*t)*inv % prime == x
                assert (a*t-c*u)*inv % prime == y
                count += 1
    return count


if __name__ == "__main__":
    print("逐个反解成功数与单一例外数", interpolation())
    print("路径标号掩码数与指定末行的双向估计数", path_counts())
    print("抽样位置的概率指数核验数", exponents())
    print("任取两点加误差的反解核验数", decode())
