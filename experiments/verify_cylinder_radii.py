"""Exact checks for the cylinder and the number of radii (note 71).

The derivative identities are polynomial identities checked by interpolation.
For the small-height continuation we bound each radical by rational intervals.
The lower-bound check compares the final coordinates to every query directly.
"""

from fractions import Fraction as Q
from itertools import product
from math import isqrt


def require(ok, message):
    if not ok:
        raise ValueError(message)


def mixed_derivative():
    # With r = z^2, H = 4*(1+v^2)*f and V = 4*(1+v^2)^2*f_v.
    # Degree bounds in z,y,v for the two cleared identities are (8,7,4).
    count = 0
    for z, y, v in product(range(9), range(8), range(5)):
        r = z*z
        a = 4*(r-1)*y*y-r*r*y**4
        b = 16*y
        c = -4*(1+r)*y*y-r*r*y**4
        ay, by, cy = 8*(r-1)*y-4*r*r*y**3, 16, -8*(1+r)*y-4*r*r*y**3
        H = a+b*v+c*v*v
        Hy = ay+by*v+cy*v*v
        V = b*(1-v*v)+2*(c-a)*v
        Vy = by*(1-v*v)+2*(cy-ay)*v
        p3 = 8-4*r*(1+r)*y*y
        p2 = 24*r*y
        p = r*r*y**3*(v**4-1)+p3*v**3+p2*v*v-(8+4*r*(1-r)*y*y)*v
        pp = 12*r*r*y**3*v*v+6*p3*v+2*p2
        require(2*H*Vy-Hy*V == -32*y*p, "mixed derivative")
        require(pp == 12*(r*y*(z*y*v-2)**2+(4-2*r*(1-z)**2*y*y)*v),
                "strict convexity decomposition")
        count += 1
    print(f"two polynomial identities at {count} interpolation nodes")


def root_bounds(v):
    d = 1 << 192
    n = isqrt(v.numerator*d*d//v.denominator)
    return Q(n, d), Q(n+1, d)


def width_speed(r, y, t):
    """Enclose the positive half-width and minus its t derivative."""
    sl, sh = root_bounds(1-t*t)
    f = lambda s: 2*y*s-(1-r*t)*y*y-r*r*y**4/4
    wl, wh = root_bounds(f(sl))[0], root_bounds(f(sh))[1]
    return (wl, wh), (y*(t/sh-r*y/2)/wh, y*(t/sl-r*y/2)/wl)


def continuation():
    # Choosing square ratios t/u keeps the 5/2 power rational.
    comparisons = seams = 0
    for r, y0 in product((Q(1), Q(31, 32), Q(1, 10), Q(1, 10000)),
                         (Q(1, 10000), Q(1, 10**6), Q(1, 10**8))):
        for j in (1, 3, 8, 15, 16, 17, 24, 30, 33):
            t = 64*r*y0*Q(j, 32)**2
            prev = 0
            for k in range(1, 33):
                y = y0*Q(k, 32)**2
                u = 64*r*y
                width, speed = width_speed(r, y, t)
                if t < u:
                    (wl, wh), (dl, dh) = width_speed(r, y, u)
                    v = Q(j, k)
                    inc = Q(2, 5)*u*(1-v**5)
                    require(0 < wl+inc*dl <= wh+inc*dh < width[0], "continuation escaped")
                    speed = dl*v**3, dh*v**3
                elif t == u:
                    seams += 1
                require(speed[0] > prev, "width losses out of order")
                prev = speed[1]
                comparisons += 1
    print(f"{comparisons} ordered speeds including {seams} seams")


def check_copies(d, copies, n):
    """Powers in the shifted copies, with deletion or unequal multiplicities."""
    D, K = 2**d, 8**d
    tau, lam = Q(1, 64), Q(1, 2**(16*K))
    h = [Q(1, 2**(4*8**j)) for j in range(d+1)]
    A = [1+sum(2*h[k]*(s >> (d-k) & 1) for k in range(1, d+1)) for s in range(D)]
    B = [2**sum(18*8**j*(t >> j & 1) for j in range(d)) for t in range(D)]
    sites = []
    for copy, i in product(range(copies), range(d+1)):
        j = d-i
        for u, w in product(range(0, D, 2**(i+1)), range(0, D, 2**(j+1))):
            X, Y = A[u]-h[j]**3/4, (B[w]*h[j]**2)**2
            x = 2*tau**2*lam*X+Q(copy, 4*copies)
            y = 2*tau*lam*Y
            sites.append((x, y, y*y/2, copy, i, u, w))
    require(4*len(sites) == copies*(d+3)*D, "row count")
    shift = Q(1, 2**(128*K))
    points = [(sites[k % len(sites)][0]+shift*(k//len(sites)),
               *sites[k % len(sites)][1:]) for k in range(n)]
    require(len({p[:3] for p in points}) == n, "duplicate sites")
    radii = set()
    for c, s, t in product(range(copies), range(D), range(D)):
        v = Q(1, B[t]**2)
        a, b, g = 2*tau**2*lam*A[s]+Q(c, 4*copies), 2*tau**3*lam*v, 1-tau**2*v*v
        r2 = b*b+g*g
        radii.add(r2)
        require(Q(1023, 1024)**2 < r2 < 1 and a*a+b*b+(1-g)**2 < r2,
                "window or common point")
        for x, y, z, copy, i, u, w in points:
            hit = copy == c and u <= s < u+2**i and w <= t < w+2**(d-i)
            power = (x-a)**2+(y-b)**2+(z-g)**2-r2
            require((power < 0) if hit else (power > 0), "wrong sphere sign")
    require(len(radii) == D, "unexpected radii")
    print(f"{D} radii, {copies} copies, {n} sites, {n*copies*D*D} strict comparisons")


if __name__ == "__main__":
    mixed_derivative()
    continuation()
    for args in ((2, 3, 11), (2, 3, 77), (3, 2, 24)):
        check_copies(*args)
