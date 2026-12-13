"""Rational certificates for the prefix and useful-draw argument (notes 113-114)."""

from fractions import Fraction as F
from math import factorial

from verify_anchor_moments import average, bernstein, ramp, separation

# K: grid, last time, tent mixtures from m-1 to last time, ramp multipliers / 10000
DATA = {
    6: [12, 15, ((7, (7376, 2624)), 8, 8, 8, 8, 8, 8, 8, 8, 8, 8), (0, 0, 0, 0, 0, 8030)],
    7: [12, 16, ((6, (4335, 5665)), 7, 7, 7, 7, 7, 7, 7, 7, 7, 7), (233,)],
    8: [16, 17, ((3, (775, 2620, 3849, 2757)), (6, (4890, 5110)), 7, (7, (4699, 5301)), 8, 8, 8, 8, 8, 8, 8), (2243, 6497, 4975)],
    9: [20, 18, ((5, (1100, 3125, 4461, 1314)), 8, (8, (1678, 8322)), 9, 9, 9, 9, 9, 9, 9, 9), (3924, 8694, 11744, 12646, 6862, 0, 0, 0, 0, 11159)],
    10: [24, 21, ((6, (888, 2946, 4340, 1826)), 9, (9, (376, 9624)), 10, 10, 10, 10, 10, 10, 10, 10, 10, 10), (5227, 12163, 15931, 17519, 17317, 10307, 0, 0, 0, 0, 25432, 5177)],
    11: [32, 24, ((8, (792, 2293, 3232, 3683)), (11, (885, 9115)), (12, (9231, 769)), 13, 13, 13, 13, 13, 13, 13, 13, 13, 13, 13, 13), (5271, 13088, 17340, 19950, 20441, 19965, 18722, 9593, 0, 0, 0, 0, 0, 33352, 10765, 3442)],
    12: [72, 32, ((18, (212, 798, 1248, 1611, 1893, 2121, 2117)), (24, (625, 9375)), (25, (1691, 8309)), (26, (9467, 533)), 27, 27, 27, 27, 27, 27, 27, 27, 28, 28, 28, 28, 28, 28, 28, 28, 28), (3039, 7961, 11771, 14650, 16720, 18126, 18961, 19336, 19301, 18999, 18459, 17733, 16870, 15910, 14888, 13830, 12761, 7862, 0, 0, 0, 0, 0, 0, 0, 0, 0, 33119, 11339, 8489, 6732, 5209, 3870, 2668, 1563, 515)],
}


def certificate(k, x):
    n, last, tests, weights = DATA[k]
    m = k + int(k == 12)
    q = F(49, 10 * k)
    assert len(tests) == last - m + 2
    assert len(weights) <= n // 2 and min(weights) >= 0

    def hull(t):
        return t * separation(t - 1, 1, x)

    y = ((4-m)*hull(m) + m*hull(m-1))/4 - k
    for t, item in enumerate(tests, m - 1):
        j, ws = (item, (1,)) if isinstance(item, int) else item
        # The older ratio has q*(q-v) in the denominator.
        cap_union = q * average(t, n, j, ws, x, q)
        cost = F(m, 4) if t == m-1 else k/q if t == last else 1
        y += cost * cap_union
    return y + sum(w * ramp(n, j, x) for j, w in enumerate(weights) if w) / 10000


def check():
    for k, (n, last, _, _) in DATA.items():
        degree = last + 1
        top = F(-1000)
        for j in range(n // 2):
            values = [certificate(k, F(j*degree + i, n*degree)) for i in range(degree+1)]
            top = max(top, max(bernstein(values)))
        ceiling = -((-top*10**6) // 1)
        print(k, degree, n//2, ceiling)
        assert top < 0


def disks():
    def exp_upper_neg(x):
        return 1/sum(x**i / factorial(i) for i in range(25))
    c, a, s = map(F, ("6.33", "1.46", "1.36"))
    z, t = c-a, c-s
    m = c*(2*z*z+5*z+6)*exp_upper_neg(z)/(4*a)+(2*t*t+9*t+15)*exp_upper_neg(t)/s
    assert (c-1-a)**2 >= F("2.8") * (c-1) and a >= s
    assert m < F("1.2042") and exp_upper_neg(F("1.4")) < F(1, 4)
    for w in (0, 1):
        assert 3*(c+w)/4 + m*(1+w/c)*exp_upper_neg(F("1.4")*w) < F("5.952")


if __name__ == "__main__":
    disks()
    check()
