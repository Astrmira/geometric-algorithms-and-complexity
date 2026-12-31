"""用有理运算核对投影读数、有限组梯度、外积和分组剥离。"""
from fractions import Fraction as Q
from itertools import combinations, product
from math import factorial
from random import Random


def dot(a, b):
    return sum(x*y for x, y in zip(a, b, strict=True))


def determinant(rows):
    if not rows:
        return Q(1)
    return sum((-1)**j * x * determinant([v[:j]+v[j+1:] for v in rows[1:]])
               for j, x in enumerate(rows[0]) if x)


def solve(g, b):
    den = determinant(g)
    assert den
    return [determinant([row[:j]+[v]+row[j+1:] for row, v in zip(g, b, strict=True)])/den
            for j in range(len(b))]


def projection():
    """用相距很小的两根及整数重根检验全导数和系数偏导的区别。"""
    checks = 0
    for shift in (0, Q(1, 10**15), Q(1, 10**60)):
        pts = [[3, 7, -4], [3+shift, 7+shift, -4],
               [0, -3, 1], [0, -3, 1], [5, -1, 2]]
        for u in ([1, 2, 4], [2, -5, 11], [4, 6, -3]):
            roots = [Q(dot(u, w)) for w in pts]
            for i, w in enumerate(pts):
                # 对固定 X 作一次参数微分，元组依次存常数项和各偏导。
                z = roots[i]
                coeffs = [[Q(1), Q(0), Q(0), Q(0)]]
                for x, v in zip(roots, pts, strict=True):
                    nxt = [[Q(0)]*4 for _ in range(len(coeffs)+1)]
                    for j, cf in enumerate(coeffs):
                        for k, a in enumerate(cf):
                            nxt[j+1][k] += a
                            nxt[j][k] += (z-x)*a
                            if k:
                                nxt[j][k] -= cf[0]*v[k-1]
                    coeffs = nxt
                bs = [p[0]*factorial(k) for k, p in enumerate(coeffs)]
                assert bs[0] == 0
                cut = Q(1, 10**10)
                l = next(k for k in range(1, len(bs)) if abs(bs[k]) >= cut**(len(bs)-k))
                assert abs(bs[l-1]) <= cut*abs(bs[l])
                for j in range(3):
                    a = coeffs[l-1][j+1]*factorial(l-1)
                    total = a + w[j]*bs[l]
                    assert w[j] + a/bs[l] == total/bs[l]
                    if bs[l-1] == 0:
                        assert total == 0
                layer = next(k for k in range(1, len(bs)) if bs[k])
                assert layer == roots.count(z)
                for j in range(3):
                    assert -coeffs[layer-1][j+1]*factorial(layer-1)/bs[layer] == w[j]
                checks += 1
    print("投影多项式的选阶及重根读数通过", checks, "组。")


def wedge(x, y):
    return [x[i]*y[j] - x[j]*y[i] for i, j in combinations(range(len(x)), 2)]


def gradients():
    rng = Random(2353)
    checked = 0
    for d in range(2, 5):
        for k in range(1, 9):
            scales = [Q(1, 2**k), 10**(5*k), 1, 3]
            rows = [[Q(i == j) for i in range(d)] for j in range(d)]
            rows += [[Q(rng.randint(-5, 5))*scales[j] for j in range(d)] for _ in range(4)]
            g = list(max(combinations(rows, d), key=lambda b: abs(determinant(b))))
            assert abs(determinant(g)) >= 1
            trans = [list(a) for a in zip(*g)]
            c = [Q(rng.randint(-5, 5), k+1) for _ in range(d)]
            v = solve(g, c)
            weights = [solve(trans, x) for x in rows]
            for x, a in zip(rows, weights, strict=True):
                assert all(abs(y) <= 1 for y in a)
                assert dot(x, v) == dot(a, c)
            for i, j in combinations(range(len(rows)), 2):
                coords = wedge(weights[i], weights[j])
                reference = [wedge(s, t) for s, t in combinations(g, 2)]
                assert [dot(coords, b) for b in zip(*reference)] == wedge(rows[i], rows[j])
                checked += 1
    print("最大子式基、方向提升和外积换基通过", checked, "组。")


def degree_peel():
    cases = 0
    for a, b in product((5, 8, 11), repeat=2):
        for period in (2, 3, 4, 5):
            edges = [(i, j, (i*i+2*j+i*j) % period) for i in range(a) for j in range(b)]
            x = set(range(a))
            y = set(range(b))
            while x or y:
                before = len(x)*b + len(y)*a
                left, right = set(), set()
                cost = 0
                for label in range(period):
                    f = {(i, j) for i, j, l in edges if l == label and i in x and j in y}
                    n = len(f)
                    while f:
                        g = {(i, j) for i, j in f
                             if sum(i == r for r, _ in f) >= 2
                             and sum(j == s for _, s in f) >= 2}
                        if g == f:
                            break
                        f = g
                    cost += n-len(f)
                    left.update(i for i, _ in f)
                    right.update(j for _, j in f)
                assert cost <= period*(len(x)+len(y))
                newx = x-left if 2*len(y) > b else set()
                newy = y-right if 2*len(x) > a else set()
                after = len(newx)*b+len(newy)*a
                assert after <= 4*cost
                if before == after:
                    break
                x, y = newx, newy
                cases += 1
    print("两侧度数分别计费的剥离不等式通过", cases, "次递减。")


if __name__ == "__main__":
    projection()
    gradients()
    degree_peel()
