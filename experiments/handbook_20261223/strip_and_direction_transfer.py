"""以有理指数、整数行列式和有序高度块核验跨段传递的计数。"""

from collections import Counter, defaultdict
from fractions import Fraction as Q
from itertools import product
from random import Random


def exponents():
    eps = Q(1, 1000)
    loss = Q(1, 2000)
    assert (11+eps)/3 < 4-loss
    assert 4-eps < 4-loss
    assert 4+5*eps-Q(2, 100) < 4-loss
    assert Q(1, 100) < Q(1, 50)
    for power in range(1, 101):
        delta = Q(1, 2**power)
        exponent = 2+eps
        k = 0
        while Q(1, 4**k) >= delta/2:
            j = Q(3, 2)+exponent/2
            exponent = Q(3, 2)+j/2
            k += 1
        assert 3-exponent == (1-eps)/4**k < delta
        assert (k+2)*(13+1)-k*13 > 13
    print("直带扩张与方向分量的指数通过 100 档")


def triples(rng):
    tested = 0
    for n in range(100, 180):
        groups = [[] for _ in range(10)]
        xs, ys = [0], [0]
        slope = 150
        for i in range(n):
            groups[10*i//n].append(i)
            if i:
                slope -= rng.randint(1, 6)
                dx = rng.randint(1, 5)
                xs.append(xs[-1]+dx)
                ys.append(ys[-1]+slope*dx)
        for p in range(n):
            g = 10*p//n
            left, right = (5, 8) if g < 3 else (1, 4) if g >= 7 else (0, 9)
            for x, y in product(groups[left], groups[right]):
                a, b, c = sorted((p, x, y))
                assert 20*min(b-a, c-b) > n
                area = (xs[c]-xs[a])*(ys[b]-ys[a]) - (xs[b]-xs[a])*(ys[c]-ys[a])
                assert area > 0
                tested += 1
        for _ in range(40):
            a, b, c = sorted(rng.sample(range(n), 3))
            gaps = [(xs[c]-xs[a])*(ys[j]-ys[a]) - (xs[j]-xs[a])*(ys[c]-ys[a])
                    for j in range(a, c+1)]
            level = gaps[b-a]
            assert max(gaps[:b-a+1]) <= level or max(gaps[b-a:]) <= level
    print("给定单点的整组可选三角形", tested, "个，凹函数半段检验 3200 次")


def block_checks(rng):
    checks = kept = 0
    for _ in range(65):
        rows, sites = rng.randint(320, 510), 74
        hist = defaultdict(list)
        logs, seen = [], defaultdict(list)
        k = rng.randrange(3, 8)
        for j in range(rows):
            logs.append((logs[-1] if logs else 0)+rng.randrange(0, 19))
            for p in rng.sample(range(sites), rng.randint(9, 30)):
                if len(hist[p]) >= k:
                    pred = hist[p][-k]
                    d = 1 << ((j-pred).bit_length()-1)
                    seen[d].append((p, j, pred))
                hist[p].append(j)
        for d, flags in seen.items():
            counts = Counter()
            for p, j, pred in flags:
                b = j//d
                start = max(0, b-2)*d
                assert start <= pred < b*d and logs[start] <= logs[pred] <= logs[j]
                counts[p, b] += 1
                assert counts[p, b] <= k
                checks += 1
            for offset in range(3):
                intervals = []
                total = Counter(j//d for _, j, _ in flags if j//d % 3 == offset)
                for b in sorted(total):
                    intervals.append((logs[max(0, b-2)*d], logs[min((b+1)*d, rows)-1], total[b]))
                assert all(i[1] <= j[0] for i, j in zip(intervals, intervals[1:]))
                unit = 12
                cap = max(total.values(), default=1)
                window = Counter()
                for _, j, _ in flags:
                    if j//d % 3 == offset:
                        window[logs[j]//(4*unit)] += 1
                cap = max(cap, 2*max(window.values(), default=1))
                head, last = 0, None
                while head < len(intervals):
                    begin = intervals[head][0]
                    weight = 0
                    while head < len(intervals) and weight < cap:
                        _, end, amount = intervals[head]
                        weight += amount
                        head += 1
                    if weight < cap:
                        break
                    assert weight <= 2*cap
                    if last is not None:
                        assert (begin-unit-4)-last > unit
                    last = end
                    kept += 1
                    skipped = 0
                    while head < len(intervals) and intervals[head][0] <= end+4*unit:
                        skipped += intervals[head][2]
                        head += 1
                    assert skipped <= 2*cap
    print("前驱与逐点块重数", checks, "次，合并后的相隔面积组", kept, "个")


if __name__ == "__main__":
    random = Random(17191720)
    exponents()
    triples(random)
    block_checks(random)
