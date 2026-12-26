"""核验两端延长的熵界、换向的互信息差和射影维数消元。"""

from collections import Counter
from fractions import Fraction as Q
from itertools import combinations, product

from two_strip_displacement_smoothing import condition, entropy


TOL = 2e-10


def parameters(law):
    u = entropy(law, lambda x: x[0])
    v = entropy(law, lambda x: x[1])
    d = entropy(law, lambda x: x[1] - x[0])
    a = entropy(law, lambda x: 2 * x[0] - x[1])
    j = entropy(law)
    return a, u, v, u + d - j, v + d - j


def endpoints(law):
    w = entropy(law, lambda x: x[0])
    h = entropy(law, lambda x: x[0] - x[1])
    e = h + entropy(law, lambda x: x[1]) - entropy(law)
    return w, h, e


def extend(pair, edge, side):
    """按给定侧的条件分布延长第二个端点。"""
    kernel = condition(edge, lambda x: x[side])
    result = Counter()
    for (r, x), p in pair.items():
        for item, q in kernel[x].items():
            result[r, item[1 - side]] += p * q
    w, h, e = endpoints(pair)
    _, h1, e1 = endpoints(result)
    a, _, _, alpha, beta = parameters(edge)
    assert a + h <= h1 + w + alpha + 2 * e + TOL
    assert e1 <= e + (alpha if side else beta) + TOL
    return result


def terminal(pair, edge):
    w, h, e = endpoints(pair)
    a, _, _, alpha, beta = parameters(edge)
    assert 2 * (a + h) <= 4 * w + 5 * alpha + beta + 5 * e + TOL


def check(first, second):
    a, u, v, alpha, beta = parameters(first)
    a1, _, v1, alpha1, beta1 = parameters(second)
    assert abs(v - v1) < TOL
    pair = extend(first, second, 1)
    _, h, e = endpoints(pair)
    assert e <= beta + alpha1 + TOL
    step = extend(pair, second, 0)
    reverse = {(c, b): p for (b, c), p in step.items()}
    e1 = endpoints(reverse)[2]
    assert abs(e1 - endpoints(step)[2] - u + v) < TOL
    assert e1 <= alpha + alpha1 + beta1 + TOL
    last = extend(reverse, first, 0)
    terminal(last, first)
    rhs = 2 * u + 6 * v + 16 * alpha + 10 * beta + 15 * alpha1 + 9 * beta1
    assert 4 * a + 2 * a1 + 2 * h <= rhs + TOL
    return abs(u - v) > TOL


def samples(values):
    choices = list(product(combinations(values, 2), (Q(1, 2), Q(1, 3))))
    for rows in product(choices, repeat=2):
        law = {}
        for c, ((y, z), p) in enumerate(rows):
            law[c - y, c] = Q(c + 1, 3) * p
            law[c - z, c] = Q(c + 1, 3) * (1 - p)
        yield law


def eliminate():
    """对各形式变量的基向量逐一比较系数，不假设各变量处于等号情形。"""
    for i in range(9):
        u, v, d, l, j, chi, a, h, us = (Q(i == j0) for j0 in range(9))
        alpha, beta = u + d - j, v + d - j
        ast = u + l - j + chi
        bst = ast + v - us
        e0 = beta + ast
        e1 = e0 + bst + u - v
        e2 = e1 + beta
        direct = 2 * (u + ast + 2 * e0 + v + alpha + 2 * e1)
        direct += 4 * v + 5 * alpha + beta + 5 * e2
        assert direct == 2 * u + 6 * v + 16 * alpha + 10 * beta + 15 * ast + 9 * bst
        direct -= 4 * a + 2 * (a - chi) + 2 * (h - chi)
        assert direct == 42 * u + 25 * v + 26 * d + 24 * l - 50 * j + 28 * chi - 6 * a - 2 * h - 9 * us
    for i in range(8):
        m, w, s, d, l, r, chi, delta = (Q(i == j0) for j0 in range(8))
        a = m + w
        j = a + s
        loss = 2 * s - d + 2 * (2 * s - l) + 4 * chi + 2 * delta
        residual = 2 * l - m + 3 * w - 29 * (l - w - s) + 4 * (l - d)
        h = 4 * j - 4 * m - 2 * d - residual
        us = a - s + residual - loss
        gap = 6 * a + 2 * h + 9 * us - 67 * m - 26 * d - 24 * l + 50 * j - 28 * chi
        gap += 64 * chi + 18 * delta
        assert gap == 297 * w + 198 * s - 216 * l - 9 * m + 49 * (l - d)
        gap -= 49 * (l - d) + 64 * (m + 22 * l - 17 * s - 32 * w - 2 * r)
        assert gap == 2345 * w + 128 * r + 1286 * s - 1624 * l - 73 * m
    a = 2345 + 128
    b = 1624 + 2 * 73 - 1286 // 2
    exponent = Q(a, 2 * (2 * a + b))
    assert exponent == Q(2473, 12146)
    assert exponent - Q(1594, 7829) == Q(393, 95091034)
    assert (Q(31, 68) - Q(b, a)) / (Q(1, 17) - Q(128, a)) == Q(1, 44)
    assert (Q(1453, 3188) - Q(b, a)) / (Q(170, 3188) - Q(128, a)) > Q(1, 44)
    print("维数门槛与前一版增量", exponent, exponent - Q(1594, 7829))


def main():
    laws = list(samples((-1, 0, 2)))
    asymmetric = sum(check(x, y) for x, y in product(laws, repeat=2))
    tests = 0
    for edge, pair in product(laws, samples((-5, 1, 7))):
        terminal(pair, edge)
        extend(pair, edge, 1)
        tests += 1
    assert asymmetric > 0
    print("两律有序配对数、发生非零换向修正的配对数、另选首端的终止式核验数",
          len(laws) ** 2, asymmetric, tests)
    eliminate()


if __name__ == "__main__":
    main()
