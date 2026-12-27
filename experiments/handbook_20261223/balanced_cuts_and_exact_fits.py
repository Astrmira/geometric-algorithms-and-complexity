"""手册第二问 1851 至 1854。幂次比较、标架归一与弓高误差的有限核验。"""
from fractions import Fraction as F
from itertools import product, combinations
from sympy import Matrix, Rational


def exponents():
    # 每行是对数幂的不等式，次序为常数、点组数、线重数、线球数。
    K_cap = (1, -1, 0, 0)
    r_cap = (F(1, 2), 0, -1, 0)
    mass = (F(1, 2), -1, 1, 0)
    pairs = (0, 2, -2, -1)
    balls = (-1, -1, 2, 1)
    add = lambda *rows: tuple(map(sum, zip(*rows)))
    # 所有左边非负，所列恒等组合迫使每个余量都为零。
    assert add(K_cap, pairs, balls) == (0, 0, 0, 0)
    assert add(pairs, balls, mass, r_cap) == (0, 0, 0, 0)
    assert Matrix((K_cap, r_cap, pairs))[:, 1:].det() != 0
    for row in (K_cap, r_cap, mass, pairs, balls):
        assert sum(a*b for a, b in zip(row, (1, 1, F(1, 2), 1))) == 0
    # 线标号合并的代价由两边较大的重数给出。
    for a, b in product(range(100), repeat=2):
        assert 3*min(a, b)-2*(a+b) <= -max(a, b)
    p, T = F(11, 20), F(9, 10)
    assert 0 < 1/p-1 < 1 < p/(1-p)
    assert 3*T > F(5, 2)
    assert 1+T < 3*T and 1+T*T < 3*T*T and T+T*T < 3*T*T


def column(P):
    return Matrix((P[0], P[1], 1))


def det(P, Q, R):
    return Matrix.hstack(column(P), column(Q), column(R)).det()


def frame():
    count = 0
    for m in (7, 15, 32, 100):
        unit = Rational(1, m)
        tau = unit**12
        points = [(a*unit, b*a*unit**2) for b in (1, 3) for a in (2, 5)]
        for signs in product((-1, 1), repeat=4):
            moved = [(x+sign*tau, y-sign*tau)
                     for (x, y), sign in zip(points, signs)]
            assert all(abs(det(*triple)) > unit**3/3
                       for triple in combinations(moved, 3))
            A = Matrix.hstack(*(column(w) for w in moved[:3]))
            B = A*Matrix.diag(*(A.inv()*column(moved[-1])))
            assert B*Matrix([1, 1, 1]) == column(moved[-1])
            assert B.det() != 0
            D = B.inv()
            for i in range(3):
                q = D*column(moved[i])
                assert q[i] and all(q[j] == 0 for j in range(3) if i != j)
            count += 1
    return count


def perturbed_triples():
    count = 0
    for m in (30, 63, 257):
        u = Rational(1, m)
        h = u**7
        P = (0, 0)
        Q = (2*u, u+h/15)
        R = (4*u, 2*u)
        assert abs(det(P, Q, R)) == h*4*u/15
        for e in product((-1, 1), repeat=6):
            new = [(a+e[2*i]*h*u**3, b+e[2*i+1]*h*u**3)
                   for i, (a, b) in enumerate((P, Q, R))]
            assert abs(det(*new)) >= h*u/16
            count += 1
    return count


def main():
    exponents()
    print("线球数量的线性恒等式、标号合并与两次切分的幂次核验通过。")
    print("共点两行的四点标架核验通过，样本数", frame())
    print("后段弓高在双坐标扰动下保持非零，样本数", perturbed_triples())


if __name__ == "__main__":
    main()
