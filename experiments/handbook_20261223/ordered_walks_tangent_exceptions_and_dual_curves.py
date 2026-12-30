"""用整数或分数核对递增路、切向例外和逐行预报。"""

from collections import Counter, defaultdict
from fractions import Fraction as F
from itertools import combinations, product
from random import Random


def walks():
    rng = Random(2183)
    total = 0
    for n in range(3, 16):
        for degree, stops in product((1, 2, 3), (3, 5, 8)):
            edges = []
            for layer in range(stops):
                for _ in range(degree):
                    order = list(range(n))
                    rng.shuffle(order)
                    for u, v in zip(order[::2], order[1::2]):
                        edges.append((layer, u, v))
            # 同层的更新一律只能看到本层以前的路径。
            table = [[1]*n]+[[0]*n for _ in range(4)]
            before = []
            for layer in range(stops):
                before.append([row[:] for row in table])
                for i, u, v in edges:
                    if i == layer:
                        for h in range(4):
                            table[h+1][u] += before[-1][h][v]
                            table[h+1][v] += before[-1][h][u]
            for a in (1, 2, 3):
                current = list(range(len(edges)))
                for j in range(1, 5):
                    marked = set()
                    for u in range(n):
                        around = [e for e in current if u in edges[e][1:]]
                        marked.update(around[:a+degree-1])
                    current = [e for e in current if e not in marked]
                    for e in current:
                        t, u, v = edges[e]
                        assert min(before[t][j][u], before[t][j][v]) >= a**j
                        total += 1
    assert total > 100
    return total


def dyadic(x):
    assert x > 0
    i = x.numerator.bit_length() - x.denominator.bit_length()
    return i - (x < F(2)**i)


def lines():
    total = steep = 0
    # 曲线取 S=aY+c。切线可以竖直，含接近零和很大的横距。
    xs = [F(-2)**i for i in range(-16, 20)]
    xs += [F(0), F(2)**(-210), -F(2)**128]
    bins = {dyadic(abs(x-y)) for x, y in combinations(xs, 2)}
    for j, slope in enumerate((F(1), F(-7, 3), F(0))):
        y = [slope*x-F(j, 7)+F(i*i, 10**6) for i, x in enumerate(xs)]
        width = max(xs)-min(xs)
        parts = defaultdict(list)
        for i, x in enumerate(xs):
            v = (F(0), F(1)) if i % 9 == 0 else (F(1), F(-2)**(i-18))
            r = abs(v[0]/v[1])
            if r and any(r/2 <= abs(x-z) <= 2*r for z in xs):
                t = dyadic(r)
                assert min(abs(t-b) for b in bins) <= 1
                part = (t, (8*x//(F(2)**t)) % 40)
            else:
                part = None
            parts[part].append(i)
        # 再选同档的大组，检查两个方向的仿射逆支。
        for t in (-8, 0, 9):
            group = defaultdict(list)
            for i, x in enumerate(xs):
                group[(8*x//(F(2)**t)) % 40].append(i)
            for key, block in group.items():
                parts[(t, key, 1)] = block
        for key, block in parts.items():
            for p, q in product(block, repeat=2):
                if p == q:
                    continue
                d = xs[q]-xs[p]
                if key is not None and len(key) == 3:
                    t = key[0]
                    a, b = F(1), F(-1)**q*F(2)**(-t)
                else:
                    a, b = (F(0), F(1)) if q % 9 == 0 else (F(1), F(-2)**(q-18))
                den = a-d*b
                assert den and abs(den) >= abs(a)/2
                sig = slope+F(1, 10000)/width
                w = y[q]-d*sig
                pred = y[q]+a*(y[p]-w)/den
                assert abs(pred-y[q]) <= 2*abs(y[p]-w)
                assert abs(y[p]-w) <= F(1, 50)+F(1, 10000)
                if not a:
                    assert pred == y[q]
                    steep += 1
                total += 1
    assert steep
    return total, steep


def forbid():
    # 循环定向在每个目标都禁满时留下恰好 2M+1 项。
    total = 0
    for m in range(1, 41):
        n = 2*m+1
        incoming = Counter()
        for a, b in combinations(range(n), 2):
            incoming[b if (b-a) % n <= m else a] += 1
        assert len(incoming) == n and set(incoming.values()) == {m}
        assert n*(n-1)//2 == n*m and (n+1)*n//2 > (n+1)*m
        total += 1
    return total


def dual():
    # 对偶直线 S=t、B=-ct+1。在 x=c 的投影完全退化。
    total = 0
    for c in [F(0), F(1, 7), F(-2)**60]:
        points = [c+sgn*F(2)**e*k/7
                  for sgn, e, k in product((-1, 1), (-130, 0, 180), (7, 8, 11))]
        bins = defaultdict(list)
        for x in points:
            bins[dyadic(abs(x-c))].append(x)
        for block in bins.values():
            width = max(block)-min(block)
            for x in block:
                assert abs(x-c)*4 >= width
                y = 1+3*(x-c)+F(1, 100)
                slope = (y-1)/(x-c)
                assert abs(slope-3)*width <= F(4, 100)
                total += 1
    return total


if __name__ == "__main__":
    print("同步删除后逐边统计严格递增路，通过", walks(), "次")
    count, steep = lines()
    print("水平分组和两向检验通过", count, "次，其中常值转移", steep, "次")
    print("禁止来源的奇环等号通过", forbid(), "组，对偶分支通过", dual(), "次")
