"""Piecewise polynomial certificates for the 5.30 halfspace bound (note 69).

Every evaluation uses rational numbers, including the moments of the triangular
test functions. Interpolation is on one polynomial piece at a time.
"""

from fractions import Fraction as F
from functools import lru_cache
from math import comb

from verify_halfspace_gap import depth


def separation(t, s, x):
    # Probability polynomial from note 63, conditional on the two side masses.
    val = F(2, comb(t+s, s))
    for z in (x, 1-x):
        val += F(s*t*(t-1), 12)*z**(s-1)*(1-z)**(t-2)
        if s >= 2:
            val += F(s*(s-1)*t, 12)*z**(s-2)*(1-z)**(t-1)
    return val


def primitives(n, j, x):
    """Height, zeroth moment and first moment of the tent up to x."""
    peak, step = F(j, n), F(1, n)
    left, right = peak-step, peak+step
    if x <= left:
        return 0, 0, 0
    if x >= right:
        return 0, 1, peak
    if x <= peak:
        z = (x-left)*n
        return n*z, z*z/2, left*z*z/2+step*z**3/3
    z = (right-x)*n
    return n*z, 1-z*z/2, peak-right*z*z/2+step*z**3/3


@lru_cache(None)
def tent_constant(t, n, j):
    # Second antiderivative of the contribution independent of the side mass.
    def twice(x):
        return F(2, (t+1)*(t+2)*(t+3))*(1-x)**(t+3)*(1-t*(1-x)/(t+4))
    return n*n*(twice(F(j-1, n))+twice(F(j+1, n))-2*twice(F(j, n)))


@lru_cache(None)
def required(q, n, j):
    _, a, b = primitives(n, j, q)
    return q*(q*a-b)


def ratio(t, n, j, x, q):
    val = tent_constant(t, n, j)
    for z in (x, 1-x):
        f, a, b = primitives(n, j, z)
        val += F(t, 12)*(1-z)**(t-2)*(
            z*(1-z)*f+((t-1)*2*z+2*(1-z))*a-(t-1)*b)
    return val/required(q, n, j)


def average(t, n, start, weights, x, q):
    if not all(w > 0 and 0 < start+i < n and required(q, n, start+i) > 0
               for i, w in enumerate(weights)):
        raise ArithmeticError("invalid average")
    return sum(w*ratio(t, n, start+i, x, q) for i, w in enumerate(weights))/sum(weights)


def ramp(n, j, x):
    # Average of the cubic upper bound minus the actual distribution function.
    def integral(z):
        return 2*z**3-z**4
    return n*(integral(F(j+1, n))-integral(F(j, n)))-min(1, max(0, j+1-n*x))


# Grid, leading average, successive averages, hull multiple, depth multiple,
# and runs of ramp multiples. Each run starts at the displayed index.
DATA = {
    9: (12, (4, (53, 47)),
        [(5, (1,)), (5, (7, 93)), (6, (1,)), (6, (1,)), (6, (1,))],
        3170, 0, [(0, (54136, 34376, 20780))]),
    10: (20, (5, (49, 294, 421, 237)),
         [(8, (1,))]+[(9, (1,))]*5,
         3092, 0, [(0, (55972, 40828, 29263, 20564, 12038)), (9, (8324,))]),
    11: (80, (19, (178, 339, 493, 636, 774, 901, 1021, 1126, 1218, 1288, 1333, 692)),
         [(30, (424, 576)), (31, (436, 564)), (32, (1,)), (32, (13, 987)),
          (33, (1,)), (33, (1,)), (33, (1,))],
         2209, 6716,
         [(5, (352, 516, 507, 486, 496, 574, 747, 980, 1280, 1587, 1906, 2180, 2420)),
          (33, (12585, 3083, 2431, 1834, 1279, 755, 250))]),
}
DEPTH = depth(28, 5)


def certificate(k, x):
    q = F(53, 10*(k+1))
    if k <= 8:
        terms = [(k+4, 1)] if k < 8 else [(2, 22), (3, 6), (4, 23), (6, 49)]
        return sum(w*(separation(k, s, x)/q**s-1) for s, w in terms)
    n, lead, extra, a, b, ramps = DATA[k]
    if len(extra) != k-4 or a < 0 or b < 0 or any(
            w < 0 or not 0 <= j+i < n//2
            for j, ws in ramps for i, w in enumerate(ws)):
        raise ArithmeticError("bad certificate data")
    main = average(k, n, *lead, x, q)-1
    bonus = k*separation(k-1, 1, x)-k-(1-q)/q
    for i, data in enumerate(extra, 1):
        bonus += average(k+i, n, *data, x, q)*(1/q if i == k-4 else 1)
    more = a*bonus
    if b:
        more += b*sum(w*comb(d, i)*x**i*(1-x)**(d-i) for (d, i), w in DEPTH.items())
    for j, weights in ramps:
        more += sum(w*ramp(n, j+i, x) for i, w in enumerate(weights))
    return main+more/10000


def bernstein(values):
    """Recover Bernstein coefficients at degree d from values on i/d."""
    d = len(values)-1
    diffs = list(values)
    factor = [F(1)]
    power = [F(0)]*(d+1)
    for i in range(d+1):
        for j, f in enumerate(factor):
            power[j] += diffs[0]*f
        diffs = [y-x for x, y in zip(diffs, diffs[1:])]
        # binom(d*x, i+1) from binom(d*x, i)
        factor = [(d*l-i*r)/(i+1) for l, r in zip([F(0)]+factor, factor+[F(0)])]
    return [sum(power[j]*F(comb(i, j), comb(d, j)) for j in range(i+1))
            for i in range(d+1)]


def verify():
    for k in range(5, 12):
        n = 2 if k <= 8 else DATA[k][0]
        # Simple separators have degree k+s-3. A tent at t has degree <=t+1.
        d = [11, 13, 15, 11, 15, 17, 25][k-5]
        values = [certificate(k, F(i, n*d)) for i in range(n*d//2+1)]
        pieces = [bernstein(values[j:j+d+1]) for j in range(0, n*d//2, d)]
        hi = max(map(max, pieces))
        if hi >= 0:
            raise ArithmeticError(f"nonnegative coefficient for K={k+1}")
        print(f"K={k+1}, d={d}, grid={n}, "
              f"pieces={len(pieces)}, maximum <= {hi*10**6//1+1}/1000000", flush=True)


if __name__ == "__main__":
    verify()
