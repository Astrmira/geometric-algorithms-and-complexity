"""用整数计数、有限和集和有缺口的时刻核验方向压缩与逐行深度。"""
from collections import Counter, defaultdict
from fractions import Fraction
from itertools import combinations, permutations, product
from math import ceil, log2

from depth_packing_and_ordered_sampling import depth


def entropy(counts):
    n = sum(counts.values())
    return log2(n) - sum(c * log2(c) for c in counts.values()) / n


def uncertainty(block, shifts):
    sums = Counter()
    for z in block:
        for s, c in shifts.items():
            sums[z+s] += c
    return log2(len(block)) + entropy(shifts) - entropy(sums)


def clocks():
    projections = swaps = 0
    for theta in [(1,), (1, 0), (1, 1), (2, -3), (3, 17)]:
        b, m = len(theta), 1
        k = 8*b*m

        def value(a):
            return sum(x*y for x, y in zip(theta, a))
        noise = Counter(map(value, product(range(k), repeat=b)))
        reps = {value(a): a for a in product(range(-m, m+1), repeat=b)}
        for q in range(2, min(5, len(reps))+1):
            for block in combinations(reps, q):
                raw = Counter(tuple(x+y for x, y in zip(reps[z], w))
                              for z in block for w in product(range(k), repeat=b))
                exact = uncertainty(block, noise)
                lifted = log2(q) + b*log2(k) - entropy(raw)
                assert exact+1e-10 >= lifted >= log2(q)-b*log2(1+2*m/k)-1e-10
                assert exact > log2(q)/2
                projections += 1
    for clock in [tuple(range(9)), (0, 1, 10, 1000, 1001, 10**20, 10**80)]:
        for q in range(2, len(clock)+1):
            for block in combinations(clock, q):
                exact = uncertainty(block, Counter(clock))
                assert exact+1e-10 >= (q-1)/len(clock)
                swaps += 1
    print(f"核对整数投影及缺项 {projections} 组，任意实数时刻的交换估计 {swaps} 组。")


def compress():
    directions = [(1, 0), (0, 1), (1, 1), (1, -1), (2, 1), (3, -2)]
    sites = list(product(range(13), repeat=2))
    k = 8
    costs = {}
    for a, b in directions:
        sums = Counter((x+a*t, y+b*t) for x, y in sites for t in range(k))
        costs[a, b] = log2(k*len(sites)) - entropy(sums)
    verified = 0
    for order in permutations(directions):
        accepted = []
        encoded = {(0, 0): ()}
        for a, b in order:
            larger = {}
            for (x, y), w in encoded.items():
                for t in range(k):
                    z = x+a*t, y+b*t
                    if z in larger:
                        old = larger[z]
                        n = t-old[-1]
                        weights = [u-v for u, v in zip(old, w)]
                        assert 1 <= abs(n) < k and max(map(abs, weights)) < k
                        for r, target in enumerate((a, b)):
                            assert n*target == sum(c*d[r] for c, d in zip(weights, accepted))
                        verified += 1
                        break
                    larger[z] = w+(t,)
                else:
                    continue
                break
            else:
                accepted.append((a, b))
                encoded = larger
        assert len(encoded) == k**len(accepted)
        assert sum(costs[v] for v in accepted) <= log2(len(sites))+1e-10
    print(f"核对极大单射和集产生的非零整系数关系 {verified} 组。")


def vertical():
    # 曲线横坐标可反向，图像可向下弯曲。用每四项构成的两个不交弦作证。
    c = Fraction(21, 20)
    k = ceil(128*c**6)
    q = 100*k+2
    verified = total = 0
    for mode, sx, sy in product(range(3), (-1, 1), (-1, 1)):
        times = [(t if mode == 0 else t*t+3*t if mode == 1 else
                  t+(10**30 if t > q//7 else 0)) for t in range(q)]
        a, b = times[ceil(q/4)-1], times[3*q//4-1]
        groups = defaultdict(list)
        for t in times:
            if a <= t <= b:
                groups[min(k-1, (t-a)*k//(b-a))].append(t)
        g = max(groups.values(), key=len)
        d = len(g)//4
        assert 2*k*len(g) >= q and d > 0
        r = times[-1]
        scale = 100*r
        level = 100*scale*r
        assert scale+2*r <= c*scale
        assert 2*level+6*r*(scale+r) <= c*2*level

        def point(t):
            x = t*(scale+t)
            return sx*x, sy*x*x*(level+x)

        for t in g[d:-d]:
            x, y = point(t)
            h = (2*level+6*abs(x))*(scale+2*t)**2*(t-a)*(b-t)
            step = 1 << (int(h/(4*c**3)).bit_length()-1)
            assert h/(8*c**3) <= step <= h/(4*c**3)
            z = x, y+sy*step, 1
            sample = []
            for j in range(d):
                u, v, l, w = g[j], g[-1-j], times[j], times[-1-j]
                assert l < a <= u < t < v <= b < w
                for left, right, inner in ((u, v, True), (l, w, False)):
                    x0, y0 = point(left)
                    x1, y1 = point(right)
                    offset = sy*((y0-y)*(x1-x)+(y1-y)*(x-x0))*sx
                    assert 0 < offset
                    assert (offset < step*abs(x1-x0)) == inner
                    sample.extend([(x0, y0), (x1, y1)])
                verified += 1
            assert len(set(sample)) == 4*d
            if t == g[d]:
                assert depth(sample, z) >= d
            total += 1
    print(f"核对不等距曲线的中段平移 {total} 个，互不交的内外弦对 {verified} 组。")


if __name__ == "__main__":
    clocks()
    compress()
    vertical()
