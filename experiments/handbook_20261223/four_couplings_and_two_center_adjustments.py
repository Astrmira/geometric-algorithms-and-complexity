"""核验四种配对的边缘、共用距离档的调整和射影维数的有理系数。"""

from collections import Counter
from fractions import Fraction as Q
from itertools import permutations, product

from mixed_displacement_endpoints import TOL, endpoints, extend, parameters, terminal
from two_strip_displacement_smoothing import condition, entropy


def project(law, key):
    """按键求有理数边缘。"""
    result = Counter()
    for item, mass in law.items():
        result[key(item)] += mass
    return result


def verify(laws):
    """四条边依次为原配对、只调第一端、只调第二端、两端都调。"""
    orig, left, right, both = laws
    for side, x, y in [(0, orig, right), (0, left, both), (1, orig, left), (1, right, both)]:
        assert project(x, lambda t: t[side]) == project(y, lambda t: t[side])
    a, u, v, al, be = parameters(orig)
    _, u1, _, al1, be1 = parameters(left)
    ar, _, _, _, ber = parameters(right)
    ab, _, _, alb, _ = parameters(both)
    pair = extend(left, orig, 1)
    _, h, e0 = endpoints(pair)
    assert e0 <= be1 + al + TOL
    step = extend(pair, orig, 0)
    switch = {(c, b): w for (b, c), w in step.items()}
    e1 = endpoints(switch)[2]
    assert e1 <= al1 + al + be + TOL
    assert abs(e1 - endpoints(step)[2] - u1 + v) < TOL
    last = extend(switch, both, 0)
    terminal(last, right)
    lhs = 2 * (a + ab + ar + h) + 24 * (u - al) + 7 * (u1 - alb)
    assert lhs <= 20 * u + 19 * v + 13 * al1 + 6 * ber + TOL
    return u1 - alb


def cycles():
    """每条边单独取一个置换，包含无法同时实现为四元组的一组边缘律。"""
    codes = ((-4, 0, 5), (-1, 3, 5), (-2, 1, 7), (-3, 2, 8))
    n = fails = 0
    for maps in product(permutations(range(3)), repeat=4):
        laws = []
        for i, perm in enumerate(maps):
            laws.append({(codes[i % 2][k], codes[2 + i // 2][perm[k]]): Q(1, 3)
                         for k in range(3)})
        verify(laws)
        n += 1
        if any(maps[3][maps[1].index(maps[0][k])] != maps[2][k] for k in range(3)):
            fails += 1
    assert (n, fails) == (1296, 1080)
    print("四种配对的置换组合", n, "其中无法共同实现的组合", fails)


def move(offset, size):
    """先给定中心抽档，再在同一档内独立取两次。"""
    weights = {(a, y): 1 + (a * y + offset * (y + 2)) % 5
               for a in range(-2, 2) for y in range(-size, size + 1)
               if (a + y + offset) % 4}
    law = {e: Q(v, sum(weights.values())) for e, v in weights.items()}
    # 用非均匀的条件分布测试，允许多个移位具有相同的距离档。
    def kernel(y):
        keys = [(b, t) for t in range(-3, 4) for b in [int(abs(t) >= 2)] if (t + y) % 5]
        mass = {(b, t): 1 + (y * t + offset) % 3 for b, t in keys}
        return {e: Q(v, sum(mass.values())) for e, v in mass.items()}

    full, single = Counter(), Counter()
    for (a, y), p in law.items():
        k = kernel(y)
        by_bin = condition(k, lambda e: e[0])
        for (b, t), q in k.items():
            single[a, y, b, t] += p * q
            for (b2, r), w in by_bin[b].items():
                assert b == b2
                full[a, y, b, t, r] += p * q * w
    assert project(full, lambda e: e[:4]) == single
    assert project(full, lambda e: (*e[:3], e[4])) == single

    def cell(e):
        return e[2], e[1] // (2 + e[2])

    def h(fn):
        return entropy(full, lambda e: (cell(e), fn(e))) - entropy(full, cell)

    vals = [lambda e: e[0] + e[1], lambda e: e[0] + e[1] - e[3],
            lambda e: e[0] + 2 * e[1], lambda e: e[0] + 2 * e[1] + e[4]]
    laws = [project(full, lambda e: (vals[i](e), vals[j](e)))
            for j in (2, 3) for i in (0, 1)]
    g11 = verify(laws)
    # 有限样本保留给定距离档的真实熵，避免省略非渐近误差。
    p0 = h(lambda e: (e[0], e[1], e[3])) - h(lambda e: e[:2])
    assert abs(h(lambda e: (e[0], e[1], e[3], e[4])) - h(lambda e: e[:2]) - 2 * p0) < TOL
    chi = entropy(full, lambda e: e[3]) - p0
    kappa = max(h(lambda e: e[1]), h(lambda e: e[1] + e[3]))
    eta = kappa - h(lambda e: e[1])
    d = lambda e: e[1] + e[3] + e[4]
    s = lambda e: 2 * e[1] + e[4]
    assert h(s) <= p0 + 4 * (kappa - p0) + eta + 3 * chi + TOL
    assert h(d) <= kappa + eta + 2 * chi + TOL
    joint = h(lambda e: (s(e), d(e)))
    assert joint <= 2 * p0 + 5 * (kappa - p0) + 2 * eta + 5 * chi + TOL
    assert g11 >= h(lambda e: e[0]) + 2 * p0 - joint - TOL
    return len(full)


def eliminate():
    """逐个形式变量比较系数。"""
    for k in range(8):
        u, v, u1, v1, g, gl, gr, gb = (Q(k == i) for i in range(8))
        al, be = u - g, v - g
        e0 = v - gl + al
        e1 = e0 + be + u1 - v
        e2 = e1 + v1 - gb
        bound = 2 * (u1 + al + 2 * e0 + v + u1 - gb + 2 * e1)
        bound += 4 * v + 5 * (u - gr) + v1 - gr + 5 * e2
        assert bound == 20 * u + 19 * v + 13 * (u1 - gl) + 6 * (v1 - gr) - 24 * g - 7 * gb
    for k in range(12):
        a, u, v, j, d, l, s, h, short, gap, chi, eta = (Q(k == i) for i in range(12))
        gb = a - s + short - 5 * gap - 2 * eta - 5 * chi
        lhs = 2 * (a + a - 2 * chi + a - chi + h - chi) + 24 * (j - d) + 7 * gb
        rhs = 20 * u + 19 * v + 13 * (u + l - j + chi) + 6 * (v + l - j + chi)
        expanded = 13 * a + 2 * h + 7 * (short - s) + 43 * j
        expanded -= 33 * u + 25 * v + 24 * d + 19 * l + 62 * chi + 35 * gap + 14 * eta
        assert lhs - rhs == expanded
    for k in range(6):
        m, s, l, w, d, r = (Q(k == i) for i in range(6))
        a = m + w
        j = a + s
        low = 2 * l - m + 3 * w - 29 * (l - w - s) + 4 * (l - d)
        h = 4 * j - 4 * m - 2 * d - low
        eps = m + 22 * l - 17 * s - 32 * w - 2 * r
        lhs = 13 * a + 2 * h + 7 * (low - s) + 43 * j
        rhs = 58 * m + 24 * d + 19 * l + 35 * (2 * s - l) + 14 * (2 * s - d)
        assert lhs - rhs == 224 * w + 91 * s - 133 * l - 7 * m + 34 * (l - d)
        assert lhs - rhs - 62 * eps == 2208 * w + 124 * r + 1145 * s - 1497 * l - 69 * m + 34 * (l - d)
    assert (2 * (2208 + 124), 248, 2 * (1497 + 138) - 1145) == (4664, 248, 2125)
    x = Q(1, 2) / (2 + Q(2125, 4664))
    assert x == Q(2332, 11453)
    assert x - Q(2473, 12146) == Q(1203, 139108138)
    v = Q(3, 64)
    assert (2125 - 248 * v) / 4664 == (31 - 4 * v) / 68 == (24 - 19 * v) / 51
    print("四种配对、两次调整和维数消元逐列核对通过，维数指数", x)


def main():
    eliminate()
    cycles()
    total = sum(move(i, n) for i, n in product(range(5), range(2, 5)))
    print("共用距离档的非均匀抽取分支", total)


if __name__ == "__main__":
    main()
