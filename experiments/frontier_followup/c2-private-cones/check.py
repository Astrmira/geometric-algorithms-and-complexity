"""Integer sphere controls; rational lifted-volume and grid checks."""
from fractions import Fraction as Q
from itertools import combinations, product
from random import Random


def norm2(x):
    return sum(u * u for u in x)


def annulus():
    # O=0; d,w,e the standard axes. Both inner and middle lists can
    # have exclusive hits on each side when the outer test is dropped.
    T, theta, rho = 2**24, Q(1, 8), Q(1, 16)
    r = 2**96
    R, K = 2*r, 2**40*r
    inner = [(s, 0, -5*r*s//(2*K)) for s in (r//2**40, -r//2**40)]
    first = [(r, 0, -7*r*r//(4*K)), (3*r, 0, -3*r*r//(4*K))]
    second = [(0, x, z) for x, _, z in first]
    outer = [(0, 0, z) for z in (K//2, 3*K//2)]
    groups = (inner, first, second, outer)
    pts = sum(groups, [])
    assert all(norm2(x) <= (theta*r/T)**2 for x in inner)
    assert all(r*r <= norm2(x) < (2*R)**2 for x in first + second)
    assert all(abs(z)*2048 <= rho*x for x, _, z in first)
    assert all(abs(z)*2048 <= rho*y for _, y, z in second)
    assert all(norm2(x) >= (2*T*R/theta)**2 for x in outer)

    # True open ball: center v/2 and squared radius norm2(v)/4+c.
    def table(a, b, j, c):
        v = (a*r, b*r, j*K)
        assert norm2(v)+4*c > 0
        slack = [norm2(v)+4*c-norm2([2*w-t for w,t in zip(x,v)]) for x in pts]
        assert slack == [4*(c+sum(w*t for w,t in zip(x,v))-norm2(x)) for x in pts]
        return tuple(s > 0 for s in slack)

    I = table(3, 3, 1, 0)
    J = table(4, 4, 2, 0)
    assert I == (True, False)*3+(True, False)
    assert J == (False, True)*3+(True, True)
    print("Three exclusive lists without the outer condition:", I[:6], J[:6])
    print("Restoring outer comparison:", I[6:], J[6:])
    # Exhaustively compare normalized classes on an expanded cloud.
    pts.extend((0, 0, z) for z in (-K//2, -3*K//2))
    pts.extend((s, t, 0) for s, t in ((K//2, K//2), (-K, -K)))
    # Add very large horizontal coefficients to include zero e cases.
    for js in ((-4,-2,-1), (0,), (1,2,4)):
        coeffs = (-2**42, -4, -1, 1, 3, 4, 2**42)
        traces = {table(a,b,j,c) for a,b,j,c in product(coeffs,coeffs,js,(-r,0,r))}
        lists = [(0,1), (2,3), (4,5), tuple(range(6,len(pts)))]
        tested = 0
        for p, q in combinations(sorted(traces), 2):
            tested += 1
            assert not all(any(p[i] and not q[i] for i in block)
                           and any(q[i] and not p[i] for i in block)
                           for block in lists)
        print("e-class",js[0]//abs(js[0]) if js[0] else 0,
              "traces",len(traces),"pairs",tested)


def det(m):
    size = len(m)
    if size == 1:
        return m[0][0]
    return sum((-1)**i * x * det([a[:i]+a[i+1:] for a in m[1:]])
               for i,x in enumerate(m[0]))


def circles():
    rng = Random(1137)
    counts = [0,0]
    eta = Q(1,128)
    # The base triangle is translated and oriented by rational orthogonal
    # matrices; its center and radius are known, including the plane case.
    for _ in range(240):
        a,b,c = rng.randrange(1,16), rng.randrange(1,16), rng.randrange(1,16)
        v = a,b,c
        def rotate(p):
            s = 2*sum(x*y for x,y in zip(p,v))/norm2(v)
            return tuple(Q(1,2)+x-s*y for x,y in zip(p,v))
        base = [rotate(tuple(Q(w,4) for w in p)) for p in [(1,0,0),(0,1,0),(-1,0,0)]]
        for altitude in (Q(0), eta**2/64, eta**2/32, eta*2):
            for radius in (Q(1,4), Q(1,4)-2*eta, Q(1,4)+2*eta):
                if (radius-Q(1,4))**2+altitude**2 <= eta**2:
                    continue
                x = rotate((Q(3,5)*radius,Q(4,5)*radius,altitude))
                rows = [[1,*p,norm2(p)] for p in base+[x]]
                assert all(0<=u<=1 for row in rows for u in row[1:4])
                minors = [abs(det([row[:k]+row[k+1:] for row in rows])) for k in range(5)]
                assert max(minors) >= eta**4/64
                counts[altitude>=eta**2/32] += 1
    exact = [[1, *p, norm2(p)] for p in ((0,0,0),(0,1,0),(1,0,0),(1,1,0))]
    assert all(det([row[:k]+row[k+1:] for row in exact]) == 0 for k in range(5))
    assert 2**4 * 24 * 3**3 * 18 * 64 < 2**28
    print("Good quartets: small/large altitude", *counts, "; circular control rank <=3")


def grids():
    for shift in (-1,0,1):
        for j in range(-80,81):
            phase = (-1 if j%2 else 1)*shift
            assert (2*phase-(-phase))%3 == 0
    seen = 0
    for m in (1,2,3,5,8,13):
        for counts in product(range(12),repeat=4):
            if sum(counts)-max(counts) >= m:
                assert max(0,2*sum(counts)-m)-sum(max(0,2*c-m) for c in counts) >= m
                seen += 1
    print("Merge controls",seen)


if __name__ == "__main__":
    annulus()
    circles()
    grids()
