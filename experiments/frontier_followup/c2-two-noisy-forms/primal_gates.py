"""Construct rational witnesses and certify *actual* distances by integers."""
from fractions import Fraction as Q
from math import isqrt
from itertools import product


def floor(x, scale):
    return (x.numerator*scale)//x.denominator


def exact(x, scale):
    result = floor(x, scale)
    assert result == x*scale
    return result


def root(x, scale):
    assert x >= 0
    return Q(isqrt(floor(x, scale**2)), scale)


def distance(x, y):
    return sum((a-b)**2 for a, b in zip(x, y))


def digit(x, B, d):
    a = 0
    for k in reversed(range(d)):
        a = a*B+((x >> k) & 1)
    return Q(a, B**d)


def bits(d):
    return 4*d*d+51*d+34


def certify(d, orient, jump, base):
    A, D = (Q(1), Q(1)) if not jump else (Q(1, 2**11), Q(1, 16))
    n = 2**d
    B = 4096*n
    theta0 = Q(1, 16*B**d)
    sig = D*theta0/(16*n)
    offsets = [A/2**(7+8*(n-1-t)+(jump if t < n//2 else 0)) for t in range(n)]
    eta = D**2*offsets[0]/2**bits(d)
    scale = 2**(eta.denominator.bit_length()+10)
    work = scale**2
    W = [5-Q(t, n) for t in range(n)]
    a = [digit(s, B, d) for s in range(n)]
    origin = (0, 0, 0)
    pole = (0, 0, exact(base, scale))
    balls = {}
    for s, t in product(range(n), repeat=2):
        u = offsets[t]
        r = base-orient*u
        assert 1 <= r <= 2
        b = 1+orient*W[t]
        # Solve A2 lambda^2 + A1 lambda + A0=0, avoiding cancellation.
        A2 = base**2*b**2+W[t]**2/4+sig**2*a[s]**2
        A1 = -2*base**2*b-sig**2*a[s]**2
        A0 = base**2-r**2
        lam = 2*A0/(-A1+orient*root(A1**2-4*A2*A0, work))
        assert u/16 <= lam <= u
        center = tuple(floor(x, scale) for x in
                       (sig*lam*a[s], -lam*W[t]/2, base*b*lam))
        assert distance(center, origin) <= exact(A/2, scale)**2
        balls[s, t] = center, exact(r-eta, scale)**2, exact(r+eta, scale)**2
    points = set()
    total = hits = dyadic = early = late = 0
    for j in range(d+1):
        width = 2**(d-j)
        theta = Q(1, 16*B**j)
        Y = theta**2
        for v in range(0, n, width):
            for w in range(n):
                for p in range(1, n-w+1):
                    is_grid = p == 2**j and w % p == 0
                    m = root(5-Q(2*w+2*p-1, 2*n), work)
                    X = a[v]+theta*m
                    G = Y*offsets[w]*p/(64*n)
                    # A2 T^2 - L T + A0=0.
                    A2 = sig**2*(1+1/(4*base**2))
                    L = 1-2*sig**2*orient*Y
                    A0 = X**2+sig**2*Y**2-G
                    T = 2*A0/(L+root(L**2-4*A2*A0, work))
                    assert abs(T) <= 1
                    z = tuple(floor(x, scale) for x in
                              (sig*X, sig**2*(-orient*T-Y), base-sig**2*T/(2*base)))
                    assert distance(z, pole) <= exact(D/2, scale)**2
                    assert z not in points
                    points.add(z)
                    for (s, t), (center, lo, hi) in balls.items():
                        good_x = v <= s < v+width
                        hit = good_x and w <= t < w+p
                        delta = distance(z, center)
                        assert delta <= lo if hit else delta >= hi
                        hits += hit
                        total += 1
                        dyadic += is_grid
                        early += good_x and t < w
                        late += good_x and t >= w+p
    assert total == (2*n-1)*n*(n+1)//2*n*n
    assert hits == (d+1)*n*n*(n+1)*(n+2)//6
    assert dyadic == (d+1)*n**3
    assert early == late == (d+1)*n*n*(n+1)*(n-1)//6
    print("d", d, "e", orient, "pole", base, "jump", jump, "data", len(points),
          "all", total, "hits", hits, "early", early, "late", late, "grid", dyadic)


def extract(xs):
    result = []
    while len(xs) > 1:
        lo, hi = xs[0], xs[-1]
        x = [v for v in xs if 2*v <= lo+hi]
        y = xs[len(x):]
        if len(x) >= len(y):
            xs = x
            result.append(hi)
        else:
            xs = y
            result.append(lo)
    pole, = xs
    steps = result[::9]
    for v, w in zip(steps, steps[1:]):
        assert abs(v-pole) >= 256*abs(w-pole)
    return len(result), len(steps)


if __name__ == '__main__':
    print("bisection (steps, retained):",
          [extract(x) for x in (list(range(65536)), [2**k for k in range(256)],
                                 [-2**k for k in reversed(range(256))],
                                 [k**7 for k in range(65536)])])
    for e in (-1, 1):
        for depth in range(1, 5):
            certify(depth, e, 0, Q((3+e)//2))
        certify(3, e, 1201, Q(3, 2))
