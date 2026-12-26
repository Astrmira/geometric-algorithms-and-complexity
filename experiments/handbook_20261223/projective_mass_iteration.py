"""核对交替小球估计的指数、扇区、独立抽样及保序换图。"""

from fractions import Fraction as Q
from itertools import product
from math import cos, floor, pi, sin, sqrt
from random import Random


def exponent_checks():
    p, u, v = Q(333333, 500000), Q(5003, 10000), Q(7817, 10000)
    rho = (1 - p) / p
    beta = [1 + Q(i, 10000) for i in range(5)]
    gaps = [1 - 4*u**4 - 2*v**4, u - rho*beta[4],
            (2*v - rho**4)/3 - rho*beta[4], v - rho**4 - rho*beta[4]]
    for i in range(4):
        gaps.extend([(1-rho)*beta[i+1] - rho*beta[i],
                     3 - beta[i+1] - rho*beta[i], 3 - beta[i]])
    assert min(gaps) > 0
    print("有理指数严格余量", len(gaps), "项，最小值 %.10f" % float(min(gaps)))


def dot(a, b):
    return sum(x*y for x, y in zip(a, b))


def unit(a):
    d = sqrt(dot(a, a))
    return [x/d for x in a]


def cross(a, b):
    return [a[(i+1) % 3]*b[(i+2) % 3] - a[(i+2) % 3]*b[(i+1) % 3] for i in range(3)]


def sector_checks():
    count = max_bins = 0
    for D, ratio in product((.03, .14, .48), (.002, .005, .01)):
        t = D*ratio
        n = floor(pi/ratio)
        width = pi/n
        assert ratio <= width <= 2*ratio
        assert width+10*t < 100*ratio
        for j in range(41):
            angle = (j+.25)*pi/41
            for distance in (D*1.001, D*1.4, .93):
                z = sqrt(1-distance**2)
                occupied = set()
                for k in range(n):
                    for f, h in product((0, .5, .999), (-4*t, 0, 4*t)):
                        phi = (k+f)*width
                        inner = distance*sqrt(1-h*h)*cos(angle-phi)+z*h
                        if abs(inner) <= t:
                            occupied.add(k)
                assert len(occupied) <= 16
                max_bins = max(max_bins, len(occupied))
                count += 1
    print("球外方向", count, "组，单点接触扇区最多", max_bins, "个")


def thinning(weights, near, bound, active):
    # 穷举独立抽样后所有相互冲突的入选标号，同时删除冲突两端。
    choices = [Q(w, 2*bound) if i in active else Q(0) for i, w in enumerate(weights)]
    masses = [Q(0) for _ in weights]
    for i in active:
        assert sum(weights[j] for j in near[i] | {i}) <= bound
    total = Q(0)
    for bits in product((0, 1), repeat=len(weights)):
        mass = Q(1)
        for bit, prob in zip(bits, choices):
            mass *= prob if bit else 1-prob
        total += mass
        for i, bit in enumerate(bits):
            if bit and all(not bits[j] for j in near[i]):
                masses[i] += mass
    assert total == 1
    assert all(p/2 <= x <= p for p, x in zip(choices, masses))
    return masses


def sample_checks(rng):
    for _ in range(120):
        coords = [[rng.randrange(20) for _ in range(6)] for _ in range(2)]
        w = [[rng.randint(1, 16) for _ in range(6)] for _ in range(2)]
        w = [[Q(x, sum(row)) for x in row] for row in w]
        near = [[{j for j in range(6) if j != i and abs(row[i]-row[j]) <= 3}
                 for i in range(6)] for row in coords]
        bound = max(sum(w[k][j] for j in near[k][i] | {i})
                    for k, i in product(range(2), range(6)))
        active = set(rng.sample(range(6), rng.randint(1, 6)))
        left = thinning(w[0], near[0], bound, active)
        right = thinning(w[1], near[1], bound, set(range(6)))
        pairs = [(i, j) for i, j in product(active, range(6)) if rng.randrange(3)]
        actual = sum(left[i]*right[j] for i, j in pairs)
        full = sum(w[0][i]*w[1][j] for i, j in pairs)
        assert actual >= full / (16*bound**2)
    print("两侧独立删冲突与边数期望下界通过 120 组穷举")


def chart_checks(rng):
    # 用逆矩阵的三行直接算点，用逆转置关系读回线，另按仿射公式复算。
    count = 0
    while count < 600:
        xrow, yrow, den = [[rng.randint(-8, 8) for _ in range(3)] for _ in range(3)]
        if abs(dot(cross(xrow, yrow), den)) < 15:
            continue
        e3 = unit(den)
        e1 = unit([x-dot(xrow, e3)*z for x, z in zip(xrow, e3)])
        e2 = cross(e3, e1)
        if dot(yrow, e2) < 0:
            e2 = [-t for t in e2]
        v = .63
        a, b = dot(xrow, e1)/dot(den, e3)/v**2, dot(xrow, e3)/dot(den, e3)
        c, d, f = (dot(yrow, e2)/dot(den, e3)/v**4,
                   dot(yrow, e1)/dot(den, e3)/v**2, dot(yrow, e3)/dot(den, e3))
        assert a > 0 and c > 0
        P = unit([rng.uniform(-1, 1) for _ in range(3)])
        if abs(dot(P, e3)) < .1:
            continue
        X, Y = v**2*dot(P, e1)/dot(P, e3), v**4*dot(P, e2)/dot(P, e3)
        x, y = dot(xrow, P)/dot(den, P), dot(yrow, P)/dot(den, P)
        assert abs(x-a*X-b) < 1e-10 and abs(y-c*Y-d*X-f) < 1e-10
        s, q = rng.uniform(-4, 4), rng.uniform(-3, 3)
        L = [w-s*u-q*z for u, w, z in zip(xrow, yrow, den)]
        S, Q0 = -v**2*dot(L, e1)/dot(L, e2), -v**4*dot(L, e3)/dot(L, e2)
        assert abs(Y-S*X-Q0-(y-s*x-q)/c) < 1e-9
        count += 1
    print("正交基顺序、仿射正对角及残差缩放通过", count, "组")


if __name__ == "__main__":
    random = Random(17171718)
    exponent_checks()
    sector_checks()
    sample_checks(random)
    chart_checks(random)
