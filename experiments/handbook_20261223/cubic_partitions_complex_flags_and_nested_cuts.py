"""用精确整数与高斯整数检查三次矩、射影交比和跨层传播。"""

from fractions import Fraction as F
from itertools import product
from random import Random


def conj(z):
    return z[0], -z[1]


def times(u, v):
    return u[0]*v[0]-u[1]*v[1], u[0]*v[1]+u[1]*v[0]


def total(seq):
    a = b = 0
    for x, y in seq:
        a += x
        b += y
    return a, b


def sub(u, v):
    return u[0]-v[0], u[1]-v[1]


def det2(u, v):
    return sub(times(u[0], v[1]), times(u[1], v[0]))


def det3(u, v, w):
    return total(times(u[i], sub(times(v[(i+1)%3], w[(i+2)%3]),
                                   times(v[(i+2)%3], w[(i+1)%3]))) for i in range(3))


def squared(z):
    return z[0]**2+z[1]**2


def point(rng, q):
    while True:
        u = [(rng.randrange(-3, 4), rng.randrange(-3, 4)) for _ in range(q)]
        if any(z != (0, 0) for z in u):
            return u


def cross_ratio():
    """局部标架允许包含无穷点，交比等式用交叉相乘检查。"""
    rng = Random(1557)
    count = 0
    for _ in range(180):
        a, b = point(rng, 2), point(rng, 2)
        if det2(a, b) == (0, 0):
            continue
        data = [[(1, 0), (0, 0)]]+[point(rng, 2) for _ in range(3)]
        if any(det2(data[i], data[j]) == (0, 0) for i in range(4) for j in range(i)):
            continue
        images = []
        for z in data:
            w = [total(times(c, d) for c, d in zip(row, z)) for row in (a, b)]
            t = [conj(w[1]), sub((0, 0), conj(w[0]))]
            assert total(times(conj(c), d) for c, d in zip(t, w)) == (0, 0)
            images.append(t)

        def ratio(x, y, z, w):
            return times(det2(x, w), det2(y, z)), times(det2(x, z), det2(y, w))

        p, q = ratio(*data)
        r, s = ratio(*images)
        assert times(conj(p), s) == times(conj(q), r)
        count += 1
    return count


def projection():
    """先乘去所有分母，同时检查中心三次矩与独立三抽的行列式平方。"""
    rng = Random(1558)
    count = 0
    for k in range(1, 9):
        for _ in range(12):
            cols = [point(rng, 3) for _ in range(k)]
            weights = [rng.randint(1, 7) for _ in cols]
            norms = [sum(squared(c) for c in u) for u in cols]
            den = sum(w*n for w, n in zip(weights, norms))
            ids = range(3)
            mat = [[total(times((w, 0), times(v[i], conj(v[j]))) for v, w in zip(cols, weights))
                    for j in ids] for i in ids]
            ref = times((6, 0), det3(*mat))
            assert ref[0] >= 0 and ref[1] == 0
            by_triples = sum(weights[i]*weights[j]*weights[l]*squared(det3(cols[i], cols[j], cols[l]))
                             for i, j, l in product(range(k), repeat=3))
            assert by_triples == ref[0]
            acc = (0, 0)
            factor = 1
            for u, n, w in zip(cols, norms, weights):
                delta = [[sub(times((den, 0), times(u[i], conj(u[j]))), times((n, 0), mat[i][j]))
                          for j in ids] for i in ids]
                cube = total(times(times(delta[i][j], delta[j][l]), delta[l][i])
                             for i, j, l in product(ids, repeat=3))
                acc = total([times((n*n, 0), acc), times((factor*w, 0), cube)])
                factor *= n*n
            assert acc == times((den*factor, 0), ref)
            count += 1
    return count


def tensor():
    """用不同维数的三个输入，分别从核和系数表复算同一平方和。"""
    rng = Random(1556)
    count = 0
    for u, v, w in product(range(1, 6), repeat=3):
        a, b, c = [[[rng.randrange(-4, 5) for _ in range(dim)]
                    for _ in range(7)] for dim in (u, v, w)]
        weight = [rng.randrange(1, 5) for _ in a]
        coeff = sum(sum(weight[l]*a[l][i]*b[l][j]*c[l][k] for l in range(7))**2
                    for i, j, k in product(range(u), range(v), range(w)))
        kernel = 0
        for i, j in product(range(7), repeat=2):
            term = weight[i]*weight[j]
            for mat in (a, b, c):
                term *= sum(x*y for x, y in zip(mat[i], mat[j]))
            kernel += term
        assert coeff == kernel
        count += 1
    return count


def cuts():
    """核对尺度递减、传播和两种密度的指数余量。"""
    p = F(11, 20)
    assert 1/p-1 == F(9, 11) and 1/(1/p-1) > 1
    assert F(3, 5)-F(2, 3) == -F(1, 15)
    assert F(27, 10)*F(4, 5) == F(54, 25)
    loss = F(86, 100)
    assert 3-F(54, 25) < loss < 1
    steps = 0
    while loss >= F(29, 100):
        loss *= 1/p-1
        steps += 1
    assert steps == 6 and 3-loss > F(27, 10)
    return steps


if __name__ == "__main__":
    print("三阶系数表、复交比、中心三次矩与三抽、跨层轮数",
          tensor(), cross_ratio(), projection(), cuts())
