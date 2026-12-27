"""核验原位精度相等时的平均、负号精度收缩及行列式抵消。"""
from fractions import Fraction as Q
from math import prod
from random import Random

from matrix_contrasts_and_vector_gaussian_bound import (
    add, det, diag, eye, gram, inverse, mul, sandwich, scale
)


def difference(x, y):
    return add(x, scale(-1, y))


def draw(n, rng):
    return add(eye(n), gram([[Q(rng.randint(-4, 4), 3) for _ in range(n)]
                             for _ in range(n)]))


def residuals(n, b, groups):
    i = eye(n)
    h0 = add(i, b)
    h = [add(i, q) for q in groups]
    r = [inverse(q) for q in h]
    t = add(mul(b, inverse(h0)), *[mul(x, y) for x, y in zip(r, groups)])
    d = add(*[mul(x, y) for x, y in zip(r, groups)], scale(-1, mul(inverse(h0), b)))
    w = add(inverse(h0), *r, sandwich(d, inverse(t)))
    return t, w


def means(n, rng):
    i = eye(n)
    b = draw(n, rng)
    groups = [draw(n, rng) for _ in range(3)]
    r = [inverse(add(i, v)) for v in groups]
    mean = scale(Q(1, 3), add(*r))
    avg = difference(inverse(mean), i)
    assert residuals(n, b, groups) == residuals(n, b, [avg]*3)
    upper, lower = add(*groups), scale(3, avg)
    assert det(upper)*det(inverse(mean)) >= det(lower)*det(scale(Q(1, 3), add(*(inverse(v) for v in r))))
    assert det(upper)**3*prod(det(v) for v in r) >= det(lower)**3*det(mean)**3
    assert det(difference(i, mean))**3 >= prod(det(difference(i, v)) for v in r)
    return int(mul(groups[0], groups[1]) != mul(groups[1], groups[0]))


def paired(n, rng):
    """用不同方向的谱构造先后两个平移总精度，逐式核对缩放比例。"""
    i = eye(n)
    root = draw(n, rng)
    v = [[Q(rng.randint(1, 6))] for _ in range(n)]
    h = difference(i, scale(2/sum(k[0]**2 for k in v), gram(v)))
    assert gram(h) == i
    x = sorted(Q(rng.randint(1, 19), 4) for _ in range(n))
    y = sorted(Q(rng.randint(24, 45), 4) for _ in range(n))
    b = gram(root)
    old = sandwich(root, diag(y))
    new = sandwich(mul(root, h), diag(x))
    small = sandwich(mul(root, h), diag([u/w for u, w in zip(x, y)]))
    ratio = det(new)/det(old)
    assert det(small)/det(b) == det(add(new, small))/det(add(old, b)) == ratio
    assert 0 < ratio < 1
    for k in range(1, n+1):
        for d in (difference(b, small), difference(old, new)):
            assert det([row[:k] for row in d[:k]]) > 0
    a = draw(n, rng)
    g = [draw(n, rng) for _ in range(3)]
    t, w = residuals(n, b, g)
    u, z = residuals(n, small, g)
    assert det(w) <= det(z) and det(add(a, small)) <= det(add(a, b))
    assert det(u) <= det(t)


if __name__ == "__main__":
    random = Random(1815)
    total = sum(means(n, random) for n in range(1, 6) for _ in range(10))
    assert total >= 38
    print("50 组原位相等时的逆矩阵平均通过，其中前两块移后精度不交换者", total, "组。")
    for dim in range(1, 6):
        for _ in range(10):
            paired(dim, random)
    print("50 组负号精度收缩、双重行列式比值和单调性通过精确核验。")
