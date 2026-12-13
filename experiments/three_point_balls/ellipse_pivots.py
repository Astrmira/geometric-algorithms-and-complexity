"""Checks for 127: exact ellipse inequalities at an arbitrary data pivot."""
from fractions import Fraction as Q
from itertools import product


def dyad(e):
    return Q(2**e) if e >= 0 else Q(1, 2**(-e))


def inside(a, b, radius, d, h):
    # Center (radius,0), left pivot at x=0.
    return ((d-radius)/a)**2 + (h/b)**2 < 1


def gap_larger(lo, hi, target_sq):
    # sqrt(hi) - sqrt(lo) > sqrt(target_sq)
    rem = hi-lo-target_sq
    return rem > 0 and rem*rem > 4*lo*target_sq


def check(a, b, t, k):
    radius = a*(1-t*t)/(1+t*t)
    base = 2*b*t/(1+t*t)
    d0 = a-radius
    d = radius*dyad(-k)
    assert a/2 <= radius < a
    assert (radius/a)**2 + (base/b)**2 == 1
    lo = base**2
    hi = b*b*(1-((radius-d)/a)**2)
    # Unit squared is (2^(xi-H))^2 on the chosen regime.
    unit_sq = b*b*d/a
    if d <= d0:
        unit_sq *= d/d0
    assert gap_larger(lo, hi, unit_sq/256)
    assert not gap_larger(lo, hi, 16*unit_sq)

    # Rational trial heights near the change of regime and near the center.
    # delta is a scale-normalized rational proxy for the true increment.
    delta = (hi-lo)/(2*base + b*dyad(-(k//2)))
    for factor in (Q(1, 128), Q(1, 3), Q(1), Q(2), Q(8)):
        y = base + factor*delta
        assert inside(a, b, radius, d, y) == (hi > y*y)
        if (y-base)**2 <= unit_sq/256:
            assert inside(a, b, radius, d, y)
        if (y-base)**2 >= 16*unit_sq:
            assert not inside(a, b, radius, d, y)
    return int(d <= d0)


if __name__ == "__main__":
    cases = [check(a, b, dyad(-q), k)
             for a, b, q, k in product((Q(3, 5), Q(5), dyad(53)),
                                       (Q(7, 13), dyad(-19)), (1, 5, 31, 257, 1301),
                                       (0, 1, 2, 9, 10, 63, 511, 512, 513, 1024, 4096))]
    print(f"{len(cases)} exact radical bounds ({sum(cases)} linear, "
          f"{len(cases)-sum(cases)} square-root), {len(cases)*5} membership checks")
