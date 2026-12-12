"""在严格有理数实例上独立核对笔记 38k 的逐层出生圆计数。"""

from collections import Counter
from fractions import Fraction as F
from itertools import combinations, product
from math import comb
from random import Random


def cross(u, v):
    return u[0] * v[1] - u[1] * v[0]


def minus(u, v):
    return u[0] - v[0], u[1] - v[1]


def height(p, q):
    return p[0] ** 2 + q * p[1] ** 2


def instance(seed, count):
    rng = Random(seed)
    red, blue = [], []
    for i in range(2 * count):
        t = F(200 * i + rng.randrange(120) - 200 * count, 100 * count)
        radius = 1 + (-1 if i % 2 == 0 else 1) * F(rng.randrange(1, 100), 10**8)
        point = (radius * (1 - t*t) / (1 + t*t),
                 radius * F(2, 3) * 2*t / (1 + t*t))
        (red if i % 2 == 0 else blue).append(point)
    blue.extend(product((F(-5), F(5)), repeat=2))
    return red, blue


def clip(poly, a, b, w):
    """以闭半平面裁剪中心多边形；正面积恰好给全部约束的严格可行性。"""
    if not poly:
        return []
    result = []
    x, y = poly[-1]
    before = a*x + b*y - w
    for u, v in poly:
        after = a*u + b*v - w
        if before * after < 0:
            t = before / (before - after)
            result.append((x + t*(u-x), y + t*(v-y)))
        if after <= 0:
            result.append((u, v))
        x, y, before = u, v, after
    return result


def direct_faces(red, blue, q):
    """直接在中心平面枚举全部红子集；不使用交叉弦公式。"""
    counts = Counter()
    inequalities = [
        [(s[0]-p[0], s[1]-p[1], height(s, q)-height(p, q)) for s in blue]
        for p in red
    ]

    def visit(poly, first, size):
        counts[size] += 1
        for i in range(first, len(red)):
            part = poly
            for a, b, w in inequalities[i]:
                part = clip(part, a, b, w)
                if len(part) < 3:
                    break
            if len(part) >= 3 and sum(cross(part[j-1], p)
                                      for j, p in enumerate(part)) > 0:
                visit(part, i+1, size+1)

    # 四个远蓝角的最大投影至少比任一红点高 3 倍的参数无穷范数；
    # 其高度至多 125，故盒子严格包含每个非空可行中心域。
    box = F(60)
    visit([(-box, -box), (box, -box), (box, box), (-box, box)], 0, 0)
    return counts


def pair_gates(u, v, blue):
    """用交叉弦能量的两个端值取最紧下界、上界及相应的一颗蓝支撑。"""
    lo, hi = F(1), F(4)
    left = right = None
    e = minus(v, u)
    for s, t in combinations(blue, 2):
        f = minus(t, s)
        det = cross(e, f)
        if not det:
            continue
        su = minus(s, u)
        alpha, beta = cross(su, f)/det, cross(su, e)/det
        if not (0 < alpha < 1 and 0 < beta < 1):
            continue
        we, wf = alpha*(1-alpha), beta*(1-beta)
        intercept = wf*f[0]**2 - we*e[0]**2
        slope = wf*f[1]**2 - we*e[1]**2
        assert intercept + F(9, 4)*slope > 0
        if slope > 0 and -intercept/slope > lo:
            lo, left = -intercept/slope, s
        if slope < 0 and -intercept/slope < hi:
            hi, right = -intercept/slope, s
    return (lo, left), (hi, right)


def core_size(q, u, v, s, red, blue):
    e, f = minus(v, u), minus(s, u)
    de, df = height(v, q)-height(u, q), height(s, q)-height(u, q)
    det = cross(e, f)
    a, b = (de*f[1]-df*e[1])/det, (e[0]*df-f[0]*de)/det
    w = height(u, q)-a*u[0]-b*u[1]

    def sign(p):
        return a*p[0] + b*p[1] + w - height(p, q)

    assert sum(sign(p) == 0 for p in red) == 2
    assert sum(sign(s0) == 0 for s0 in blue) == 2
    assert all(sign(s0) <= 0 for s0 in blue)
    return sum(sign(p) > 0 for p in red)


def verify(seed, count):
    red, blue = instance(seed, count)
    spectra = [Counter(), Counter()]
    for u, v in combinations(red, 2):
        for side, (q, anchor) in enumerate(pair_gates(u, v, blue)):
            if anchor is not None:
                spectra[side][core_size(q, u, v, anchor, red, blue)] += 1
    for q, spectrum in zip((F(1), F(4)), spectra):
        faces = direct_faces(red, blue, q)
        for size in range(2, count + 1):
            born = sum(multiplicity * comb(core, size-2)
                       for core, multiplicity in spectrum.items())
            assert faces[size] + born == comb(count, size), (seed, q, size)
        for core in range(max(faces)-1, count-1):
            assert spectrum[core] == count-1-core, (seed, q, core)
    return sum(spectra[0].values()), sum(spectra[1].values())


if __name__ == "__main__":
    total = 0
    for seed, count in ((3, 8), (11, 10), (29, 12)):
        left, right = verify(seed, count)
        total += left + right
        print(f"红点 {count} 个，左侧出生 {left} 条边，右侧出生 {right} 条边。")
    print(f"两端全部面数及高层核心重数均通过，共核对 {total} 个临界圆。")
