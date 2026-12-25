"""核验共同参数的乘积计数、多项式消元和对数区间。"""

from itertools import product
from math import comb, prod
from fractions import Fraction
from random import Random


def digits_and_heights():
    tests = 0
    for q, degree, height in product(range(1, 9), [1, 2, 7, 50, 200], [1, 2, 37, 500]):
        base = 8 * (6 * degree) ** q
        eps = 4 * (q + 1) * base * (height + 1)
        count = comb(q + (q + 1) * (base - 1) * degree, q)
        assert count <= (6 * base * degree) ** q
        assert base ** (q + 1) * eps > count * (
            eps + 2 + (q + 1) * (base - 1) * height)
        ws = [3 * height * (3 * degree) ** i for i in range(q)]
        logs = [1 << i for i in range(height.bit_length())]
        logs += [w << i for w in ws for i in range(degree.bit_length())]
        assert all(b >= 2*a for a, b in zip(logs, logs[1:]))
        assert len(logs) == height.bit_length() + q * degree.bit_length()
        assert 2**len(logs) <= comb(q+len(logs)*degree, q) * (3+len(logs)*height)
        tests += 1
    return tests


def product_counts():
    rng = Random(1483)
    checked = separated = 0
    for q, degree, height in product(range(1, 5), range(1, 4), range(1, 5)):
        z = [rng.randrange(2, 60) ** (1 << i) for i in range(q)]
        # 选整数单项式的商，允许零次和重复商。
        for _ in range(14):
            def reading():
                return rng.randrange(1, 2**height + 1) * rng.choice(z)**rng.randrange(degree+1)
            terms = [Fraction(reading(), reading()) for _ in range(4)]
            base = rng.choice([2, 3, 4])
            values = sorted(prod(v**e for v, e in zip(terms, digits))
                            for digits in product(range(base), repeat=len(terms)))
            checked += 1
            if any(2*x > y for x, y in zip(values, values[1:])):
                continue
            separated += 1
            width = len(terms)*(base-1)
            assert len(values) <= comb(q+degree*width, q) * (3+height*width)
    assert separated
    return checked, separated


def multiply(a, b):
    return [[sum(x*y for x, y in zip(r, c)) for c in zip(*b)] for r in a]


def tensor(a, b):
    return [[x*y for x in r for y in t] for r in a for t in b]


def elimination():
    # 两个各选一个实根的二次式，用乘法矩阵检验带非首一系数的消元。
    unit = [[1, 0], [0, 1]]
    tested = 0
    for x, y, a, b in product(range(-5, 6), range(-4, 5), [2, 3, 7], [3, 5]):
        c = [[0, -a*x*(x+1)], [a, a*(2*x+1)]]
        d = [[0, -b*y*y], [b, 2*b*y]]
        u = tensor(c, unit)
        v = tensor(unit, d)
        assert multiply(u, v) == multiply(v, u)
        eigen = tensor([[-x-1], [1]], [[-y], [1]])
        # 计算两根之积加上第一根平方减去第二根，统一乘以首项系数乘积的平方。
        mul = multiply(u, v)
        sq = multiply(u, u)
        mat = [[a*b*mul[i][j]+b*b*sq[i][j]-a*a*b*v[i][j]
                for j in range(4)] for i in range(4)]
        scale = (a*b)**2 * (x*y+x*x-y)
        assert multiply(mat, eigen) == [[scale*r[0]] for r in eigen]
        tested += 1
    return tested


def root_and_width():
    checked = 0
    for deg, root, excess in product(range(1, 11), range(1, 30), [2, 5, 41]):
        # 由一次因子构造真根，直接比较代入后的两大项。
        rem = [excess*(i+1)**2 for i in range(deg)]
        poly = [0]+rem
        for i, coeff in enumerate(rem):
            poly[i] -= root*coeff
        terms = sorted((abs(a)*root**i, i) for i, a in enumerate(poly))
        assert sum(a*root**i for i, a in enumerate(poly)) == 0
        assert 0 < terms[-2][0] <= terms[-1][0] <= deg*terms[-2][0]
        lo, hi = sorted([terms[-1][1], terms[-2][1]])
        quotient = Fraction(abs(poly[lo]), abs(poly[hi]))
        assert quotient/deg <= root**(hi-lo) <= deg*quotient
        checked += 1
    return checked


if __name__ == "__main__":
    print("多项式商的高度与倍增下界、整数商乘积表及其中倍增分离表",
          digits_and_heights(), *product_counts())
    print("非首一方程与重根的张量消元、根的两项比较", elimination(), root_and_width())
