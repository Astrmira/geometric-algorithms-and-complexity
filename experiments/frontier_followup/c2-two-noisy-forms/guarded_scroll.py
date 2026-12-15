"""Exact finite checks for guarded-scroll.md. Python 3.10+, no dependencies."""
from fractions import Fraction as Q
from itertools import combinations, product


def sgn(x):
    return (x > 0) - (x < 0)


def alternation(a, b):
    """Longest alternating subsequence on the two private differences."""
    word = []
    while diff := a ^ b:
        bit = diff & -diff
        symbol = bool(a & bit)
        if not word or word[-1] != symbol:
            word.append(symbol)
        a &= ~bit
        b &= ~bit
    return len(word)


def obstruction():
    # Subgraphs with positive denominator to the right of the poles.
    def f(x):
        return x - 8 + 24 / x

    def g(x):
        return 6 / (x - 1)

    a = b = 0
    for i in range(5):
        x = Q(2 * i + 1, 2)
        y = -13 if i == 0 else (f(x) + g(x)) / 2
        assert x * (x - 1) * (f(x) - g(x)) == (x - 2) * (x - 3) * (x - 4)
        if x * (y - f(x)) < 0:
            a |= 1 << i
        if (x - 1) * (y - g(x)) < 0:
            b |= 1 << i
    assert (a, b) == (21, 10)
    assert alternation(a, b) == 5
    # A guard at x=5/4, y=100 misses both; clipping there leaves four alternations.
    assert max(f(Q(5,4)), g(Q(5,4))) < 100
    assert alternation(a & ~1, b) == 4
    # Any guard between poles kills at least one range, for ANY guard height.
    for i in range(1, 100):
        x = Q(i, 100)
        assert f(x) > g(x)
    print("unguarded witness: 10101 vs 01010; clipped length 4; 99 between-pole comparisons")


def finite_guard_test():
    # Sweep all scores on a coefficient grid against several point clouds.
    # Check *piece* exclusives after clipping, not just the full negatives.
    n = 47
    pairs = ranges = pieces = heavy = survivors = 0
    longest = 0
    for seed in range(9):
        points = [(i - n // 2, (5000 if seed >= 5 and (i+1)%6==0 else ((seed+1)*i**3 + 73*i + 23*seed) % 79 - 39))
                  for i in range(n)]
        tests = []
        for q2, q1, q0, pole, sign in product(
                (-2, -1, 0, 2), (-21, 0, 21), (-90, 0, 90), range(-25, 26), (-1, 1)):
            # Score 4*(q2*t*t+q1*t+q0) + 1 + sign*(4*t-4*pole-2)*y
            trace = 0
            for i, (t, y) in enumerate(points):
                p = 4 * (q2*t*t+q1*t+q0) + 1 + sign*(4*t-4*pole-2)*y
                assert p != 0
                if p < 0:
                    trace |= 1 << i
            tests.append((sign, pole, trace))
        ranges += len(tests)
        for k in (12, 21, 28):
            step = (k + 3) // 4
            guards = list(range(step-1, n, step))
            guardmask = sum(1 << j for j in guards)
            families = {(s, d): set() for s, d in product((-1, 1), repeat=2)}
            for sign, pole, trace in tests:
                if trace.bit_count() >= k:
                    heavy += 1
                if trace & guardmask:
                    continue
                cut = pole + n//2
                after = min((j for j in guards if j > cut), default=n)
                before = max((j for j in guards if j <= cut), default=-1)
                left = trace & ((1 << (before + 1)) - 1)
                right = trace & ~((1 << after) - 1)
                assert left & right == 0
                assert (trace ^ (left | right)).bit_count() < step
                if trace.bit_count() >= k:
                    survivors += 1
                    assert max(left.bit_count(), right.bit_count()) * 8 >= 3*k
                families[sign, -1].add(left)
                families[sign, 1].add(right)
            for family in families.values():
                pieces += len(family)
                for a, b in combinations(family, 2):
                    longest = max(longest, alternation(a, b))
                    assert longest <= 4
                    pairs += 1
    assert 0 < longest <= 4 and survivors > 0
    print(f"guard test: {ranges} scores, {heavy} heavy across layers, {survivors} survive")
    print(f"guard test: {pieces} distinct pieces by class, {pairs} pairs, longest {longest}")


def rational_transfer():
    # Original polynomial is a*t^3+p2*t^2+p1*t+p0; shift both heights
    # and polynomials to make every leading coefficient negative.
    eta = Q(1, 2**21)
    count = hits = 0
    for t0, z0 in product(range(-6, 7), repeat=2):
        t = Q(t0, 2)
        z = z0 - 4 * t**3
        y = t*t + eta*z
        for a0, p2, p1 in product(range(-3, 4), (-1, 2), (-2, 1)):
            p0 = Q(1, 17)
            a = a0 - 4
            old = z - (a*t**3 + p2*t*t + p1*t + p0)
            assert old == z0 - (a0*t**3 + p2*t*t + p1*t + p0) and old
            l0, l1 = 1, -eta*a
            q0, q1, q2 = -eta*p0, -eta*p1, -1-eta*p2
            scroll = q0 + q1*t + q2*t*t + (l0+l1*t)*y
            assert scroll == eta * old - eta**2*a*t*z
            assert sgn(scroll) == sgn(old)
            for sigma in (Q(1, 2**25), Q(1, 2**32)):
                b = sigma*y
                h = -t*b
                q = t*t + b*b + h*h
                H, B, C, D = tuple(x/(1+q) for x in (2*h, 2*b, 1-q, 2*t))
                assert H*H+B*B+C*C+D*D == 1
                assert (1+C)*H + D*B == 0
                G = D*H + (1-C)*B
                assert G == 4*b**3*(1+t*t)/(1+q)**2
                assert abs(G) <= 4000*sigma**3
                P = -l1*H + l0*B + sigma*((q0-q2)*C+q1*D+q0+q2)
                assert l1 + sigma*(q0+q2) > 0
                assert P*(1+q) == 2*sigma*(scroll + q2*(1+t*t)*b*b)
                assert sgn(P) == sgn(old) and abs(P) > sigma*eta/1000
                assert l1*l1 + l0*l0 + sigma**2*((q0-q2)**2+q1*q1) <= 4
                count += 1
                hits += P < 0
    print(f"cubic -> scroll -> F=0: {count} rational signs, {hits} hits, fixed pole excluded")


if __name__ == "__main__":
    obstruction()
    finite_guard_test()
    rational_transfer()
