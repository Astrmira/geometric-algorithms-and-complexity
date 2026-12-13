"""Note 77. Check Cooper–Mubayi corners by actual ellipse and ball powers."""

from fractions import Fraction as Q
from itertools import combinations, product
from math import lcm

from lower import dot, require


def circle(t):
    return (1-t*t)/(1+t*t), 2*t/(1+t*t)


def clear(values):
    d = lcm(*(v.denominator for v in values))
    return d, tuple(int(x*d) for x in values)


def check_ball(points, center, r2, tri):
    """Clear denominators separately for each point and the ball."""
    e, (u, v, w, r) = clear((*center, r2))
    for label, (d, (x, y, z)) in points.items():
        diff = (x*e-u*d)**2 + (y*e-v*d)**2 + (z*e-w*d)**2 - r*e*d*d
        require(diff < 0 if label in tri else diff > 0, f"ball {tri}, {label}")


def verify(m, n):
    M = m+n
    D = (64*M)**2
    K = D**n
    tau, lam = Q(1, 4), Q(1, K**(10*m))
    planar, parabola, unit, data = {}, {}, {}, {}
    for i, j in product(range(m), range(n)):
        u = Q(1, K**(4*i)*D**(n-j))
        t = (j+Q(i, K))/(8*M)
        x, y = circle(u)[1], 1+t
        data[i, j] = u, t
        planar[i, j] = x, y
        parabola[i, j] = clear((2*tau**2*lam*x, 2*tau*lam*y, 2*tau**2*lam**2*y*y))
        unit[i, j] = clear((x, *circle(t)))
    for points in (planar, parabola, unit):
        require(len(set(points.values())) == m*n, "duplicate point")

    edges = []
    for (a, d), (b, c) in product(combinations(range(m), 2), combinations(range(n), 2)):
        tri = {(a, b), (a, c), (d, b)}
        A, B = planar[a, c][0], planar[d, b][1]
        for label, (x, y) in planar.items():
            diff = (x/A-1)**2+(y/B-1)**2-1
            require(diff < 0 if label in tri else diff > 0, f"ellipse {tri}, {label}")

        center = 2*tau*tau*lam*A, 2*tau**3*lam*A*A/B, 1-(tau*A/B)**2
        r2 = dot(center[1:], center[1:])
        require((1-tau*tau)**2 < r2 < 1, "radius window")
        require(center[0]**2+1 < 2*center[2], "common point")
        check_ball(parabola, center, r2, tri)

        u, t = data[a, c][0], data[d, b][1]
        center = A, *(2*u*u*y/(1+u*u) for y in circle(t))
        require(dot(center, center) < 1, "common origin")
        check_ball(unit, center, Q(1), tri)
        edges.append(sum(1 << (n*i+j) for i, j in tri))

    if m*n <= 16:
        alpha = max(mask.bit_count() for mask in range(1 << (m*n))
                    if all(mask & edge != edge for edge in edges))
        require(alpha == m+n-1, "corner independence number")
    print(f"{m} x {n}: {len(edges)} corners, {3*m*n*len(edges)} signs")


if __name__ == "__main__":
    for size in ((2, 2), (2, 5), (5, 2), (3, 3), (4, 4), (5, 6)):
        verify(*size)
