"""Integer circumsphere checks for the first-split construction.

Use smaller scale ratios than in its uniform bounds. No limiting signs
or floating point operations enter the emptiness test. No dependencies
outside the Python standard library are required.
"""

from fractions import Fraction as Q
from itertools import combinations, product
from math import gcd, lcm

def require(condition, message):
    if not condition:
        raise ValueError(message)


def dot(a, b):
    return sum(x*y for x, y in zip(a, b, strict=True))


def add(a, b):
    return tuple(x+y for x, y in zip(a, b, strict=True))


def times(s, v):
    return tuple(s*x for x in v)


def minus(a, b):
    return add(a, times(-1, b))


def cross(u, v):
    a, b, c = u
    x, y, z = v
    return b*z-c*y, c*x-a*z, a*y-b*x


def levels(k):
    return [(a, h) for h in range(k, 1, -1) for a in range(h-1, 0, -1)]


def sites(k, m, word, scale_bits):
    # Twin linear and quadratic columns, with different powers of Q_h.
    scale = lambda b: 2**(20*(k-b))
    x, f, v = Q(0), (Q(0), Q(0)), (Q(0), Q(0))
    t = Q(1)
    for (a, h), d in zip(levels(k), word, strict=True):
        q = Q(scale(h)*(h-a)**2, 16*k*k)
        u = 1+Q(d, m*2**12)
        cubic = (2*u**3/(3*q), u**4/(6*q*q))
        tangent = (2*u**2/q, 2*u**3/(3*q*q))
        x = x+t*u
        f = add(add(f, times(t*u, v)), times(t*t, cubic))
        v = add(v, times(t, tangent))
        t /= 2**scale_bits

    small = t*t
    for b in range(1, k+1):
        rb = (Q(16*k*k, scale(b)), Q(1, scale(b)**2))
        state = add(add(f, times(small*b, v)), times(small**2, rb))
        yield (word, b), (x+small*b, *times(small**2, state))


def sphere(table, norm, edge):
    p, q, r, s = edge
    u, v, w = (minus(table[i], table[p]) for i in (q, r, s))
    a, b, c = cross(v, w), cross(w, u), cross(u, v)
    d = dot(u, a)
    require(d != 0, "coplanar contacts")
    e = add(times(norm[q]-norm[p], a),
            add(times(norm[r]-norm[p], b), times(norm[s]-norm[p], c)))
    constant = dot(e, table[p])-d*norm[p]
    g = gcd(d, *e, constant)
    g = g if d > 0 else -g
    d, e, constant = d//g, tuple(x//g for x in e), constant//g
    for i, x in table.items():
        power = d*norm[i]-dot(e, x)+constant
        require(power == 0 if i in edge else power > 0, ("power", edge, i))


def verify(k, m, scale_bits=100):
    js = levels(k)
    words = list(product(range(m), repeat=len(js)))
    top = dict(pair for w in words for pair in sites(k, m, w, scale_bits))
    den = lcm(*(x.denominator for point in top.values() for x in point))
    pts = {i: tuple(int(den*x) for x in pt) for i, pt in top.items()}
    require(len(set(pts.values())) == k*len(words), "coincident vertices")
    norm = {i: dot(p, p) for i, p in pts.items()}
    count = 0
    for u, v in combinations(words, 2):
        j = next(i for i in range(len(js)) if u[i] != v[i])
        a, h = js[j]
        sphere(pts, norm, ((u, a), (u, h), (v, a), (v, h)))
        count += 1
    print(f"k={k}, m={m}, {len(pts)} sites, {count} spheres, "
          f"{count*len(pts)} exact powers")


if __name__ == "__main__":
    verify(2, 5)
    verify(3, 2)
    verify(3, 3)
