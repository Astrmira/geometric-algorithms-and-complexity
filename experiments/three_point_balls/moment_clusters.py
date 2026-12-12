"""Integer certificates for the moment-curve clusters in note 54.

A ball is (denominator, three center numerators, squared radius numerator).
The common denominator for the squared radius is the first entry squared.
"""

from fractions import Fraction
from itertools import combinations, product

from lower import cross, dot, require, sub, trace


def cluster(i, t, K, L):
    return [(i*L*L+a*L, i*i*L*L+2*i*a*L, i**3*L*L+3*i*i*a*L+K*a*a)
            for a in range(t)]


def pair_ball(i, j, left, right, K, L):
    """Take all sites at i,j except the given inclusive intervals of indices."""
    s, p, gap = i+j, i*j, j-i
    c = 1+3*s*s-2*p
    q0 = p*p*c
    q1 = -2*s*p*c+2*s*p*p
    q2 = (s*s+2*p)*c-4*s*s*p+p*p
    q3 = -2*s*c+2*s*(s*s+2*p)-2*s*p

    def alpha(v):
        return -K*(q3+2*v**3)-(1+4*v*v+9*v**4)

    A, B = alpha(i), alpha(j)
    require(i < j and min(A, B) > 0, "indices or curvature")
    D = 4*gap*gap
    a, b = sum(left), sum(right)
    r, t = left[1]-left[0]+1, right[1]-right[0]+1
    # D times a Hermite cubic and a linear interpolant on the moment curve.
    h, z = 4*(A*a+B*b), -4*(A*a*j+B*b*i)
    H = (p*z, p*h-s*z, z-s*h, h)
    u, v = A*(r*r-a*a), B*(t*t-b*b)
    J = (gap*(j*u-i*v), gap*(v-u), 0, 0)
    coefs = (q0, q1, q2-1, q3)
    vec = tuple(-(D*L*L*coefs[k]+L*H[k]+J[k]) for k in range(1, 4))
    constant = D*L**4*coefs[0]+L**3*H[0]+L*L*J[0]
    return 2*D, *vec, dot(vec, vec)-4*D*constant


def verify_pair(points, t, i, j, left, right, K, L):
    ball = pair_ball(i, j, left, right, K, L)
    expected = tuple(g*t+a for g, (lo, hi) in ((i, left), (j, right))
                     for a in range(t) if not lo <= a <= hi)
    require(trace(ball, points) == expected, f"pair {i, j, left, right}")
    return expected


def radon_inside_two(x, y, o, u, v, w=None):
    """A convex combination of x,y lies above the lifted outside points.

    The first three outside points form a triangle. With a fourth point
    present, use the midpoint of x,y and its tetrahedral coordinates.
    """
    x, y, u, v = (sub(p, o) for p in (x, y, u, v))
    normal = cross(u, v)
    if w is None:
        a, b = dot(normal, y), -dot(normal, x)
        if a < 0:
            a, b = -a, -b
        require(a > 0 and b > 0, "segment misses the triangle plane")
        rhs = tuple(a*p+b*q for p, q in zip(x, y))
        d = dot(normal, normal)
        g, h = dot(cross(rhs, v), normal), dot(cross(u, rhs), normal)
        k, w = 0, (0, 0, 0)
    else:
        w = sub(w, o)
        a, b = 1, 1
        rhs = tuple(p+q for p, q in zip(x, y))
        d = dot(normal, w)
        g, h, k = dot(cross(v, w), rhs), dot(cross(w, u), rhs), dot(normal, rhs)
        if d < 0:
            d, g, h, k = -d, -g, -h, -k
    require(d > 0 and min(g, h, k, (a+b)*d-g-h-k) >= 0, "negative weight")
    require(all(d*z == g*s+h*t+k*r for z, s, t, r in zip(rhs, u, v, w)),
            "mismatched barycenters")
    require(d*(a*dot(x, x)+b*dot(y, y)) > g*dot(u, u)+h*dot(v, v)+k*dot(w, w),
            "wrong squared norm order")


def check_endpoints(groups):
    """Choose the two endpoints of all but the last cluster."""
    last = len(groups)-1
    proofs = 0
    for i, j in combinations(range(last), 2):
        p, q = groups[i], groups[j]
        for x, y in product(p[1:-1], q[1:-1]):
            radon_inside_two(x, y, p[0], p[-1], q[0], q[-1])
            proofs += 1
    for i in range(last):
        p = groups[i]
        k = int(i == 0)
        for x, y in product(p[1:-1], groups[last]):
            radon_inside_two(x, y, p[0], p[-1], groups[k][0])
            proofs += 1
    return proofs


def interval_pairs(t, count):
    """Split a cyclic segment of count sites into two nonempty linear intervals."""
    for a in range(t):
        b = a+count-1
        if b < t:
            u, v = (a, a), (a+1, b)
        else:
            u, v = (a, t-1), (0, b-t)
        yield u, v
        yield v, u

def verify(M, t, L=2**20):
    require(M >= 3 and t >= 3, "at least three groups and three sites per group")
    K = 16*M
    groups = [cluster(i, t, K, L) for i in range(M)]
    points = [p for g in groups for p in g]
    n = M*t
    require(len(set(points)) == n, "duplicate sites")
    # Local balls give the extra selection at threshold t.
    for i, p in enumerate(groups):
        center = p[0]
        radius2 = 1+max(dot(sub(q, center), sub(q, center)) for q in p)
        require(trace((1, *center, radius2), points) == tuple(range(i*t, (i+1)*t)),
                "local separation")
    proofs = check_endpoints(groups)
    lower = 0
    for i, j in combinations(range(M), 2):
        for a, b in product(range(t), repeat=2):
            verify_pair(points, t, i, j, (a, a), (b, b), K, L)
            lower += 1
    print(f"N={n}, {M} groups of {t}, singleton omissions={lower}, "
          f"affine obstructions={proofs}, site bits={max(abs(z).bit_length() for p in points for z in p)}")
    # Each threshold gets a regular multiset of exactly r-site witnesses.
    for r in range(t, 2*t-1):
        if r > t:
            counts = [0]*n
            total = 0
            for i, j in combinations(range(M), 2):
                for u, v in interval_pairs(t, 2*t-r):
                    edge = verify_pair(points, t, i, j, u, v, K, L)
                    require(len(edge) == r, "size")
                    for x in edge:
                        counts[x] += 1
                    total += 1
            require(set(counts) == {(M-1)*r}, "irregular dual")
            require(Fraction(total, counts[0]) == Fraction(n, r), "fractional value")
        tau = 2*M-2+int(r == t)
        print(f"  r={r}, tau={tau}, LP={Fraction(n, r)}, gap={Fraction(tau*r, n)}")
    return Fraction((2*M-2)*(2*t-2), n)


if __name__ == "__main__":
    require(verify(11, 6) == Fraction(100, 33) > 3, "66-site example")
    require(verify(21, 5)*Fraction(7, 8) == Fraction(8, 3), "threshold seven")
    require(verify(22, 4) == Fraction(63, 22), "threshold six")
    require(verify(24, 5) == Fraction(46, 15) > 3, "threshold eight")
    require(verify(25, 6) == Fraction(16, 5) > 3, "threshold ten")
    require(verify(25, 7) == Fraction(576, 175) > 3, "threshold twelve")
