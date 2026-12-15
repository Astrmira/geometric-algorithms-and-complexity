"""Directly enclose true distances for both radius-grid lifts."""
from fractions import Fraction as Q
from math import isqrt
from arbitrary_radii import binary, enclose, radical, squared_distance


def lift(d, fixed, D, A):
    n, L = 2**d, d*d
    H = 4**d
    B = 4096*H*H
    b = Q(1, B**d)
    W = A/4
    r0 = Q(3, 2)
    sig = D/2**(128*L)
    ell = (A if fixed else W)/2**(128*L)
    beta = ell**2/(8*r0*r0) if fixed else ell
    step = W/2**(1025*L)

    def num(i, base):
        return sum(bit*base**(d-k-1) for k, bit in enumerate(binary(i, d)))

    a = [b*num(s, B) for s in range(n)]
    T = [1+Q(num(t, 4), H) for t in range(n)]
    eta = D*D*(A*A if fixed else W)/2**(1024*L)
    grid = 2**(eta.denominator.bit_length()+32*L)
    assert int(grid*eta) == grid*eta
    centers = {}
    for s in range(n):
        for t in range(n):
            lam = 1/T[t]**2
            r = r0 if fixed else r0-step*((r0*beta*lam)//step)
            assert int(grid*r) == grid*r and r0-W <= r <= r0
            y0, y1 = sig*beta*lam*a[s], ell/(2*T[t])
            lo, hi = radical(r*r-y0*y0-y1*y1+sig*sig*beta*lam*a[s]**2, grid)
            z = (int(grid*r0)-hi, int(grid*r0)-lo)
            center = (enclose(y0, grid), enclose(y1, grid), z)
            assert squared_distance(center, [(0, 0)]*3)[1] < (int(grid*A)//2)**2
            centers[s, t] = center, int(grid*r)

    count = hits = 0
    for i in range(d+1):
        j = d-i
        V = 4**j
        theta = b*B**i/16
        for v in range(0, n, 2**i):
            for w in range(0, n, 2**j):
                tw = int(H*T[w])
                m = Q(isqrt((4*tw*tw-V*V)*(128*H)**2), 256*H)
                X = a[v]+theta*m/H
                U = 2*sig*sig*beta*theta**2*T[w]/ell
                Z = radical(r0*r0-sig*sig*X*X-U*U+sig*sig*beta*theta**2, grid)
                x = (enclose(sig*X, grid), enclose(U, grid), Z)
                north = [(0, 0), (0, 0), (int(grid*r0), int(grid*r0))]
                assert squared_distance(x, north)[1] < (int(grid*D)//2)**2
                for (s, t), (c, r) in centers.items():
                    J = (X-a[s])**2+theta**2*(T[t]**2-2*T[t]*T[w])
                    lo, hi = squared_distance(x, c)
                    hit = v <= s < v+2**i and w <= t < w+2**j
                    if hit:
                        assert hi <= (r-int(grid*eta))**2 and J <= -Q(1, 2**(48*L))
                    else:
                        assert lo >= (r+int(grid*eta))**2 and J >= Q(1, 2**(48*L))
                    hits += hit
                    count += 1
    assert count == (d+1)*n**3 and hits == (d+1)*n*n
    nr = len(set(r for c, r in centers.values()))
    assert nr == (1 if fixed else n)
    print("depth", d, "D", D, "A", A, "radii", nr, "certified", count, "hits", hits)


if __name__ == "__main__":
    for depth, D, A in [(1, Q(1), Q(1)), (2, Q(1, 2**47), Q(1)),
                        (3, Q(1), Q(1, 2**58))]:
        for fixed in (False, True):
            lift(depth, fixed, D, A)
