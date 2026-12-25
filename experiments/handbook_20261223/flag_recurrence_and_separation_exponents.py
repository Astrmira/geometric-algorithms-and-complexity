"""取整旗的群运算、非帕普斯构型、计数主幂与阶梯分离的精确复核。"""

from fractions import Fraction as Q
from itertools import product
from math import floor
from random import Random


def dot(a, b):
    return sum(x*y for x, y in zip(a, b))


def add(a, b):
    return tuple(x+y for x, y in zip(a, b))


def scale(n, a):
    return tuple(n*x for x in a)


def multiply(u, v):
    a, x, b = u
    p, r, d = v
    return add(a, p), add(x, r), b+d-dot(a, r)


def dilate(n, u):
    a, x, b = u
    return scale(n, a), scale(n, x), n*n*b


def discrepancy(u, v):
    a, _, b = u
    c, x, d = v
    return d+dot(c, x)-b-dot(a, x)


def flags():
    rng = Random(1576)
    total = 0
    for s in range(1, 6):
        for _ in range(300):
            def vector():
                return tuple(Q(rng.randrange(-9, 10), 10) for _ in range(s))

            f, g, z = [(vector(), vector(), vector()[0]) for _ in range(3)]
            n = rng.randrange(1, 10)
            assert multiply(multiply(f, g), z) == multiply(f, multiply(g, z))
            assert dilate(n, multiply(f, g)) == multiply(dilate(n, f), dilate(n, g))
            u, v = [multiply(dilate(n, w), z) for w in (f, g)]
            assert discrepancy(u, v) == n*n*discrepancy(f, g)

            # 用斜率和点的不同伸缩、负锚点与完整向下取整复算跨行误差。
            m = rng.randrange(5, 80)
            h = Q(rng.randrange(16, 32), 256)
            a0, x0 = [tuple(rng.randrange(-m, m+1) for _ in range(s)) for _ in range(2)]
            b0 = rng.randrange(-m, m+1)
            a = add(a0, tuple(floor(m*r/4) for r in f[0]))
            x = add(x0, tuple(floor(4*m*h*r) for r in g[1]))
            da = add(a, scale(-1, a0))
            b = b0+floor(m*h*f[2]-Q(dot(da, x0), m))
            y = b0+floor(m*h*(g[2]+dot(g[0], g[1]))+Q(dot(a0, x), m))
            e = y-b-dot(a, x)//m
            assert abs(e-m*h*discrepancy(f, g)) <= 3*s+5
            assert b-floor(m*h*f[2]-Q(dot(da, x0), m)) == b0

            # 任意整数系数下，形式配对与代入后的真实配对之差。
            left = [f, g, z]
            right = [g, f, z]
            d = [[discrepancy(r, c) for c in right] for r in left]
            mask = rng.randrange(512)
            l = [rng.randrange(-5, 6) for _ in range(3)]
            r = [rng.randrange(-5, 6) for _ in range(3)]
            au = tuple(dot(l, a1) for a1 in zip(*(w[0] for w in left)))
            xv = tuple(dot(r, x1) for x1 in zip(*(w[1] for w in right)))
            formal = error = 0
            for i, j in product(range(3), repeat=2):
                c, a1 = right[j], left[i]
                if mask >> (i*3+j) & 1:
                    formal += l[i]*r[j]*(c[2]+dot(c[0], c[1])-a1[2])
                    error += l[i]*r[j]*d[i][j]
                else:
                    formal += l[i]*r[j]*dot(a1[0], c[1])
            assert formal-dot(au, xv) == error
            total += 1
    print("旗群、交叉误差、逆锚点和形式配对", total, "组")


def non_pappus():
    count = 0
    for w, i, j in product((Q(19, 10), Q(2), Q(21, 10)), range(7, 19), range(7, 19)):
        t, v = Q(1, 2**i), Q(1, 2**j)
        points = {
            "A": (0, 0), "B": (0, t), "C": (0, 1),
            "a": (1, 0), "b": (1, w*t), "c": (1, 1),
            "X": (1/(1+w)+v, w*t/(1+w)+w*t*v),
            "Y": (Q(1, 2), Q(1, 2)),
            "Z": ((1-t)/(2-(1+w)*t), (1-w*t*t)/(2-(1+w)*t)),
        }
        # 齐次直线系数由端点重算，包括两条初始竖线和最后一条线。
        lines = {}
        for key in ("ABC", "abc", "AbX", "BaX", "AcY", "CaY", "BcZ", "CbZ", "YZ"):
            (x, y), (p, q) = (points[k] for k in key[:2])
            a, b, c = y-q, p-x, x*q-p*y
            if b:
                a, c, b = Q(a, b), Q(c, b), 1
            assert b-Q(a, 4) != 0
            lines[key] = (a, b, c)
        m = -lines["YZ"][0]
        assert (m+1)/(m-1+2*t) == w
        assert len(set(points.values())) == len(set(lines.values())) == 9
        for key, (a, b, c) in lines.items():
            for label, (x, y) in points.items():
                err = a*x+b*y+c
                assert a*(x+Q(y, 4))+(b-Q(a, 4))*y+c == err
                if key == "BaX" and label == "X":
                    assert err == (1+w)*t*v
                elif label in key:
                    assert err == 0
                else:
                    assert abs(err) >= min(t, v)/4
                count += 1
    print("非帕普斯构型的关联、非关联及剪切残差", count, "项")


def powers():
    def exponents(s, u, v):
        m = min(s, u)
        a = [s+u+1-2*i for i in range(1, m+1)]
        costs = [j*v+(u-j)*(s-j) for j in range(m+1)]
        d = min(costs)
        assert sum(min(x, v) for x in a) == d
        assert costs.count(d) == 1+a.count(v)
        return 1+s*(u+v+2)-d, a.count(v)

    total = 0
    for s, u, v in product(range(1, 13), range(32), range(32)):
        d, multiplicity = exponents(s, u, v)
        assert (d, multiplicity) == exponents(s, v, u)
        if s == 1:
            assert d == max(u, v)+3 and multiplicity == (u == v != 0)
        total += 1
    print("完全二分图主幂、重数和转置对称性", total, "组")


def steps():
    total = 0
    for h in range(2, 46):
        for s in range(1, h):
            # 正弦乘积的零位只由整数同余决定。逐条检查负幂位置及下三角支撑。
            for k in range(1-h, h):
                zero = 1 <= k % h < s
                power = h-s+k
                if k == 0:
                    assert not zero and power == h-s
                if k > 0:
                    assert zero or power >= h
                if power < 0:
                    assert zero
                total += 1
    print("阶梯构造的零位和幂次", total, "项")

    count = 0
    for bits in range(1 << 16):
        rows = [bits >> (4*i) & 15 for i in range(4)]
        ordered = sorted(set(rows)-{0}, key=int.bit_count, reverse=True)
        witness = any(x & ~y and y & ~x for x in rows for y in rows)
        if not witness:
            for i, x in enumerate(ordered):
                y = ordered[i+1] if i+1 < len(ordered) else 0
                assert x & ~y
                z = x & ~y
                assert all((w & z == z) if j <= i else (w & z == 0)
                           for j, w in enumerate(ordered))
        else:
            assert any(x & ~y and y & ~x for x, y in zip(ordered, ordered[1:]))
        count += 1
    print("双锚外所有四行四列的嵌套分类", count, "种")


if __name__ == "__main__":
    flags()
    non_pappus()
    powers()
    steps()
