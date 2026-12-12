"""Exposed triangles, notes 76 and 86. All sphere powers are tested as integers."""

from fractions import Fraction as Q
from itertools import product
from math import floor
from sys import argv

from lower import cross, dot, require, sub
from tree_triples import curve, tangent

B = 256


def sites(k, words):
    """Letters -u on the left, v on the right."""
    T = B**(2*((2*k+1)*k+2*k))
    delta, scale = Q(1, T**7), T**16
    centers, slots = {}, {}
    for w in words:
        t = Q(1, 128)
        data = {0: (1, t)}
        for h, z in enumerate(w, 1):
            gap = Q(1, B**((2*k+1)*h+abs(z)))
            if z < 0:
                data[h] = (B**(2*h)/gap**2, t)
            t += gap*(-1 if z < 0 else 8)
        centers[w], slots[w] = t, data
    return make_points(centers, slots, delta, scale)


def regular_sites(k, words):
    """Equally spaced siblings. The ideal square roots of the slopes
    are 2k+2t, with target between those at t=a and t=a+1.
    """
    base = 2**((4096*k*k).bit_length())
    T = base**(2*k+2)
    centers, slots = {}, {}
    for w in words:
        t = sum(Q(z, base**h) for h, z in enumerate(w, 1))
        data = {0: ((2*k)**2, t)}
        for h, z in enumerate(w, 1):
            if z < k:
                data[h] = (base**(2*h), t+Q(2*k+2*h, base**h))
        centers[w], slots[w] = t, data
    return make_points(centers, slots, Q(1, T**7), T**16)


def make_points(centers, slots, delta, scale):
    points = {}
    for w, data in slots.items():
        t = centers[w]
        o, u = curve(t), tangent(t)
        for h, (x, p) in data.items():
            v = (0, 0, 0)
            if h:
                r = sub(curve(p), o)
                v = tuple(y*dot(u, u)/dot(r, r) for y in r)
            shift = delta*x
            points[w, h] = tuple(floor(scale*(y+shift*l+shift**2*m))
                                 for y, l, m in zip(o, u, v))
    require(len(set(points.values())) == len(points), "collision")
    return centers, slots, points, delta, scale


def check_sphere(points, tri, i, j, slot, delta, scale, factor=2):
    """Solve for F(X) = |X-A|^2 + b.(X-A) through A,B,C, fixing one derivative."""
    A, P, C = (points[x] for x in tri)
    u, v = sub(P, A), sub(C, A)
    x, p = slot
    slope = x*dot(tangent(j), tangent(j))
    if tri[2][1]:
        slope *= ((p-i)**2*(1+p*p+2*(i+j)*p+3*(i+j)**2-2*i*j)
                  / (1+(p+j)**2+(p*p+p*j+j*j)**2))
    d = j.denominator**2
    w = tuple(int(d*y) for y in tangent(j))
    center = tuple(scale*y for y in curve(j))
    rhs = -factor*d*delta*scale*slope-2*dot(w, sub(center, A))
    r, s, t = cross(v, w), cross(w, u), cross(u, v)
    det = dot(t, w)
    require(det != 0, "singular interpolation")
    den = rhs.denominator
    a, b, c = -den*dot(u, u), -den*dot(v, v), rhs.numerator
    lin = tuple(a*g+b*h+c*l for g, h, l in zip(r, s, t))
    for site, X in points.items():
        D = sub(X, A)
        power = den*det*dot(D, D) + dot(lin, D)
        require(power == 0 if site in tri else (power > 0 if det > 0 else power < 0),
                f"{site} against {tri}")


def verify(k, words, regular=False):
    build = regular_sites if regular else sites
    factor = 1+Q(1, 10*k) if regular else 2
    y, slots, points, delta, scale = build(k, words)
    count = 0
    for w, ids in slots.items():
        for a, h in product(ids, repeat=2):
            if a >= h:
                continue
            letter = w[h-1]+2*(h-a)-1 if regular else h-a-w[h-1]
            target = w[:h-1]+(letter,)
            for v, labels in slots.items():
                if v[:h] == target:
                    for l in labels:
                        tri = ((w, a), (w, h), (v, l))
                        check_sphere(points, tri, y[w], y[v], labels[l], delta, scale, factor)
                        count += 1
    print(f"{build.__name__}, k={k}: {len(y)} leaves, {len(points)} points, {count} triangles, "
          f"{count*len(points)} integer powers")


if __name__ == "__main__":
    for k in (1, 2):
        words = [z for z in range(-k, 2*k+1) if z]
        verify(k, product(words, repeat=k))
    k = 4
    path = (-4, -1, -3, -2)
    sample = [path]
    for h, z in enumerate(path, 1):
        for a in range(h):
            sample.append(path[:h-1]+(h-a-z,)+path[h:])
    verify(k, sample)

    for k in (1, 2):
        verify(k, product(range(3*k), repeat=k), regular=True)
    # The complete set of branch pairs in the k=7 sample has over 6M powers.
    for k in ((4, 7) if "--deep" in argv[1:] else (4,)):
        path = tuple((h*3) % k for h in range(k))
        sample = {path}
        for h, z in enumerate(path, 1):
            for a in range(h):
                prefix = path[:h-1]+(z+2*(h-a)-1,)
                for tail in (path[h:], (0,)*(k-h), (3*k-1,)*(k-h)):
                    sample.add(prefix+tail)
        verify(k, sorted(sample), regular=True)
