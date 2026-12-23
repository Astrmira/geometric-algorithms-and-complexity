"""用有理数核对同步墙边剖分、整列异号收费和两端插值。"""
from collections import Counter
from fractions import Fraction as F
from itertools import product


def area(a, b, c):
    return (b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0])


def thin(xs):
    # 尖点始终正对中位分点。子尖点只取可用高度的一半。
    data = []
    n = len(xs)-1
    def base(i):
        return xs[i], F(0), i

    def visit(i, j, z):
        h = (i+j)//2
        assert z[0] == xs[h]
        for a, b in ((i, h), (h, j)):
            if b == a+1:
                data.append((i, j, (base(a), base(b), z)))
                continue
            m = (a+b)//2
            x = i if b == h else j
            child = (xs[m], z[1]*F(xs[m]-xs[x], xs[h]-xs[x])/2, m)
            data.append((i, j, (base(a), child, z)))
            data.append((i, j, (child, base(b), z)))
            visit(a, b, child)

    apex = (xs[n//2], F(1), n//2)
    visit(0, n, apex)
    # 沿边界的单向边恰出现一次，内部边反向配对。正向三角形的总面积相等。
    directed = Counter()
    total = F(0)
    for i, j, tri in data:
        assert all(i <= p[2] <= j for p in tri)
        value = area(*tri)
        assert value > 0
        total += value
        directed.update(zip(tri, tri[1:]+tri[:1]))
    assert total == area(base(0), base(n), apex)
    boundary = [(base(i), base(i+1)) for i in range(n)]
    boundary.extend(((base(n), apex), (apex, base(0))))
    assert all(directed[e] == 1 for e in boundary)
    directed.subtract(boundary)
    assert all(t in (0, 1) and t == directed[b, a] for (a, b), t in directed.items())
    assert len(data) <= 4*n
    return data


def scales(xs, data):
    # 不预设等间距。在每档直接数一个点被用作端或被区间覆盖的次数。
    n = len(xs)-1
    charge = Counter()
    lengths = Counter()
    for i, j, tri in data:
        level = (j-i).bit_length()-1
        lengths[level] += 1
        charge.update((level, x) for x in range(i, j+1))
    assert max(charge.values()) <= 16
    assert all(v*(1 << k) <= 16*n for k, v in lengths.items())
    # 穷举严格偏高、命中列、严格偏低的顺序。凸下端和凹上端各给一段。
    cases = 0
    for a in range(n+2):
        for b in range(a, n+2):
            signs = [-1]*a+[0]*(b-a)+[1]*(n+1-b)
            cross = Counter()
            for i, j, tri in data:
                values = [signs[t[2]] for t in tri]
                if 0 not in values and min(values) < 0 < max(values):
                    cross[(j-i).bit_length()-1] += 1
                    assert i < a <= j
            assert max(cross.values(), default=0) <= 16
            cases += 1
    return cases


def contacts(xs, data):
    # 两个分片线性端高允许在边的两端收缩。检验经过三个极限列凸包的仿射探针。
    n = len(xs)-1
    den = xs[-1]-xs[0]
    ys = [F(x-xs[0], den) for x in xs]
    cases = 0
    for shift, tilt, up, down in product(range(-2, 3), range(-3, 4), (0, 2), (0, 1)):
        low = [down*y*(y-1) for y in ys]
        high = [up*y*(1-y) for y in ys]
        h = [tilt*y+shift for y in ys]
        for i, j, tri in data:
            ids = [q[2] for q in tri]
            hit = min(low[x]-h[x] for x in ids) <= 0 <= max(high[x]-h[x] for x in ids)
            if hit and not any(low[x] <= h[x] <= high[x] for x in ids):
                assert any(h[x] > high[x] for x in ids)
                assert any(h[x] < low[x] for x in ids)
                assert min(h[0], h[-1]) < 0 < max(h[0], h[-1])
            cases += 1
    return cases


def iterations():
    # 所选直边贯穿内点，两端的真实命中固定。横向另有一份可选的重心平均。
    checked = 0
    for n, s, t, q in product(range(3, 16), range(-2, 3), range(-3, 4), (1, 4)):
        xs = [i*i+i for i in range(n+1)]
        h = [s*x+t for x in xs]
        gap = [q*x*(xs[-1]-x) for x in xs]
        a = [F(u+v) for u, v in zip(h, gap)]
        b = [F(u-v) for u, v in zip(h, gap)]
        def between(f, i):
            return (f[i-1]*(xs[i+1]-xs[i])+f[i+1]*(xs[i]-xs[i-1]))/(xs[i+1]-xs[i-1])
        for step in range(5):
            aa, bb = a[:], b[:]
            for i in range(1, n):
                z = F(gap[i], i+2)
                aa[i] = max(between(a, i), h[i]-z)
                bb[i] = min(between(b, i), h[i]+z)
                assert a[i] >= aa[i] >= h[i] >= bb[i] >= b[i]
                checked += 1
            a, b = aa, bb
    # 单个内点若只看短直径，中心的松弛量会破坏去掉中心权后的推断。
    assert F(3, 4)*1+F(1, 4)*(-1) > 0 and F(-1) < 0
    return checked


def main():
    grids = pieces = orders = cuts = 0
    for n in [*range(2, 36), 45, 63, 64, 65, 1023]:
        for xs in (list(range(n+1)), [i*i+3*i for i in range(n+1)]):
            data = thin(xs)
            grids += 1
            pieces += len(data)
            if n <= 65:
                orders += scales(xs, data)
            if n <= 16:
                cuts += contacts(xs, data)
    print(f"同步墙边　{grids} 份有理剖分，{pieces} 只正面积三角形，"
          f"{orders} 组单次异号次序，{cuts} 个平面接触判断，{iterations()} 次双侧更新")


if __name__ == "__main__":
    main()
