"""手册第二问 1859 至 1863。实投影的变分、标架伸缩及精度分配。"""
from fractions import Fraction as F
from itertools import product
from sympy import Matrix, Rational as R, sqrt, eye, zeros, diag, expand, Poly
from sympy.abc import x, y, z


def moment(term):
    # 实单位球上逐个积分单项式，遇到奇次项直接为零。
    total = 0
    for powers, value in Poly(expand(term), x, y, z).terms():
        if any(t % 2 for t in powers):
            continue
        for j in powers:
            for r in range(1, j, 2):
                value *= r
        for r in range(3, sum(powers)+2, 2):
            value /= r
        total += value
    return total


def drift():
    mats = [diag(1, -1, 0)/sqrt(2), diag(1, 1, -2)/sqrt(6)]
    for i, j in ((0, 1), (0, 2), (1, 2)):
        mat = zeros(3)
        mat[i, j] = mat[j, i] = 1/sqrt(2)
        mats.append(mat)
    assert Matrix(5, 5, lambda i, j: (mats[i]*mats[j]).trace()) == eye(5)
    v = Matrix([x, y, z])
    X = v*v.T
    Z = X-eye(3)/3
    second = zeros(3)
    q = 0
    scale = R(3, 2)/sqrt(2)
    for A in mats:
        t = (X*A).trace()
        M = A*X+X*A-2*t*X
        assert (Z*t).applyfunc(moment) == A*R(2, 15)
        assert M.applyfunc(moment) == A*R(2, 5)
        H = -R(5, 2)*(Z*t*scale).applyfunc(moment)
        assert H == -A/(2*sqrt(2))
        u = (X*H).trace()
        w = (X*H*H).trace()
        first = H*X+X*H
        half_second = (H*H*X+X*H*H)/2+H*X*H-2*u*first+(4*u*u-2*w)*X
        second += half_second+(first-2*u*X)*t*scale
        q += w-u*u
    assert second.applyfunc(moment) == zeros(3)
    r = x*x+y*y+z*z
    assert expand(q-(5*r-2*r*r)/24) == 0
    assert q.subs({x: 1, y: 0, z: 0}) == R(1, 8)


def transport():
    # 在右奇异标架沿两种水平与竖直方向同时偏移，核对正交性和分量放大。
    for m, i, j, k in product((4, 11, 31), (-2, 1), (-1, 3), (-1, 0, 1)):
        for e in (1, 2, 3):
            r = R(1, m**(e+1))
            b = m**e
            A = diag(b, 1, 1/R(b))
            p = Matrix([k*r*r, i*r, 1])
            l = Matrix([1, j*r, -(k+i*j)*r*r])
            assert p.dot(l) == (A*p).dot(A.inv().T*l) == 0
            P = b*A*p
            Q = b*A.inv().T*l
            assert abs(P[1])+abs(Q[1]) <= R(5, m)
            assert abs(P[0])+abs(Q[2]) <= R(8, m*m)
    A = Matrix([[1, 0, 1], [1, 1, 0], [0, 0, 1]])
    B = Matrix([[1, 2, 0], [0, 1, 0], [0, 3, 1]])
    assert (A*B).inv().T == A.inv().T*B.inv().T
    assert (A*B).inv().T != B.inv().T*A.inv().T


def entropy():
    count = 0
    for triple in product(range(11), repeat=3):
        a = [F(t, 10) for t in triple]
        s = sum(a)
        if not s:
            continue
        alphas = [x/max(1, s) for x in a]
        assert all(x <= y for x, y in zip(alphas, a))
        full = sum(4*x for x in alphas)
        point = sum(3*x for x in alphas)
        line = sum(3*x for x in alphas)
        assert full == 4*min(1, s)
        assert full-point == full-line == min(1, s)
        assert full-sum(2*x for x in alphas) == 2*min(1, s)
        for eps in (F(1, 100), F(1, 20)):
            for x in alphas:
                for b in (0, x/2, x):
                    assert b-x-eps <= -eps
                    assert 2*b-2*x-2*eps <= -2*eps
        count += 1
    return count


if __name__ == "__main__":
    drift()
    transport()
    print("实球面矩、二阶平衡项、伸缩常数、逆转置次序与旗标方向误差均已核对。")
    print("非零三份精度分配的参数组数", entropy())
