"""取整带的九列证书、独立拼接、双侧换权与残差尺度的有限复核。"""

from collections import Counter
from fractions import Fraction as F
from itertools import combinations, product
from math import comb
from random import Random


POINTS = ((-17, 16, 5), (9, 21, 8), (-13, 2, 6), (27, 10, -2),
          (-4, 22, 4), (7, -29, -1), (16, -6, -1), (-8, -15, -2),
          (19, -23, -8))


def determinant(cols):
    (a, d, g), (b, e, h), (c, f, i) = cols
    return a*(e*i-f*h) - b*(d*i-f*g) + c*(d*h-e*g)


def solve(triple, nums):
    # 直接解三个仿射方程，与正文消去一个截距的算法交叉核对。
    mat = [(POINTS[k][0], POINTS[k][1], 12) for k in triple]
    columns = list(zip(*mat))
    det = determinant(columns)
    if not det:
        return None
    rhs = tuple(F(POINTS[k][2])-F(12*r, 512) for k, r in zip(triple, nums))
    v = [determinant(columns[:i]+[rhs]+columns[i+1:])/det for i in range(3)]
    a, b, c = v
    hs = [(z-a*x-b*y)/12-c for x, y, z in POINTS]
    assert [hs[k] for k in triple] == [F(r, 512) for r in nums]
    return v, hs


def integer_heights(triple, nums):
    i, j, k = triple
    x, y, z = POINTS[i]
    u, v, z1 = POINTS[j]
    s, t, z2 = POINTS[k]
    u -= x
    s -= x
    v -= y
    t -= y
    d = u*t-v*s
    assert d
    r, w, h = nums
    f = 512*(z1-z)-12*(w-r)
    g = 512*(z2-z)-12*(h-r)
    a = f*t-v*g
    b = u*g-s*f
    return [F(12*r*d+512*d*(zz-z)-a*(xx-x)-b*(yy-y), 12*512*d)
            for xx, yy, zz in POINTS]


def verify_nine():
    expected = [(871, 249, 195), (1543, 330, 243), (2112, 357, 253),
                (2472, 362, 254), (2719, 365, 256), (2776, 365, 256),
                (2800, 365, 256)]
    masks = {}
    classes = set()
    total = used = 0
    for i in range(7):
        for j, k in combinations(range(i+1, 9), 2):
            triple = i, j, k
            for ns in product((-1, 1, 511, 513), repeat=3):
                total += 1
                val = solve(triple, ns)
                if val is None:
                    continue
                row, hs = val
                assert hs == integer_heights(triple, ns)
                if any(t <= -1 or t >= 2 or t in (0, 1) for t in hs):
                    continue
                mask = sum(1 << j for j, t in enumerate(hs) if 0 < t < 1)
                used += 1
                masks[mask] = row
                classes.add(min(mask, 511-mask))
        assert (used, len(masks), len(classes)) == expected[i]
    assert total == comb(9, 3)*4**3
    assert classes == set(range(256))
    assert all(k in masks or k ^ 511 in masks for k in range(512))
    print("九列证书的试验、合格、记录、互补类数量", total, used, len(masks), len(classes))
    return masks


def verify_products(masks, rng):
    count = 0
    for s in range(2, 25):
        k, h = divmod(s+1, 3)
        assert 8*k+2*h+1 == 2*s+3+2*k <= comb(s+3, 2)
        for _ in range(30):
            choices = rng.choices(list(masks), k=k)
            beta = masks[choices[0]][2]
            alpha = [x for m in choices for x in masks[m][:2]]
            alpha.extend(masks[m][2]-beta for m in choices[1:])
            for b, m in enumerate(choices):
                for j, (x, y, z) in enumerate(POINTS):
                    t = (z-alpha[2*b]*x-alpha[2*b+1]*y)/12-beta
                    if b:
                        t -= alpha[2*k+b-1]
                    assert -1 < t < 2 and t not in (0, 1)
                    assert int(0 < t < 1) == (m >> j) & 1
                    count += 1
            for _ in range(h):
                w = rng.randrange(4)
                alpha.append(F(-5+2*w, 4)-beta)
                hs = [t-alpha[-1]-beta for t in (0, F(1, 2))]
                assert all(-1 < t < 2 and t not in (0, 1) for t in hs)
                assert sum(1 << j for j, t in enumerate(hs) if 0 < t < 1) == (0, 1, 3, 2)[w]
                count += 2
            assert len(alpha) == s
    print("独立拼接的逐项复核数", count)


def verify_centers(rng):
    count = 0
    for s in range(1, 6):
        def dot(p, q):
            return sum(x*y for x, y in zip(p, q))

        def delta(p, q):
            return tuple(x-y for x, y in zip(p, q))

        for _ in range(1700):
            m = rng.randrange(2, 200)
            a, x = (tuple(rng.randrange(m) for _ in range(s)) for _ in range(2))
            p, q = (tuple(rng.randrange(-m, 2*m) for _ in range(s)) for _ in range(2))
            b, c = rng.randrange(m), -rng.randrange((s+1)*m)
            t = F(rng.randrange(-2*m, 2*m), rng.randrange(1, 9))
            scale = F(rng.randrange(2, 2*m+1), 2)
            u = b-t+F(dot(delta(a, p), q), m)
            v = c+t+F(dot(p, x), m)
            d = b+c+F(dot(a, x), m)
            assert (u+v+F(dot(delta(a, p), delta(x, q)), m))/scale == d/scale
            other = -t-F(dot(p, q), m)
            assert c-other+F(dot(delta(x, q), p), m) == v
            assert b+other+F(dot(q, a), m) == u
            assert -c-b-dot(a, x)//m == -(d//1)
            assert (d+F(1, 2*m))//1 == d//1
            assert abs(-d-(-c-b-dot(a, x)//m)) < 1
            count += 1
    print("双侧中心、取整边界与不同带宽核验数", count)


def verify_translates(rng):
    count = 0
    for s in (1, 2):
        for side in (2, 4, 8):
            child = side//2
            size = 11
            fun = {p:rng.randrange(7) for p in product(range(size), repeat=s)}
            hist = [Counter() for _ in range(2**s)]
            for origin in product(range(-side, size), repeat=s):
                blocks = [0]*(2**s)
                for h in product(range(side), repeat=s):
                    group = sum((z//child) << j for j, z in enumerate(h))
                    a = tuple(z+w for z, w in zip(origin, h))
                    blocks[group] += fun.get(a, 0)
                for t, z in enumerate(blocks):
                    hist[t][z] += 1
                count += 1
            assert all(q == hist[0] for q in hist)
            assert sum(u*w for u, w in hist[0].items()) == child**s*sum(fun.values())
    print("整数平移下各子盒的均值分布核验数", count)


def main():
    rng = Random(1569)
    verify_products(verify_nine(), rng)
    verify_centers(rng)
    verify_translates(rng)


if __name__ == "__main__":
    main()
