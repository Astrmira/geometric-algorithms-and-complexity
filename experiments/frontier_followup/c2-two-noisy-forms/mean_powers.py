"""Finite, deterministic checks for mean-powers.md; standard library only."""
from fractions import Fraction as F
from itertools import combinations, product


def dot(x, y):
    return sum(a * b for a, b in zip(x, y))


def minus(x, y):
    return tuple(a - b for a, b in zip(x, y))


def sphere(p):
    r = dot(p, p)
    x = tuple(2 * a / (1 + r) for a in p) + ((1 - r) / (1 + r),)
    assert dot(x, x) == 1
    return x


def mean(labels, points):
    return tuple(sum(points[i][j] for i in labels) / len(labels) for j in range(4))


def supports():
    # Ties and repeated labels, including replacement scores on the margin.
    count = 0
    for scores in product((-3, -1, 1, 3), repeat=6):
        order = sorted(range(6), key=scores.__getitem__, reverse=True)
        for k in range(1, sum(s > 0 for s in scores) + 1):
            best = sum(scores[j] for j in order[:k])
            for subset in combinations(range(6), k):
                loss = best - sum(scores[j] for j in subset)
                missing = sum(scores[j] < 0 for j in subset)
                assert loss >= 2 * missing
                if 2 * loss <= k:
                    assert 4 * missing <= k
                count += 1
    # A large positive mean alone does not force a majority of hits.
    assert sum((9, -1, -1, -1)) > 0
    print("top-k competitors (margin 1):", count)


def transport_and_packing():
    rho = F(1, 64)
    points = [sphere((F(j, 64), F(j % 3 - 1, 256), F((-1)**(j % 2), 256)))
              for j in range(-4, 5)]
    for t, y, z, h in points:
        assert t*t <= rho and y*y + z*z <= rho*rho and h >= F(1, 2)
    axes = [tuple(F(v if j == i else 0) for j in range(4))
            for i in range(4) for v in (-1, 1)]
    axes += [tuple(F(v, 2) for v in signs) for signs in product((-1, 1), repeat=4)]
    n_trans = n_pack = 0
    for k in range(1, len(points)+1):
        means = [mean(C, points) for C in combinations(range(len(points)), k)]
        star = max(means, key=lambda m: m[0])
        for m in means:
            assert abs(m[3]-star[3]) <= F(1, 4)*(star[0]-m[0]) + 2*rho*rho
            n_trans += 1
        pairs = [(u, max(means, key=lambda m: dot(m, u))) for u in axes]
        for (v, x), (w, y) in combinations(pairs, 2):
            d, e = minus(x, y), minus(v, w)
            delta = tuple(a + b for a, b in zip(d, e))
            left, right = dot(v, d), -dot(w, d)
            assert min(left, right) >= 0
            assert dot(delta, delta) == dot(d, d) + dot(e, e) + 2*(left + right)
            assert 2*max(left, right) <= dot(delta, delta)
            n_pack += 1
    print("transport means:", n_trans, "parallel-body pairs:", n_pack)


def slopes_and_powers():
    # Fourth-coordinate factor in (4), summing two dyadic slopes at a time.
    for j in range(50):
        eta_root = F(1, 2**j)
        assert sum(F(1, 2**i) + eta_root for i in range(j+1)) <= 3
    D = F(3, 2)
    count = 0
    for a, q, gap in product((1, 2), (F(1, 10), F(1, 3), F(1), F(2), F(7)),
                             (F(0), F(1, 4), F(3))):
        p = a + gap
        gamma_exponent = 1/(D + p*q)
        result = D * gamma_exponent
        assert result == (1 - gamma_exponent*q*(p-a))*D/(D+a*q)
        assert result == 1-p*q*gamma_exponent
        if q == 2 and not gap:
            assert result == F(3, 3+4*a)
        count += 1
    print("slope sums: 50 power balances:", count)


def diluted_caps():
    # Symbolic padding: all other labels at a common opposite pole.
    pts = [sphere(tuple(F(j, 20) for j in x)) for x in product(range(4), repeat=3)]
    pole = (0, 0, 0, -1)
    gamma = F(1, 1600)
    count = 0
    for u in pts:
        for v in pts + [pole]:
            score = dot(u, v) - (1-gamma)
            if u == v:
                assert score == gamma
            else:
                assert 2-2*dot(u, v) >= 9*gamma and score <= -gamma
            count += 1
    for a in (1, 2):
        N = 40**(3+4*a)
        assert F(len(pts), N) <= gamma**(2*a)
        assert N**3 == (40**3)**(3+4*a)
    print("strict cap scores:", count, "singleton traces:", len(pts),
          "symbolic quadratic-moment paddings: 2")


if __name__ == "__main__":
    supports()
    transport_and_packing()
    slopes_and_powers()
    diluted_caps()
