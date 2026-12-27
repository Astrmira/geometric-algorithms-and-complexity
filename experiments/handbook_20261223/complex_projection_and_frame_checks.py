"""手册第二问 1864 至 1867。分层投影、星上计数、复球矩和混合精度。"""
from fractions import Fraction as F
from itertools import product
from math import factorial
from sympy import Matrix, I, diag, eye, sqrt, zeros, Rational as R, Poly, expand
from sympy.abc import x, y, z, a, b, c


def scales():
    cases = 0
    for s in (F(1, 10), F(1, 4), F(1, 2), F(3, 4), F(39, 40)):
        eta = (min(2*s, 1)-s)/2
        for alpha, beta in ((F(3, 2), F(1, 3)), (F(2), F(1)), (F(1), F(4))):
            p = alpha/(alpha+beta)
            w = F(1)
            gaps = F(0)
            while w >= eta:
                layer = w/(alpha+beta)
                assert 0 < layer <= 1 and layer*alpha == w*p
                gaps += w*(1-p)
                w *= p
            assert gaps == 1-w
            for j in range(81):
                t = F(j, 80)
                collision = 2*s*t+1-t-w
                assert collision >= min(2*s, 1)-eta > s
                # 半径 r 的带与半径 r^t 的球相交，除以单球质量即为星上个数。
                assert s*(1+t)-2*s == -s+s*t
                d = 2*s
                assert d*t+(1-t)*d/2 == s+s*t
                assert d*(1+t)/2 == d*t/2+s
                cases += 1
    return cases


def star():
    # 以三个不同无穷远点和仿射网格核对线方程，左作用为一个复可逆矩阵。
    A = Matrix([[1, I, -1], [1+I, -1, I], [1, 2, 3-I]])
    B = A.inv().conjugate().T
    for u, v, w in product((1, -I, 2+I), (I, 2, 3-I), (-1, -2, I)):
        P = Matrix([v, w, 1])
        for normal, center in ((Matrix([1, 0, -v]), Matrix([0, 1, 0])),
                               (Matrix([0, 1, -w]), Matrix([1, 0, 0])),
                               (Matrix([u, 1, -w-u*v]), Matrix([1, -u, 0]))):
            L = B*normal.conjugate()
            for point in (P, center):
                assert expand((L.conjugate().T*A*point)[0]) == 0


def moment(entry):
    # 独立相位使不配对的幂为零，其余在二维单纯形上精确积分。
    total = 0
    for powers, coeff in Poly(expand(entry), x, y, z, a, b, c).terms():
        if powers[:3] != powers[3:]:
            continue
        u, v, w = powers[:3]
        total += coeff*R(2*factorial(u)*factorial(v)*factorial(w),
                         factorial(2+u+v+w))
    return total


def complex_drift():
    basis = [diag(1, -1, 0)/sqrt(2), diag(1, 1, -2)/sqrt(6)]
    for i, j in ((0, 1), (0, 2), (1, 2)):
        for q in (1, I):
            mat = zeros(3)
            mat[i, j] = q/sqrt(2)
            mat[j, i] = q.conjugate()/sqrt(2)
            basis.append(mat)
    assert Matrix(8, 8, lambda u, v: (basis[u]*basis[v]).trace()) == eye(8)
    X = Matrix([x, y, z])*Matrix([[a, b, c]])
    Z = X-eye(3)/3
    second, growth, scale = zeros(3), 0, R(3, 2)/sqrt(2)
    for E in basis:
        t = (X*E).trace()
        assert (Z*t).applyfunc(moment) == E/12
        assert (E*X+X*E-2*t*X).applyfunc(moment) == E/2
        H = -2*(Z*t*scale).applyfunc(moment)
        assert H == -E/(4*sqrt(2))
        u = (X*H).trace()
        w = (X*H*H).trace()
        growth += w-u*u
        first = H*X+X*H
        second += (H*H*X+X*H*H)/2+H*X*H-2*u*first+(4*u*u-2*w)*X
        second += (first-2*u*X)*scale*t
    assert second.applyfunc(moment) == zeros(3)
    r = a*x+b*y+c*z
    assert expand(growth-(4*r-r*r)/48) == 0
    assert growth.subs({x: 1, a: 1, y: 0, b: 0, c: 0, z: 0}) == R(1, 16)


def combined():
    count = 0
    for values in product(range(13), repeat=3):
        total = sum(e*q for e, q in zip((1, 2, 2), values))
        if not total:
            continue
        precision = [F(q, max(total, 12)) for q in values]
        weighted = sum(e*q for e, q in zip((1, 2, 2), precision))
        assert weighted == min(1, F(total, 12))
        for q, e in zip(precision, (1, 2, 2)):
            time = 4*e*q
            assert time/(4*e) == q
            assert 4*e*q-3*e*q == e*q
        count += 1
    return count


if __name__ == "__main__":
    print("核对分层伸缩、碰撞和星上个数的有理参数组数", scales())
    star()
    complex_drift()
    print("复对偶标架、相位与单纯形积分、二阶平衡项和复伸缩常数均已核对。")
    print("实复混合精度组数", combined())
