"""对笔记 2096 做有理数矩阵核验，不用数值特征值。"""
from itertools import combinations
from math import prod
from sympy import Matrix, Rational as rat, diag, eye, zeros


def mean(ms):
    return sum(ms, zeros(*ms[0].shape)) / len(ms)


def nonnegative(m, strict=False):
    assert m == m.T
    for size in range(1, m.rows + 1):
        for j in combinations(range(m.rows), size):
            det = m.extract(j, j).det()
            assert det > 0 if strict else det >= 0


def parameters(c, v):
    unit = eye(c.rows)
    nonnegative(c, True)
    nonnegative(v, True)
    nonnegative(v.inv() - c, True)
    a, b = (v.inv() - c).inv(), c.inv()
    r, p = c - c * v * c, unit - c * v
    assert r == (a + b).inv() and p == r * b
    assert (unit - p).inv() == unit + a.inv() * b
    return a, b, r, p


def verify(cs, vs, c, mode):
    m, u = c.rows, eye(c.rows)
    v = mean(vs)
    a, b, r, p = parameters(c, v)
    aa, bb, rr, pp = tuple(map(list, zip(*(parameters(*pair) for pair in zip(cs, vs)))))
    nonnegative(mean(bb) - b)
    jb = mean(bb).det() ** 3 / prod(z.det() for z in bb)
    jv = v.det() ** 3 / prod(z.det() for z in vs)
    delta = mean(pp) - p
    assert jb >= 1 and jv >= 1
    if mode == "加权和":
        assert delta.is_zero_matrix
        nonnegative(r - mean(rr))
    if mode == "比值":
        assert delta.is_zero_matrix and jb == jv
        nonnegative(mean(rr) - r)
        assert mean(rr).det() / r.det() < jb
    if mode == "扰动":
        assert not delta.is_zero_matrix
        assert not (pp[0] - pp[1]).is_zero_matrix
        # 两个矩阵差线性无关，排除原位和移后协方差的公共线性组合。
        cols = [(ms[0] - ms[1]).reshape(m*m, 1)
                for ms in [[m0.inv() for m0 in aa], cs]]
        assert Matrix.hstack(*cols).rank() == 2
        eps = rat(1, 1000)
        nonnegative((1 + eps) * r - mean(rr) - (1 + 1 / eps) * delta * v.inv() * delta.T, True)
        assert (1 + eps) ** (2 * m) < min(jb, jv)
    # 从完整五槽精度逆直接复核压缩算式与行列式恒等式。
    c0 = Matrix(m, m, lambda i, j: rat(int(i == j) + 1, 2*m+1))
    v0 = diag(*[rat(i + 1, m + 1) for i in range(m)])
    a0, b0, r0, p0 = parameters(c0, v0)
    op = zeros(5*m)
    for i, (ai, bi) in enumerate(zip([a0]+aa, [b0]+bb)):
        h, k = slice(i*m, (i+1)*m), slice(4*m, 5*m)
        op[h, h] += ai + bi
        op[h, k] -= bi
        op[k, h] -= bi
        op[k, k] += bi
    f = Matrix.hstack(-u, u, u, u, zeros(m))
    d = 3 * mean(pp) - p0
    comp = r0 + 3 * mean(rr) + d * (v0 + 3 * v).inv() * d.T
    assert comp == f * op.inv() * f.T
    assert op.det() * r0.det() * prod(z.det() for z in rr) == (v0 + 3 * v).det()


def change(cs, vs, c, t):
    s = t.inv()
    return [s.T * x * s for x in cs], [t * x * t.T for x in vs], s.T * c * s


def main():
    cs = [Matrix([[4, 1], [1, 3]])/20, Matrix([[3, -1], [-1, 5]])/20,
          Matrix([[5, 0], [0, 2]])/20]
    assert cs[0] * cs[1] != cs[1] * cs[0]
    t = Matrix([[1, 2], [0, 1]])
    for theta in [-1, -rat(1, 2), 0, 1, 2]:
        vs = [(eye(2)-theta*x).inv() for x in cs]
        c = (eye(2)-mean(vs).inv()) / theta if theta else mean(cs)
        verify(*change(cs, vs, c, t), "加权和")
        if theta == 1:
            vs[0] += Matrix([[1, 1], [1, 0]])/10000
            verify(*change(cs, vs, c, t), "扰动")
    b1 = diag(eye(2) + Matrix([[1, 1], [1, 0]])/5, rat(3, 4))
    b2 = diag(1, rat(5, 4), rat(6, 5))
    assert b1 * b2 != b2 * b1
    bs = [b1, b2, 3*eye(3)-b1-b2]
    d = diag(rat(1, 2), rat(1, 2), rat(2, 3))
    cs, vs = [b.inv() for b in bs], [b*d for b in bs]
    t = Matrix([[1, 2, 1], [0, 1, 1], [0, 0, 1]])
    a, b, c = change(cs, vs, eye(3), t)
    assert a[0]*b[0] == a[1]*b[1] and a[0]*b[0] != b[0]*a[0]
    verify(a, b, c, "比值")
    print("通过五组共同加权和、一组非标量比值、一组严格扰动。七次五槽压缩及精度行列式均精确相等。")


if __name__ == "__main__":
    main()
