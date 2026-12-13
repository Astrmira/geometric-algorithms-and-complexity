"""Rational bounds for the three-dimensional halfspace net in note 115."""
from fractions import Fraction as Q
from functools import lru_cache
from math import ceil, factorial

from verify_anchor_moments import primitives

C, D = Q(32, 5), Q(38, 5)
N = 6400
PREC = 10**24
MIX = [(25, (393, 874, 1259, 1565, 1808, 2000, 2101)),
       (31, (75, 4262, 4374, 1290)), (34, (4133, 5867))]


def weights(j):
    a, w = MIX[j]
    for i, m in enumerate(w, a):
        yield i, Q(m * 40, sum(w) * (40-i))


@lru_cache(None)
def jets(j, y):
    # Only the middle region needs the primitive of the tent functions.
    if y >= 1:
        return 0, sum(w for _, w in weights(j)), sum(Q(i, 40)*w for i, w in weights(j))
    return tuple(sum(w*x for x, (_, w) in zip(row, weights(j)))
                 for row in zip(*(primitives(40, i, y) for i, _ in weights(j))))


def exp_grid(z):
    # Outward bounds for exp(-z*i/N). Alternating series at the tiny step.
    step = z / N
    assert 0 < step < 1
    hi = sum((-step)**k / factorial(k) for k in range(5))
    lo = hi - step**5 / factorial(5)
    a = b = PREC
    for _ in range(5 * N + 1):
        yield Q(a, PREC), Q(b, PREC)
        a = a * lo.numerator // lo.denominator
        b = -((-b * hi.numerator) // hi.denominator)


def interval(i, ec, ed):
    x, y = Q(i, N), Q(i+1, N)
    bound = C**3 * (1+C*x) * ec[1] / 4
    if y <= Q(24, 40):
        return bound

    def tail(t, decay, a, b):
        return decay * ((t/x + 1/x**2) * a + (t*t/x + 2*t/x**2 + 2/x**3) * b)

    for j in range(3):
        f, mass, moment = jets(j, y)
        a = y * max(f, jets(j, x)[0]) + 2 * mass
        b = 2*y*mass - moment
        if j == 0:
            bound += C/4 * ec[1] * (C*a+C*C*b)
        elif j == 1:
            bound += tail(C, ec[1], a, b) - tail(D, ed[0], a, b)
        else:
            bound += tail(D, ed[1], a, b)
    return bound


def ghost():
    total = 0
    for j, t in enumerate((C, C, D)):
        for i, w in weights(j):
            x = Q(i-1, 40)
            decay = 1 / sum((t*x)**k / factorial(k) for k in range(32))
            h = w * decay * (x + 2/t) * 2/t
            total += h * (C/4 if j == 0 else 1/x)
    assert total < Q(1, 20)
    return total


def main():
    assert N % 40 == 0
    cap = 10**12
    u = [ceil(cap * interval(i, ec, ed))
         for i, (ec, ed) in enumerate(zip(exp_grid(C), exp_grid(D))) if i < 5*N]
    for i in range(len(u)-2, -1, -1):
        u[i] = max(u[i], u[i+1])
    r = Q(60, 49)
    extra = Q(u[int(N*r)], cap) * r**3 * 2/3
    first = Q(sum((2*i+1)*v for i, v in enumerate(u)), 2*cap*N*N)
    first += Q(u[-1], cap) * Q(26, 25)  # integral of y exp(-5(y-5)) from 5
    second = Q(sum((3*i*i+3*i+1)*v for i, v in enumerate(u[:int(N*r)])),
               3*cap*N**3)
    assert first < Q(599, 100) and second > Q(287, 100)
    assert extra < Q(76, 100)
    assert Q(287, 100) > 2 + Q(1, 20) + Q(76, 100)
    for name, val in zip(("first", "second", "reflected", "ghost"),
                         (first, second, extra, ghost())):
        print(name, val.numerator * 10**6 // val.denominator, "/ 10^6 (floor)")


if __name__ == "__main__":
    main()
