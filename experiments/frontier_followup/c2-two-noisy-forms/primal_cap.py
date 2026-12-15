"""Floor actual coordinates and radii, then decide by integer squares."""
from fractions import Fraction as Q
from math import isqrt


def read(s, d, B):
    return sum(((s >> j) & 1)*B**j for j in range(d))


def floor(v):
    return v.numerator//v.denominator


def root(v):
    assert v > 0
    return isqrt(floor(v))


def check(d, copies):
    H, n = 4**d, 2**d
    B = 4096*H**2
    M = 2**((copies-1).bit_length())
    beta = Q(1, B**(2*d+1))
    sig = beta/(2**30*M**4)
    D = A = 16*M*sig
    eta = (A*D)**2
    L = 8*eta.denominator
    step = int(16*sig*L)
    assert step == 16*sig*L
    bound = int(D*L/2)**2
    x = [Q(read(s, d, B), B**d) for s in range(n)]
    y = [1+Q(read(t, d, 4), H) for t in range(n)]
    r0 = Q(3, 2)
    tests = {}
    radii = set()
    for s, xx in enumerate(x):
        for t, yy in enumerate(y):
            lam = sig/(yy*yy)
            r = r0*(1-lam)
            rint = floor(r*L)
            assert L <= rint <= 2*L
            radii.add(rint)
            a, b = sig*lam*xx, sig/yy
            v = (r*r-a*a-b*b+sig**2*lam*xx*xx)*L*L
            z = int(r0*L)-root(v)
            # floor(r0 - sqrt) is r0 - ceil(sqrt).
            if (int(r0*L)-z)**2 < v:
                z -= 1
            i, j = floor(a*L), floor(b*L)
            assert i*i+j*j+z*z <= bound
            tests[s, t] = i, j, z, (rint-8)**2, (rint+8)**2
    p = sorted(radii)
    assert len(p) == n and p[-1]-p[0] <= A*L
    assert all(v-u >= eta*L/D**2 for u, v in zip(p, p[1:]))
    hits = total = 0
    for level in range(d+1):
        V = 4**(d-level)
        b = Q(1, 16*B**(d-level))
        for u in range(0, n, 2**level):
            for w in range(0, n, 2**(d-level)):
                m = Q(root((256*H**2)**2*(y[w]**2-Q(V**2, 4*H**2))), 256*H**2)
                X, Y = x[u]+b*m, b*b*y[w]
                a, c = sig*X, sig**2*Y
                Z = root((r0*r0-a*a-c*c+sig**3*b*b)*L*L)
                U, W = floor(a*L), floor(c*L)
                assert U*U+W*W+(Z-int(r0*L))**2 <= bound
                for (s, t), (i, j, z, lo, hi) in tests.items():
                    inside = u <= s < u+2**level and w <= t < w+2**(d-level)
                    normal = (j-W)**2+(z-Z)**2
                    for off in range(1-copies, copies):
                        hit = inside and off == 0
                        dsq = normal+(i-U+off*step)**2
                        assert (dsq <= lo if hit else dsq >= hi)
                        hits += hit
                        total += 1
    assert total == (2*copies-1)*(d+1)*n**3 and hits == (d+1)*n*n
    print("depth", d, "copies", copies, "radii", n, "scale bits",
          L.bit_length()-1, "certified", total, "hits", hits)


if __name__ == "__main__":
    for depth in range(1, 6):
        check(depth, 1)
    check(1, 9)
    check(2, 5)
    check(3, 3)
