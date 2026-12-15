"""Exact finite controls for primal-segments.md, standard library, Python 3.9+."""
from fractions import Fraction as Q
from itertools import combinations, product


def value(s, weights):
    return sum(a*b for a, b in zip(s, weights))


def averages():
    # Scale weights by 2b, hence capacities 1. A linear optimum
    # places weight 1 on the 2b highest scores of the competitor.
    tests = 0
    for b in (1, 2, 3):
        n = 3*b+1
        # Inputs sorted from deepest hit through shallowest.
        for h in (1, 3, 10**16):
            hit = tuple(h**(n-1-i) for i in range(n))
            miss = tuple(-j-1 for j in range(2*b))
            scores = hit+miss
            # Competitor uses at most b common labels, with cap 1.
            rival = max(sum(hit[i] for i in shared)+sum(miss[:2*b-k])
                        for k in range(b+1) for shared in combinations(range(n), k))
            for left in combinations(range(b, n), b):
                right = tuple(range(n-b, n))
                for q in (Q(0), Q(1, 13), Q(1, 2), Q(1)):
                    mu = tuple(int(i < b)+q*int(i in left)+(1-q)*int(i in right)
                               for i in range(len(scores)))
                    assert max(mu) <= 1 and sum(mu) == 2*b
                    assert value(scores, mu) >= rival+2*b
                    tests += 1
            if h > 1:
                # Unrestricted weights on optional hits lose to
                # even one common deep label plus 2b-1 misses.
                assert sum(hit[-2*b:]) < hit[0]+sum(miss[:2*b-1])
    print(f"saturated averages: {tests} PASS; unsaturated alternatives fail")


def root_interval(a):
    from math import isqrt
    assert a > 0
    d = 2**150
    m = isqrt(a.numerator*d*d//a.denominator)
    return Q(m, d), Q(m+1, d)


def qnorm(p):
    return sum(x*x for x in p)


def sub(p, q):
    return tuple(x-y for x, y in zip(p, q))


def cap(r, w, v):
    return root_interval(r*r-qnorm(sub(w, v)))


def pull():
    tests = 0
    for i, k, j, shift, rot in product((3, 15, 29), (3, 16, 27),
                                      (1, 2, 5), (-1, 1), (1, -1)):
        A, D = Q(1, 2**i), Q(1, 2**k)
        B, r0 = A/8, Q(5, 4)
        r = r0+B/j
        w = (A/2048, shift*A/1024)
        v = (rot*D/1024, D/2048)
        a = (-D/1536, -rot*D/2048)
        lam = r0/r
        w1 = tuple(lam*x+(1-lam)*y for x, y in zip(w, v))
        assert qnorm(w1) < (A/64)**2
        win, miss = cap(r, w, v), cap(r, w, a)
        win1, miss1 = cap(r0, w1, v), cap(r0, w1, a)
        assert win1[0]-miss1[1] > win[1]-miss[0]
        tests += 1

    # A hit off the axis loses to a central competitor if we
    # reduce r without changing the horizontal coordinate.
    o, v, r = (Q(0), Q(0)), (Q(1, 1024), Q(0)), Q(3, 2)
    r0 = r-Q(1, 128)
    raw = cap(r, o, v)
    small = cap(r0, o, v)
    h = (r-raw[0]+r0-small[1])/2
    assert h+raw[0] > r and h+small[1] < r0
    print(f"radial pulls: {tests} strict improvements PASS; fixed center loses")


def quantiles():
    # Exact ordering argument in the two coordinates; the inverse
    # Lipschitz step is the Hessian inequality in the proof.
    tests = 0
    for b, a, c in product((1, 2, 5), range(1, 12), range(1, 8)):
        m = 20*b
        pts = [(i*a % (23*b), i*c % (29*b)) for i in range(m)]
        sigma = Q(b, 2)
        # No sigma disk contains m-15b optional labels: the first
        # coordinate alone verifies a stronger condition here.
        if max(sum(x<=u<=x+2*sigma for u, _ in pts) for x, _ in pts) >= m-15*b:
            continue
        spans = []
        for row in zip(*pts):
            vals = sorted(row)
            spans.append(Q(sum(vals[-b:])-sum(vals[:b]), b))
        assert max(spans) >= sigma/2
        tests += 1
    assert tests > 150
    print(f"two-coordinate quantiles: {tests} PASS")


def exponents():
    for a, e, x, L in ((4, 16, 10, 4), (9, 22, 16, 6)):
        # D=1, A=R^(-a/10), eta=R^(-e/10), B=R^(-x/10).
        h, j, w = Q(e-a, 10), Q(e-2*a, 10), Q(e-x, 10)
        u = max(j, w)
        power = (h+max(u, w+u/L))/2
        assert power == 1
        print(f"H,J,W powers = {h},{j},{w}; L={L}; upper numerator power {power}")


if __name__ == "__main__":
    averages()
    pull()
    quantiles()
    exponents()
