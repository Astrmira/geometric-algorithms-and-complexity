"""Exact, deliberately nonuniform reciprocal radius and signed J checks."""
from fractions import Fraction as Q
from math import ceil
from arbitrary_radii import binary


def check(d):
    n = 2**d
    L = Q(1, 2**(40*d))
    pivot = Q(3, 2)
    weights = [Q(1, 16)]
    for k in range(1, d):
        weights.append(weights[-1]/(19 if k % 2 else 57))
    T = [Q(9, 10)+sum(a*b for a, b in zip(binary(t, d), weights))
         for t in range(n)]
    r = [pivot-4*L/(a*a) for a in T]
    assert all(1 <= y <= 2 and 4*L <= pivot-y <= 5*L for y in r)
    assert all((pivot-y)*t*t == 4*L for y, t in zip(r, T))
    G = [8*L*weights[d-1-j] for j in range(d)]
    M = [g/(12*L) for g in G]+[Q(1)]
    mu = min(M)
    B = ceil(4096/mu**2)
    b = Q(1, B**d)
    A = [b*sum(z*B**(d-k-1) for k, z in enumerate(binary(t, d))) for t in range(n)]
    checked = 0
    for j in range(d+1):
        i = d-j
        theta = b*B**i/16
        for w in range(0, n, 2**j):
            end = w+2**j-1
            if j < d:
                assert r[end]-r[w] <= G[j]/6
                if w:
                    assert r[w]-r[w-1] >= G[j]
                if end < n-1:
                    assert r[end+1]-r[end] >= G[j]
            assert T[end]-T[w] <= M[j]/4
            square = T[w]**2-M[j]**2/4
            assert square > 0
            for v in range(0, n, 2**i):
                for s in range(n):
                    y = (A[s]-A[v])/theta
                    for t in range(n):
                        # J/theta^2 = a - 2*y*sqrt(square); y has either sign.
                        a = (T[t]-T[w])**2-M[j]**2/4+y*y
                        hit = v <= s < v+2**i and w <= t <= end
                        if hit:
                            a += mu*mu/8
                            assert y >= 0 and (a < 0 or a*a <= 4*y*y*square)
                        else:
                            a -= mu*mu/8
                            assert a > 0 and (y <= 0 or a*a >= 4*y*y*square)
                        checked += 1
    print("depth", d, "radii", len(set(r)), "certified", checked)


if __name__ == "__main__":
    for depth in range(1, 5):
        check(depth)
