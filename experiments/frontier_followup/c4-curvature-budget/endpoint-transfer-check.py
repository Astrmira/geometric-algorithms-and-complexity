"""Finite exact controls for endpoint-dichotomy.md. Standard library only."""
from fractions import Fraction as Q
from itertools import combinations
from math import factorial, isqrt

# Directed dyadic arithmetic. Bounds store integers with implicit denominator M.
M = 1 << 1024


class I:
    def __init__(self, lo, hi=None):
        if hi is None:
            self.lo, self.hi = (lo*M)//1, -((-lo*M)//1)
        else:
            self.lo, self.hi = lo, hi
        assert isinstance(self.lo, int) and isinstance(self.hi, int)
        assert self.lo <= self.hi

    def __add__(self, other):
        b = box(other)
        return I(self.lo+b.lo, self.hi+b.hi)

    __radd__ = __add__

    def __neg__(self):
        return I(-self.hi, -self.lo)

    def __sub__(self, other):
        return self + (-other)

    def __rsub__(self, other):
        return other + (-self)

    def __mul__(self, other):
        b = box(other)
        p = [x*y for x in (self.lo, self.hi) for y in (b.lo, b.hi)]
        return I(min(p)//M, -((-max(p))//M))

    __rmul__ = __mul__

    def __truediv__(self, other):
        b = box(other)
        assert b.lo > 0
        return self * I((M*M)//b.hi, -((-M*M)//b.lo))

    def sqrt(self):
        assert self.lo >= 0
        return I(isqrt(self.lo*M), isqrt(self.hi*M)+1)


def box(x):
    return x if isinstance(x, I) else I(x)


def exp(x):
    """x rational, Taylor about 0. The derivative bound on [-1,1] is 3."""
    assert abs(x) <= 1
    y = sum(x**k/factorial(k) for k in range(9))
    e = 3*abs(x)**9/factorial(9)
    return I(I(y-e).lo, I(y+e).hi)


def cubic(col, x):
    b, c, d = col
    return ((-b*b*x+b)*x+c)*x+d


def copied_table():
    # One common kappa under the 38jn scaling. Strictly test every height gap.
    K, B = Q(1, 5), Q(512)
    cols = []
    for r in map(Q, (1, 8, 64)):
        for i in range(1, 7):
            C, a, b = Q(i+2, 7), Q(i*i, 13), Q(i)
            cols.append((C/r, a, r*b))
            for x in (Q(1, 7), Q(3), Q(17)):
                assert -C/r*x**3-a*x*x+r*b*x-K*(r*b)**2 == (
                    r*r*(-C*(x/r)**3-a*(x/r)**2+b*(x/r)-K*b*b))
    norm = [(b/B, -K*a, -K*K*B*C) for C, a, b in cols]
    rows = []
    for x in (Q(1, 5), Q(1), Q(3, 2), Q(7), Q(48), Q(140)):
        ys = [-C*x**3-a*x*x+b*x-K*b*b for C, a, b in cols]
        v = sorted(set(ys))
        for y in [v[0]-1, v[-1]+1] + [(a+b)/2 for a, b in zip(v, v[1:])]:
            X, Y = K*B/x, K*K*B*y/x**3
            for col, y0 in zip(norm, ys):
                assert cubic(col, X)-Y == K*K*B*(y0-y)/x**3 != 0
            rows.append((X, Y))
    return norm, rows


def alternation(p, q):
    # Two actual cubics with common leading-pair constraint and three crossings.
    h, a = 1/(6*(p+q)), q*q-p*p
    cols = [(p, a*11*h*h, -a*6*h**3), (q, Q(0), Q(0))]
    rows = []
    for j in (1, 3, 5, 7):
        x = h*j/2
        y, z = [cubic(c, x) for c in cols]
        assert y-z == a*(x-h)*(x-2*h)*(x-3*h)
        assert (y > z) == (j in (3, 7))
        rows.append((x, (y+z)/2))
    return cols, rows


# One finite patch. On [0,t] use g''=m-delta*s/(4t), then on
# s=t(1+u) use g''=m-delta/(4(1-u)^(3/2)). Integrate both pieces exactly.
lam, w0 = Q(21, 25), Q(3, 4)
m = 6-2*lam*lam/3
t, delta = Q(1, 1 << 128), Q(1, 1 << 56)
A1, L0 = 2+2*lam/3, 1+w0*w0
assert (3-lam)/(3+lam) == w0*w0 and L0 == Q(5, 4)**2
E = 6*w0*w0/(9-lam*lam)
C0, H = Q(3, 4)*Q(5, 4)*A1*E, w0*A1*L0**2/2
ell = C0*delta*t/H
W = H*t*ell**3
gt, pt = -lam*t+m*t*t/2-delta*t*t/24, -lam+m*t-delta*t/8
Ut = exp(-4*t)*((3+pt)/(3-pt))
At, Bt = exp(2*t-2*gt/3), exp(-2*t-2*gt/3)


def patch(col):
    beta, c, d = col
    u = 1-beta**2
    assert 0 < beta < 1 and delta/(4*beta**3) < m/2
    s = t*(1+u)
    g = gt+pt*t*u+m*(t*u)**2/2-delta*t*t*(1-beta-u/2)
    gp = pt+m*t*u-delta*t*(1/(2*beta)-Q(1, 2))
    assert -lam < pt < gp < 0
    return exp(2*g+2*s), exp(2*g-2*s), H*t*ell**2*c, W*d


def actual(cols, rows, tilt=True):
    w2 = Ut + (E*delta*t/2 if tilt else 0)
    w = w2.sqrt()
    L = At*w2+Bt
    G, J = -L.sqrt()*L/2, w*At*L*L/2
    ellipses = []
    for col in cols:
        a2, b2, dw, height = patch(col)
        v = w+dw
        norm = (a2*v*v+b2).sqrt()
        ellipses.append((a2, b2, v, height, norm))

    good = bad = 0
    for X, Y in rows:
        x = I(ell*X)
        y = w*x+(G-H*t*ell)*x*x+(J+H*t)*x*x*x+W*Y
        for col, (a2, b2, v, height, norm) in zip(cols, ellipses):
            z = y-height
            # Center (a^2 v/norm, height-b^2/norm); no graph approximation.
            residual = x*x/a2+z*z/b2+2*(z-v*x)/norm
            assert residual.hi < 0 or residual.lo > 0
            gap = cubic(col, X)-Y
            assert gap
            if (residual.hi < 0) == (gap > 0):
                good += 1
            else:
                bad += 1
            if tilt:
                error = -residual*norm/(2*W)-gap
                assert max(-error.lo, error.hi)*(1 << 20) < M*abs(gap)
    return good, bad


def main():
    assert __debug__
    cols, rows = copied_table()
    good, bad = actual(cols, rows)
    assert not bad and good == len(cols)*len(rows)
    print(f"copied table: {len(cols)} columns, {len(rows)} rows, {good} certified signs")
    pairs = good = bad = mutant = 0
    for p, q in combinations([Q(1, k) for k in (512, 64, 32, 9, 5, 3, 2)]
                             + [Q(3, 5), Q(4, 5), Q(9, 10)], 2):
        cols, rows = alternation(p, q)
        n, f = actual(cols, rows)
        good += n
        bad += f
        mutant += actual(cols, rows, False)[1]
        pairs += 1
    assert good == 8*pairs and not bad and mutant > 0
    print(f"three-crossing pairs: {pairs}, {good} certified signs")
    print(f"negative control (omit common slope tilt): {mutant}/{good} signs changed")
    print("all intended normalized gaps certified to relative error < 2^-20")


if __name__ == "__main__":
    main()
