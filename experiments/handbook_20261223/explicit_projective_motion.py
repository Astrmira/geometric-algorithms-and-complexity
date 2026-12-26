"""用精确分数核对 1679–1681 的数值余量及运动矩阵收缩，不以有限核验代替证明。"""

from fractions import Fraction as Q
from itertools import product
from random import Random


def power(k):
    return Q(2) ** k


def check_constants():
    eta = power(-300)
    kappa = power(-308)
    p = Q(3, 2) + eta
    d = p - 1
    theta = power(-11)
    rho = power(-40)
    assert 0 < kappa < (2*p/3-1)/80
    assert -4 + Q(2, 40) + kappa < -Q(394, 100)
    assert -Q(394, 100) + Q(104, 100) == -Q(290, 100)
    assert (Q(2, 3) - Q(1, 3)/d) < 4*eta
    assert 4*eta + 2*(Q(2, 3)*d*d-Q(1, 6)) < 8*eta
    assert 8*eta*100**2 < power(17)*eta
    assert 40*(2/p-1) > 11
    assert power(20)*eta < rho
    # 四阶余项。在小区间用四阶导数，其余逐项用四次幂控制。
    assert Q(3, 2) <= p <= Q(151, 100)
    assert p*d*(2-p)*(3-p)*8/24 < 128
    assert 9*4 + 16 + 2*8 + 4 + 2 < 128
    assert d*(2-p)/6 > Q(1, 32)
    assert 2*128 + 130**2 < power(16)
    assert 32*(power(8) + power(16-8)) <= power(15)
    threshold = Q(55, 100)
    assert (Q(48, 100)-threshold**2)/(1-threshold**2) > Q(1, 5)
    r = power(21)
    assert 4/r**2 <= rho
    fourth = 2*r**2/(1-160*theta)
    assert 0 < fourth < power(45)
    assert 8*fourth < power(50)
    assert 4*power(20)*fourth < power(70)
    # 这里用比正文收缩更松的四次矩上限。
    assert 27*(2 + 16*(power(45)+1) + 16) < power(56)
    assert 3*(1+2*power(37)) < power(41)
    assert 2*15 + 41 + 56 <= 2*64
    assert 27*power(65-75) < Q(1, 3)
    print("权重尾项、条件矩、顶点剥离、四阶余项与三次收缩余量通过。")


def dot(x, y):
    return sum(a*b for a, b in zip(x, y, strict=True))


def outer(x, y):
    return [[a*b for b in y] for a in x]


def apply_matrix(matrix, x):
    return tuple(dot(row, x) for row in matrix)


def tangent(u, a):
    return tuple(x-y*dot(u, a) for x, y in zip(a, u, strict=True))


def mixed(h, f):
    return sum(h[i][j]*f[i][k]*f[j][k] for i, j, k in product(range(3), repeat=3))


def random_unit(rng):
    a, b = (rng.randint(-9, 9) for _ in range(2))
    den = a*a+b*b+1
    return tuple(Q(x, den) for x in (2*a, 2*b, den-2))


def check_motion():
    rng = Random(1679)
    for _ in range(512):
        u, v = random_unit(rng), random_unit(rng)
        assert dot(u, u) == dot(v, v) == 1
        a, b = (tangent(w, [rng.randint(-20, 20) for _ in range(3)]) for w in (u, v))
        f = outer(a, u)
        g = outer(v, [-z for z in b])
        x, y = outer(u, u), outer(v, v)
        p = [[x[i][j]-Q(i == j, 3) for j in range(3)] for i in range(3)]
        q = [[Q(i == j, 3)-y[i][j] for j in range(3)] for i in range(3)]
        assert 3*(mixed(p, f)+mixed(q, g)) == -dot(a, a)-2*dot(b, b)
        assert sum(dot(z, w) for z, w in zip(f, g, strict=True)) == -dot(v, a)*dot(u, b)
        matrix = [[rng.randint(-8, 8) for _ in range(3)] for _ in range(3)]
        du = apply_matrix(matrix, u)
        dv = apply_matrix(list(zip(*matrix)), v)
        lhs = dot(v, tangent(u, du))-dot(u, tangent(v, dv))
        assert lhs == (dot(v, dv)-dot(u, du))*dot(v, u)
        h = [rng.randint(-23, 23) for _ in range(3)]
        num = sum(s*t*r*(s*h[0]+t*h[1]+r*h[2])**3
                  for s, t, r in product((-1, 1), repeat=3))
        assert num == 48*h[0]*h[1]*h[2]
    print("非零残差的射影运动、两个混合迹及八符号极化通过 512 组精确核验。")


def check_transfer():
    gamma, alpha, delta = (power(-k) for k in (314, 318, 319))
    assert 16*gamma == power(-308)/4
    assert 16*alpha == gamma and alpha/2 == delta
    assert gamma < Q(1, 400)
    assert Q(4, 1) + 3*alpha < Q(81, 20)
    assert 3*alpha+81*Q(11, 20) < 46
    assert Q(27, 10)*Q(4, 5) == Q(216, 100)
    known = Q(216, 100)
    for goal in (Q(2565, 1000), Q(27675, 10000)):
        assert known + Q(99, 100) > Q(301, 100)
        known = known/2 + Q(3, 2)*Q(99, 100)
        assert known == goal
    assert known > Q(27, 10)
    assert Q(27, 10) + 1 - 3 > Q(2, 1000)
    print("小表密度、两轮增长、历史行长及负对数指数 2^(-319) 的传递通过。")


if __name__ == "__main__":
    if not __debug__:
        raise RuntimeError("有限核验需要保留断言。")
    check_constants()
    check_motion()
    check_transfer()
