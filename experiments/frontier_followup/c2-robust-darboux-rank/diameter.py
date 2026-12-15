"""Rational sample diameter rescaling and distant-anchor checks."""
from fractions import Fraction as Q
from random import Random
from check import sphere, dot, norm2, scale, add


def main():
    north = (0, 0, 0, 1)
    anchor = sphere((Q(1, 2), Q(1, 2), 0))
    assert anchor == (Q(2, 3), Q(2, 3), 0, Q(1, 3))
    assert anchor[1]**2+anchor[2]**2 == (1-anchor[3])**2
    assert norm2(add(north, scale(-1, anchor))) > 1
    assert (Q(1, 2)-Q(1, 64))**2 * 2-Q(1, 64)**2 > Q(1, 4)
    print("horn-torus anchor: exact zero, squared chord 4/3")
    rng = Random(351)
    hits = 0
    for i in range(5, 41):
        # sin(theta/2)=D/2 via a rational half-angle parametrization.
        t = Q(1, 2**i)
        D = 4*t/(1+t*t)
        radius = 2*t/(1-t*t)
        x = sphere((radius, 0, 0))
        z = sphere((radius/D, 0, 0))
        assert norm2(add(x, scale(-1, north))) == D*D
        assert norm2(add(z, scale(-1, north))) >= Q(4, 5)
        for j in range(20):
            p = scale(radius/16, tuple(rng.randrange(-8, 9) for _ in range(3)))
            y, w = sphere(p), sphere(scale(1/D, p))
            a = (Q(1, 2), Q(-1, 4), Q(1, 8))
            b = Q(rng.randrange(-4, 5), 8)
            d = -b - D/8
            def f(site):
                return dot(a, site[:3])+b*site[3]+d
            assert f(north) < 0 < f(x) and norm2(a)+b*b <= 1
            l, r = (b+d)/(2*D), D*(d-b)/2
            assert norm2(a)+(l-r)**2 <= 4
            g = (dot(a, w[:3])+l*(1+w[3])+r*(1-w[3]))/2
            factor = (1+norm2(p))/(2*D*(1+norm2(p)/D**2))
            assert g == factor*f(y) and factor >= 1/(4*D) > 1
            hits += 1
    print("diameters:", 36, "margin identities:", hits)


if __name__ == "__main__":
    main()
