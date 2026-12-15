"""Exact checks for the seven-equation mean transfer."""
from fractions import Fraction as Q
from itertools import product
from math import isqrt


def allocation():
    tests = 0
    for base in [2, 3, 4, 5]:
        for parts in range(1, 17):
            shares = [Q(1, base**j) for j in range(parts)]
            B = sum(shares)
            for r in (2, 5, 33, 101):
                # p_l = shares_l^2; normalization cancels from threshold fractions.
                mass = sum(s*s for s in shares)
                weights = [s / B for s in shares]
                scale = [(r*s*s/mass)/w for s, w in zip(shares, weights)]
                assert sum(weights) == 1
                assert sum(scale) == r*B*B/mass
                assert B*B <= parts*mass
                tests += 1
    return tests


def translation():
    count = 0
    for p, q, k, a, b, z in product(range(-8, 9), range(-8, 9),
                                    range(1, 5), range(-2, 3), range(-2, 3), range(-3, 4)):
        norm = isqrt(p*p + q*q)
        if not norm or norm**2 != p*p + q*q:
            continue
        t = Q(z, 5)
        rhs = a + b*t**3
        y0, z0 = rhs*p/(norm**2), rhs*q/(norm**2)
        displacement = Q(k, 17)
        y, w = y0 - q*t + displacement*p/norm, z0 + p*t + displacement*q/norm
        assert p*y + q*w == rhs + displacement*norm
        assert (y-y0+q*t)**2 + (w-z0-p*t)**2 == displacement**2
        count += 1
    return count


if __name__ == '__main__':
    print('exact threshold allocations:', allocation())
    print('known-direction translated lines:', translation())
