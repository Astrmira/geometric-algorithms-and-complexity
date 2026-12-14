from fractions import Fraction as F
from itertools import combinations
from random import Random

# Finite checks of the threshold conversion, mass identity, and the two bands.
# The probabilistic covering argument in the note is analytic.
rng = Random(19406)
cuts = 0
for _ in range(700):
    m = rng.randrange(1, 9)
    H = rng.randrange(1, m + 1)
    weights = [rng.randrange(1, 31) for _ in range(m)]
    N = sum(weights)
    V = range(m)
    ranges = {tuple(sorted(rng.sample(V, rng.randrange(1, H + 1))))
              for _ in range(1 + 2*m)}
    masses = {r: sum(weights[i] for i in r) for r in ranges}
    integral = F(0)
    for r in range(1, N + 1):
        heavy = {i for i in V if weights[i] >= r}
        middle = {i for i in V if r <= 2*H*weights[i] and i not in heavy}
        target = [s for s in ranges if masses[s] >= r]
        for s in target:
            if heavy.isdisjoint(s):
                assert 2*sum(weights[i] for i in s if i in middle) >= r
        def opt(family, options):
            for k in range(len(options)+1):
                for picked in combinations(options, k):
                    if all(not set(picked).isdisjoint(s) for s in family):
                        return k
            raise AssertionError
        if r in masses.values():
            left = [s for s in target if heavy.isdisjoint(s)]
            assert opt(target, list(V)) <= len(heavy) + opt(left, sorted(middle))
            cuts += 1
        integral += F(len(heavy), N)
    assert integral == 1
print("700 weighted rosters;", cuts, "exact hitting-threshold checks")
