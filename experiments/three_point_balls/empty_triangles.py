"""Exposed triangles, note 76. All sphere powers are tested as integers."""

from fractions import Fraction as Q
from itertools import product
from math import floor

from lower import cross, dot, require, sub
from tree_triples import curve, tangent

B = 256


def sites(k, words):
    """Letters -u on the left, v on the right."""
    T = B**(2*((2*k+1)*k+2*k))
    delta, scale = Q(1, T**7), T**16
    centers, slots, points = {}, {}, {}
    for w in words:
        t = Q(1, 128)
        data = {0: (1, t)}
        for h, z in enumerate(w, 1):
            gap = Q(1, B**((2*k+1)*h+abs(z)))
            if z < 0:
                data[h] = (B**(2*h)/gap**2, t)
            t += gap*(-1 if z < 0 else 8)
        centers[w], slots[w] = t, data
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


def check_sphere(points, tri, i, j, slot, delta, scale):
    """Solve for F(X) = |X-A|^2 + b.(X-A) through A,B,C, fixing one derivative."""
    A, P, C = (points[x] for x in tri)
    u, v = sub(P, A), sub(C, A)
    x, p = slot
    slope = dot(tangent(j), tangent(j))
    if tri[2][1]:
        slope *= (x*(p-i)**2*(1+p*p+2*(i+j)*p+3*(i+j)**2-2*i*j)
                  / (1+(p+j)**2+(p*p+p*j+j*j)**2))
    d = j.denominator**2
    w = tuple(int(d*y) for y in tangent(j))
    center = tuple(scale*y for y in curve(j))
    rhs = -2*(d*delta*scale*slope+dot(w, sub(center, A)))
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


def verify(k, words):
    y, slots, points, delta, scale = sites(k, words)
    count = 0
    for w, ids in slots.items():
        for a, h in product(ids, repeat=2):
            if a >= h:
                continue
            target = w[:h-1]+(h-a-w[h-1],)
            for v, labels in slots.items():
                if v[:h] == target:
                    for l in labels:
                        tri = ((w, a), (w, h), (v, l))
                        check_sphere(points, tri, y[w], y[v], labels[l], delta, scale)
                        count += 1
    print(f"k={k}: {len(y)} leaves, {len(points)} points, {count} triangles, "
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
