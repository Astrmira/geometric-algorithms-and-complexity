"""手册第二问 1849 至 1852。分组降秩、Hessian 结式与二元根的有限核验。"""
from math import comb
from sympy import Integer, Matrix, Poly, ZZ, expand, hessian, symbols
from sympy.matrices.normalforms import smith_normal_form


def valuation(n, p):
    n = abs(int(n))
    assert n != 0
    k = 0
    while n % p == 0:
        n //= p
        k += 1
    return k


def evaluation(points, degree):
    return Matrix([[x**i*y**j*z**(degree-i-j) for x, y, z in points]
                   for i in range(degree+1) for j in range(degree-i+1)])


def column_costs():
    # 两个分离球中的点，另取近平面的点，均使用整坐标。
    p, layer, degree = 3, 2, 5
    r = p**layer
    offsets = [(0, 0), (1, 0), (0, 1), (1, 1), (3, 2)]
    points = [(a*r, b*r, 1) for a, b in offsets]
    points += [(1+a*r, 1+b*r, 1) for a, b in offsets]
    mat = evaluation(points, degree)
    assert mat.rank() == len(points)
    diag = smith_normal_form(mat, domain=ZZ).diagonal()
    values = [valuation(a, p) for a in diag]
    for j in (1, 2):
        rank = comb(j+1, 2)
        assert sum(v >= layer*j for v in values) >= 2*(len(offsets)-rank)
    line_points = [(i, 1, r**2*(i**3+2)) for i in range(13)]
    mat = evaluation(line_points, degree)
    assert mat.rank() == len(line_points)
    diag = smith_normal_form(mat, domain=ZZ).diagonal()
    for j in (1, 2):
        rank = sum(degree+1-l for l in range(j))
        assert sum(valuation(v, p) >= 2*layer*j for v in diag) >= len(line_points)-rank
    # 分别给两个指定点构造消失式后，再乘一次式的线性无关含义。
    other = [(1, 1, 1), (3, -2, 1), (2, 1, 3), (9, 1, 1)]
    a, b = (2, 1, 4), (0, 1, -1)
    base_rank = evaluation(other, 2).rank()
    assert all(evaluation(other+[u], 2).rank() == base_rank+1 for u in (a, b))
    assert evaluation(other+[a, b], 3).rank() == evaluation(other, 3).rank()+2


x, y, z, t = symbols("x y z t")
xyz = (x, y, z)


def resultant(F, d, A, B):
    # 保留齐次次数，首项为零时也不能降低 Sylvester 矩阵的阶数。
    def coeffs(poly, n):
        form = Poly(expand(poly.subs({s: a*t+b for s, a, b in zip(xyz, A, B)})), t)
        return [form.nth(i) for i in range(n, -1, -1)]
    e = 3*d-6
    f = coeffs(F, d)
    g = coeffs(hessian(F, xyz).det(), e)
    sylvester = [[0]*i + f + [0]*(e-1-i) for i in range(e)]
    sylvester.extend([0]*i + g + [0]*(d-1-i) for i in range(d))
    return Matrix(sylvester).det()


def coefficient_changes():
    A, B = Matrix([1, 2, 3]), Matrix([4, 6, 1])
    count = 0
    for d in (2, 3, 4, 5):
        F = x**d + y**d + z**d
        r = 6*d-6
        e = 3*d-6
        assert r*d == 6*d+2*d*e
        value = resultant(F, d, A, B)
        assert value != 0
        assert resultant(2*F, d, A, B) == 2**r*value
        for U in (Matrix([[1, 1, 0], [0, 2, 1], [0, 0, -1]]),
                  Matrix([[0, 2, 0], [1, 0, 1], [1, 1, 2]])):
            G = F.xreplace(dict(zip(xyz, U*Matrix(xyz))))
            assert resultant(G, d, A, B) == U.det()**(2*d)*resultant(F, d, U*A, U*B)
            count += 1
        degenerate = (2*x-y+z)*(x**(d-1)+y**(d-1)+z**(d-1))
        assert resultant(degenerate, d, A, B) == 0
        for p in (2, 3, 7):
            n = p**4
            assert resultant(degenerate+n*F, d, A, B) % n == 0
            count += 1
    return count


def root_scales():
    p, count = 5, 0
    for d in range(1, 95):
        for t0 in (1, 2, 7, 43, 211, 1024):
            # 模拟总赋值至少为深度三分之一的前提，允许单根承担全部赋值。
            total = (t0+2)//3
            weights = [1+(i*i+5*d) % t0 for i in range(d)]
            norm = sum(weights)
            for v in ([total]+[0]*(d-1),
                      [(total+d-1)//d]*d,
                      [(total*w+norm-1)//norm for w in weights]):
                assert 3*sum(v) >= t0
                s = 2
                while s <= 24*d:
                    hits = sum(a*s >= 2*t0 for a in v)
                    if hits*24*(2*d).bit_length() >= s:
                        break
                    s *= 2
                assert s <= 24*d
                count += 1
        # 在一个已知根附近，二元乘积的赋值等于根距离的赋值之和。
        factors = [Integer(p)**(1+(i % 7))*(p*i+1) for i in range(d)]
        prod = Integer(1)
        for f in factors:
            prod *= f
        assert valuation(prod, p) == sum(valuation(f, p) for f in factors)
    return count


def main():
    column_costs()
    print("球与近线的逐层秩亏、独立列保留核验通过。")
    print("二至五次 Hessian 结式的换基、线分量与有限处扰动核验通过，样本数",
          coefficient_changes())
    print("二元因式的距离加和与二进深度选择核验通过，样本数", root_scales())


if __name__ == "__main__":
    main()
