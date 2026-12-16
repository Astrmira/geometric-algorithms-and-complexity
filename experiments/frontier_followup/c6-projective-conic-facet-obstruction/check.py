"""Exact arithmetical checks for the sharp projective-projection obstruction."""
from functools import lru_cache
from fractions import Fraction
from itertools import combinations
from math import ceil

def determinant(A):
    A = [list(map(Fraction, r)) for r in A]
    result = 1
    for i in range(len(A)):
        k = next((j for j in range(i, len(A)) if A[j][i]), None)
        if k is None:
            return 0
        if k != i:
            result = -result
            A[i], A[k] = A[k], A[i]
        a = A[i][i]
        result *= a
        for j in range(i+1, len(A)):
            b = A[j][i]/a
            for l in range(i, len(A)):
                A[j][l] -= b*A[i][l]
    return result

# Coefficients in r=√x, before the projection, of (1,x,Y,xY,x²).
u = Fraction(1, 128)
for a in range(1, 16):
    assert determinant([
        [1,0,0,0,0], [0,0,1,0,0], [-a*a,u,a,0,0],
        [0,0,-a*a,u,a], [0,0,0,0,1],
    ]) == -u*u

for k in range(5, 13):
    j = k+1+(k%2)
    omitted = {(i, i+1) for i in range(1, j, 2)} if k%2 else set()
    labels = set(combinations(range(1,j+1), 2)) - omitted
    assert len(labels)==ceil(k*j/2)
    assert all(sum(a in e for e in labels)>=k for a in range(1,j+1))
    # 3D affine face spans, and all signs reduce to rational coefficients
    # f_a(x,Y)=D + E√x with D=(a−i)^2(a−l)^2, E=2u(a−i)(a−l).
    positive = 0
    for (i,l) in sorted(labels):
        x,y = i+l, i*l
        for a in range(1,j+1):
            D = y*y+u*u*x-2*a*x*y+a*a*(x*x+2*y)+(-2*a**3-u*u)*x+a**4
            E = 2*u*y-2*a*x*u+2*a*a*u
            r = (a-i)*(a-l)
            assert D==r*r and E==2*u*r
            if r:
                assert D > 0 and D*D > E*E*x
                positive += 1
            else:
                assert D==E==0

    @lru_cache(None)
    def nu(remaining):
        if not remaining:
            return 0
        b = min(remaining)
        rest = remaining - {b}
        return max([nu(rest)] +
                   [1 + nu(rest-{a}) for a in rest if (b,a) in labels])

    T = j-nu(frozenset(range(1,j+1)))
    assert 2*T==j+1
    exact_ratio = Fraction(T, len(labels))
    assert exact_ratio == Fraction(j+1, 2*ceil(k*j/2))
    for r in range(1, 101):
        charge = max(ceil(k*r/2), k*r-r*(r-1)//2)
        assert Fraction(r+(r%2), 2*charge) <= exact_ratio
    print("k, lines, labels, cover, sharp ratio, strict margins:",
          k,j,len(labels),T,exact_ratio,positive)
