"""五变量向量高斯的共同移后精度、两个合同变换及反序配对。"""
from fractions import Fraction as Q
from itertools import permutations
from math import prod
from random import Random
from matrix_contrasts_and_vector_gaussian_bound import (
    add, block, det, diag, eye, gram, inverse, mul, sandwich, scale, transpose
)


def verify_reduction(n, rng):
    """直接组装五块二次型，对比保留全部交叉项的消元公式。"""
    i = eye(n)
    zero = scale(0, i)

    def draw():
        w = [[Q(rng.randrange(-6, 7), 4) for _ in range(n)] for _ in range(n)]
        return add(i, gram(w))

    a, b = draw(), draw()
    g = [draw() for _ in range(3)]
    s = add(b, scale(3, i))

    def matrices(gs):
        h = [add(a, b)]+[add(x, i) for x in gs]
        u = [b, i, i, i]
        m = block(*[[(h[j] if j == k else zero) for k in range(4)]
                    + [scale(-1, u[j])] for j in range(4)], [scale(-1, v) for v in u]+[s])
        # 首槽等于另外三个槽之和。
        rows = [[i, i, i, zero]]+[
            [i if j == k else zero for k in range(4)] for j in range(4)]
        p = block(*rows)
        v = mul(m, p)
        m1 = mul(transpose(p), v)
        return det(m), det(m1)

    h = [inverse(add(x, i)) for x in g]
    r = scale(Q(1, 3), add(*h))
    y = add(inverse(r), scale(-1, i))
    m, m1 = matrices(g)
    m_new, m1_new = matrices([y]*3)
    div = prod(det(x) for x in h)
    assert m*div == m_new*det(r)**3
    assert m1*div == m1_new*det(r)**3
    assert det(add(i, scale(-1, r)))**3 >= prod(det(x) for x in g)*div

    c = scale(4, mul(b, inverse(s)))
    v = add(scale(3, inverse(a)), inverse(y), scale(4, inverse(c)))
    assert m_new == det(a)*det(b)*det(y)*det(add(i, y))**2*det(v)
    assert m1_new == det(s)*det(add(i, y))**2*det(add(scale(3, a), y, c))
    assert mul(c, s) == scale(4, b)
    return int(mul(a, b) != mul(b, a))


def verify_pairing(n, rng):
    """对所有置换求和式行列式的最小值，并与有理正交旋转比较。"""
    i = eye(n)
    v = [[Q(rng.randint(-4, 4) or 1)] for _ in range(n)]
    h = add(i, scale(-2/sum(row[0]**2 for row in v), gram(v)))
    assert gram(h) == i
    r = [Q(rng.randrange(1, 30), 10) for _ in range(n)]
    t = [Q(rng.randrange(1, 30), 10) for _ in range(n)]
    c = [Q(rng.randrange(1, 30), 10) for _ in range(n)]
    d = [(1+z)*(4+1/z) for z in r]

    def compare(x, y):
        best = prod(u+v for u, v in zip(sorted(x), sorted(y)))
        assert best == min(prod(u+v for u, v in zip(x, order)) for order in permutations(y))
        assert best <= det(add(diag(x), sandwich(h, diag(y))))

    compare(d, [9/z for z in t])
    compare([1/z for z in r], c)
    # 第一次改动保留谱，分子与分母只需核对两个对角合同。
    root = [Q(rng.randrange(1, 15), 7) for _ in range(n)]
    p = diag([z*z for z in root])
    b = mul(diag(root), sandwich(h, diag(t)))
    f = mul(b, diag(root))
    assert det(add(p, f)) == det(p)*prod(1+z for z in t)
    assert det(add(scale(9, inverse(f)), diag([z/u**2 for z, u in zip(d, root)]))) == (
        det(add(scale(9, sandwich(h, diag([1/z for z in t]))), diag(d)))/det(p))


if __name__ == "__main__":
    random = Random(1814)
    count = sum(verify_reduction(n, random) for n in range(1, 5) for _ in range(12))
    assert count >= 30
    print("共同移后精度的 48 组有理矩阵消元通过，其中负号槽的两块精度不交换者", count, "组。")
    for dim in range(1, 7):
        for _ in range(8):
            verify_pairing(dim, random)
    print("一至六维共 48 组反序配对、正交旋转及合同变换的精确核验通过。")
