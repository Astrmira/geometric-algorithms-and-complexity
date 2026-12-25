"""用整数和有理数核验奇点、近切线、消元降次和无用分支。"""

from fractions import Fraction as F
from itertools import product
from math import comb, factorial
from random import Random


def multiply(a, b):
    out = [0] * (len(a) + len(b) - 1)
    for i, x in enumerate(a):
        for j, y in enumerate(b):
            out[i+j] += x*y
    return out


def derivative_value(poly, j, t):
    return sum(poly[i]*t**(i-j)*factorial(j)*comb(i, j)
               for i in range(j, len(poly)))


def verify_component(parts, slope, h, gap):
    # 各齐次项由 z、y-az 和 (y-az)^2+(bz)^2 的乘积给出。
    d = max(parts)
    coeff = {}
    restriction = [0] * (d+1)
    for k, (scale, roots) in parts.items():
        p = [scale]
        for a, b in roots:
            if a is None:
                q = [0, 1]
            else:
                u = slope-a
                assert abs(u) >= gap
                q = [h, u] if not b else [h*h, 2*h*u, u*u+b*b]
            p = multiply(p, q)
        assert len(p) == k+1 and p[k]
        coeff[k] = abs(p[k])
        for i, val in enumerate(p):
            restriction[i] += val
    assert restriction[d]
    if not h:
        assert restriction[0] == 0
        return 0, 0
    radius = F(64*d*abs(h), gap)
    norm = sum(abs(v)*radius**k for k, v in enumerate(restriction))
    main = sum(v*radius**k for k, v in coeff.items())
    assert norm*32 > 31*main and abs(restriction[0])*64 <= main
    # 若函数在平方节点的读数不改号，均值定理给出导数异号或为零。
    slopes = []
    for sign in [-1, 1]:
        prev = restriction[0]
        for j in range(1, d+1):
            value = derivative_value(restriction, 0, sign*radius*j*j)
            if value*prev <= 0:
                return 0, 1
            slopes.append(sign*(value-prev))
            prev = value
    assert min(slopes) <= 0 <= max(slopes)
    return 1, 1


def basis_norms():
    checked = 0
    for d in range(1, 65):
        total = 0
        for j in range(d+1):
            bound = F(1)
            for k in range(d+1):
                if j != k:
                    bound *= F(1+k*k, abs(j*j-k*k))
            total += bound
            if j:
                assert bound*j*j < 16
            checked += 1
        assert total < 37
    return checked


def singularities():
    rng = Random(1496)
    trials = shifted = first = 0
    for d, case in product(range(1, 9), range(95)):
        s = F(rng.randint(-11, 11), 13)
        h = F(rng.choice([-3, 0, 1, 2]), 2**(case % 21))
        gap = F(1, 2**(case % 14))
        parts = {}
        for k in range(1+case % d, d+1):
            rem = k
            roots = []
            while rem:
                if rng.randrange(4) == 0:
                    roots.append((None, 0))
                    rem -= 1
                    continue
                b = rng.randint(1, 5) if rem >= 2 and rng.randrange(2) else 0
                roots.append((s+gap*rng.choice([-1, 1, 3]), b))
                rem -= 2 if b else 1
            parts[k] = (rng.choice([-1, 2, -5, 7])*2**rng.randrange(101), roots)
        j, moved = verify_component(parts, s, h, gap)
        trials += 1
        shifted += moved
        first += j
    assert verify_component({2: (1, [(0, 1)])}, 1, 1, 1) == (1, 1)
    assert first and shifted > first
    return trials+1, shifted+1, first+1


def unused_branches():
    # 同一二次方程的两份根独立取值。相等的分支使商的分母为零。
    count = 0
    for x, y, lead in product(range(-9, 10), range(-9, 10), [2, 5, -3]):
        if x == y:
            continue
        # 用带有消失三次项的方程，清分母后只计算分母本身的特征多项式。
        poly = [lead*x*y, -lead*(x+y), lead, lead*0]
        while poly[-1] == 0:
            poly.pop()
        coeff = [1]
        for u, v in product((x, y), repeat=2):
            coeff = multiply(coeff, [-lead*(u-v), 1])
        assert coeff == [0, 0, poly[2]*4*poly[0] - poly[1]**2, 0, 1]
        assert derivative_value(coeff, 0, lead*(x-y)) == 0
        assert (x-y)**2*lead**2 == abs(coeff[2])
        count += 1
    return count


if __name__ == "__main__":
    print("直线限制、非零偏移、仅靠导数定位", *singularities())
    print("平方节点插值基范数", basis_norms())
    print("无用分支令分母为零时的独立消元", unused_branches())
