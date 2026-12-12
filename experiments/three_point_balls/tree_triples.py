"""Strict three-point ball traces on a 3-ary or 5-ary tree (note 60).

Use rational formulas only to create the points and the test balls. Every
containment check on the final sample is an integer squared-distance test.
"""

from fractions import Fraction as Q
from functools import cache
from itertools import combinations, product
from math import floor, lcm

from lower import dot, require, trace


R = 1 << 12


def digit_scale(level):
    return Q(1, R**(level*(level+1)//2))


def abscissa(a, p):
    if a <= 0:
        return int(a == 0)
    level = (a-1)//p+1
    return R**(a+level*(level+1))


@cache
def parameter(word):
    return sum(z*digit_scale(a) for a, z in enumerate(word, 1))


def target(word, h, p):
    """First leaf of the sibling subtree assigned to slot h."""
    r, offset = divmod(h-1, p)
    return word[:r]+((word[r]+offset+1) % (2*p+1),)+(0,)*(len(word)-1-r)


def curve(u):
    return u, u*u, u**3


def tangent(u):
    return 1, 2*u, 3*u**2


def site(word, h, p, T):
    u = parameter(word)
    o, t = curve(u), tangent(u)
    v = (0, 0, 0)
    if h > 0:
        z = curve(parameter(target(word, h, p)))
        g = tuple(a-b for a, b in zip(z, o))
        v = tuple(Q(dot(t, t)*r, dot(g, g)) for r in g)
    shift = Q(abscissa(h, p), T**10)
    return tuple(floor(T**24*(x+shift*y+shift**2*r))
                 for x, y, r in zip(o, t, v))


def slope(word, h, other, p):
    i, j = parameter(word), parameter(other)
    u = dot(tangent(i), tangent(i))
    if h == 0:
        return u
    z = parameter(target(word, h, p))
    a = (z-j)**2*(z*z+2*(i+j)*z+1+3*(i+j)**2-2*i*j)
    return abscissa(h, p)*u*a / (1+(z+i)**2+(z*z+z*i+i*i)**2)


def choice(word, level, other, p):
    if level == -1:
        return Q(1, 2), Q(1, 4)
    u = slope(word, level, other, p)
    return 2*u, -3*u*abscissa(level, p)/4


def oriented_pair(x, y, p):
    r = next(r for r, (a, b) in enumerate(zip(x, y)) if a != b)
    gap = (y[r]-x[r]) % (2*p+1)
    if gap <= p:
        return x, y, r*p+gap
    return y, x, r*p+2*p+1-gap


def ball(x, y, first, second, T):
    """The first word has the exceptional slot, the second is the helper."""
    i, j = parameter(x), parameter(y)
    s, p, g = i+j, i*j, j-i
    c = 1+3*s*s-2*p
    q = (p*p*c, -2*s*p*c+2*s*p*p, (s*s+2*p)*c-4*s*s*p+p*p-1,
         -2*s*c+2*s*(s*s+2*p)-2*s*p)
    f, U = first
    m, V = second
    h, w = -(f+m)/(g*g), (f*j+m*i)/(g*g)
    H = (p*w, p*h-s*w, w-s*h, h)
    J = ((i*V-j*U)/g, (U-V)/g, 0, 0)
    delta = Q(1, T**10)
    F = tuple(q[i]+delta*H[i]+delta**2*J[i] for i in range(4))
    M = T**24
    den = lcm(*(z.denominator for z in F))
    v = tuple(-int(z*den)*M for z in F[1:])
    return 2*den, *v, dot(v, v)-4*den*int(F[0]*den)*M**2


def potential(q, k):
    """Optimize Phi(U)+t*|U| by support of the occupied children."""
    p = (q-1)//2
    F = [1+t for t in range(p*k+1)]
    choices = []
    for mask in range(1, 1 << q):
        choices.append([sum(not mask >> ((a+b) % q) & 1 for b in range(1, p+1))
                        for a in range(q) if mask >> a & 1])
    for r in range(k):
        F = [max(sum(F[t+e] for e in es) for es in choices)
             for t in range(len(F)-p)]
    return F[0]


def verify(q, k):
    p = (q-1)//2
    leaves = list(product(range(q), repeat=k))
    T = abscissa(p*k, p)
    labels = range(-1, p*k+1)
    indices = [(x, a) for x in leaves for a in labels]
    sites = [site(x, a, p, T) for x, a in indices]
    lookup = {item: i for i, item in enumerate(indices)}
    require(len(set(sites)) == (p*k+2)*q**k, "duplicate site")
    count = 0
    for left, right in combinations(leaves, 2):
        x, y, pivot = oriented_pair(left, right, p)
        for word, other, special in ((x, y, pivot), (y, x, None)):
            previous = slope(word, 0, other, p)
            for h in range(1, p*k+1):
                z = slope(word, h, other, p)
                if h == special:
                    require(0 <= z < Q(1, 4), "wrong exceptional slope")
                else:
                    require(z > 4*previous, "ordinary slopes out of order")
                    previous = z
        first = {a: choice(x, a, y, p) for a in range(-1, pivot)}
        second = {b: choice(y, b, x, p) for b in labels}
        for a, b in product(first, second):
            cert = ball(x, y, first[a], second[b], T)
            expected = tuple(sorted((lookup[x, a], lookup[x, pivot], lookup[y, b])))
            require(trace(cert, sites) == expected, f"wrong trace {x, y, pivot, a, b}")
            count += 1
        cert = ball(x, y, (-1, Q(1, 2)), (slope(y, 0, x, p), Q(1, 2)), T)
        expected = tuple(sorted((lookup[x, -1], lookup[y, -1], lookup[y, 0])))
        require(trace(cert, sites) == expected, f"wrong base trace {x, y}")
        count += 1
    print(f"q={q}, k={k}: {len(sites)} sites, {count} triples, "
          f"{len(sites)*count} integer comparisons, tau >= {len(sites)-potential(q, k)-1}")


if __name__ == "__main__":
    for depth in range(11):
        require(potential(3, depth) == 3**depth, "ternary recurrence")
        require(3*potential(5, depth) == 4*5**depth-2**depth, "quinary recurrence")
    for radix, depth in [(3, 1), (5, 1), (3, 2), (5, 2), (3, 3)]:
        verify(radix, depth)
