"""Exact arithmetic regressions for cubic-moments.md. Requires SymPy."""
from fractions import Fraction as F
from itertools import product
import sympy as S


def costs():
    # Compute in q=2^(-a) with rational q in (0,1). Then
    # 2^(-3p) = q^2/2. Compare the exact finite layer upper sum
    # to the infinite one after normalizing by R*rho0/gamma.
    cases = 0
    for q in (F(1,2), F(1,4), F(3,4), F(999,1000)):
        k, c = F(), F()
        limit = (1 + 2/q/(1-q))/(1-q)
        for j in range(64):
            share = (1-q)*q**j
            mass = (q*q/2)**(j-1) if j else F(1)
            c += 2**j * mass / share
            k += share
            assert k == 1-q**(j+1)
            assert limit-c == 2*q**j/q/(1-q)**2 > 0
            cases += 1
    # At 3p=1, the formal layer payment before threshold
    # splitting does not even decay. This is NOT a lower bound.
    assert [2**j * F(1,2)**j for j in range(64)] == [1]*64
    print(f"geometric threshold and payment checks: {cases}; endpoint not summed")


def offsets():
    count = 0
    for n in range(1,33):  # rho/gamma=n, gamma=1
        rows = [F(i,7) for i in range(-7*n,7*n+1)]
        bins = {}
        for y in rows:
            bins.setdefault(int((y+n)*3), []).append(y)
        assert len(bins) <= 6*n+1
        for ys in bins.values():
            rep = ys[0]
            for y, a, score in product(ys, (-1,F(-2,3),0,F(2,3),1), (-2,-1,1,3)):
                assert abs(y-rep)<F(1,2)
                assert score*(score+(rep-y)*a)>0
                count += 1
    print("normal-offset decisions:", count)


def rank():
    # Repeated 2 by 2 rational blocks give exact squared singular
    # values, including the short-matrix zero-padding case.
    count = 0
    for n in (8, 14, 20):
        for j in (0, 1, 5):
            A = S.diag(*[S.Matrix([[i+1,j],[j,-i-1]]) for i in range(7)])
            if n < 14:
                A = A[:n,:]
            elif n > 14:
                A = A.col_join(S.zeros(n-14,14))
            G = A.T*A/n
            assert G.is_diagonal()
            e = sorted((G[i,i],i) for i in range(14))
            s13sq = e[1][0]
            for b in range(7):
                # Orthonormal pair, each rotated in a two-coordinate plane.
                ids = [e[(2*b+h)%14][1] for h in range(4)]
                Q = S.zeros(14,2)
                Q[ids[0],0], Q[ids[1],0] = S.Rational(3,5), S.Rational(4,5)
                Q[ids[2],1], Q[ids[3],1] = S.Rational(5,13), S.Rational(12,13)
                assert Q.T*Q == S.eye(2)
                E = A*Q
                assert s13sq <= 2*max(x*x for x in E)
                count += 1
            E = A[:,[e[0][1],e[1][1]]]
            assert sum(max(x*x for x in E[i,:]) for i in range(n))/n <= 2*s13sq
    print("rank upper and reverse tests:", 9, count)


if __name__ == "__main__":
    costs()
    offsets()
    rank()
