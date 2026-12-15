"""Verify local numerator models and their anisotropic orders exactly."""
from fractions import Fraction as Q
from itertools import product


def numerator(name, p):
    u, v, w = p
    q = u*u+v*v+w*w
    z = tuple(Q(2*t, 1+q) for t in p)+(Q(1-q, 1+q),)
    assert sum(t*t for t in z) == 1
    a, b, c, t = z
    val, direct = {
        "regular": (b, 2*v*(1+q)),
        "definite": (1-t, 2*q*(1+q)),
        "saddle": (b*b+c*c-a*a, 4*(v*v+w*w-u*u)),
        "cubic": (b*b+c*c+a*(1-t), 4*(v*v+w*w+u*q)),
        "horn": ((b*b+c*c-(1-t)**2)/4, v*v+w*w-q*q),
    }[name]
    out = (1+q)**2*val
    assert out == direct
    return out


def order(values):
    # Degree <=8: constant term and derivatives from Lagrange interpolation.
    co = [Q(0)]*9
    for i, y in enumerate(values):
        f = [y]
        for j in range(9):
            if i == j:
                continue
            g = [Q(0)]*(len(f)+1)
            for k, t in enumerate(f):
                g[k] -= j*t/(i-j)
                g[k+1] += t/(i-j)
            f = g
        co = [u+v for u, v in zip(co, f)]
    return next((k for k, u in enumerate(co) if u), 9)


def main():
    for name, j in [("regular", 2), ("definite", 2), ("saddle", 3),
                    ("cubic", 3), ("horn", 4)]:
        counts = []
        for s, u, v in product((-2, -1, 1, 2), repeat=3):
            vals = []
            for t in range(9):
                if name == "saddle":
                    p = (t*s+t*t*u, t*s-t*t*u, t*t*v)
                else:
                    p = (t*s, t*t*u, t*t*v)
                vals.append(numerator(name, p))
            counts.append(order(vals))
        assert min(counts) == j and max(counts) <= 8
        print(name, "paths", len(counts), "minimum order", min(counts),
              "maximum order", max(counts))


if __name__ == "__main__":
    main()
