"""Independent finite checks for the alternate arguments in note 131."""

from collections import Counter
from functools import lru_cache
from itertools import combinations, product


def ordered_pairs():
    # Delete positions absent from both sets. An ABAB-free exclusive word
    # has at most three runs. Insert all shared positions in all possible ways.
    cases = shared_cores = nonnested = 0
    for s in (1, 2):
        for na, nb in product((6*s+1, 8*s+1), repeat=2):
            for overlap in range(s+1):
                n = na+nb-overlap
                for common in combinations(range(n), overlap):
                    free = [j for j in range(n) if j not in common]
                    # A B A, including zero-length first/last runs. Interchange
                    # the two labels for the reverse pattern by symmetry.
                    for split in range(na-overlap+1):
                        end = split+nb-overlap
                        a = sorted([*free[:split], *common, *free[end:]])
                        b = sorted([*common, *free[split:end]])
                        i = set(range(a[s], a[-s-1]+1))
                        j = set(range(b[s], b[-s-1]+1))
                        x, y = (set(t) & i & j for t in (a, b))
                        assert x <= y or y <= x
                        hits = set(a[2*s:-2*s]).intersection(b[2*s:-2*s])
                        nested = i <= j or j <= i
                        if hits:
                            assert nested
                            shared_cores += 1
                        if i & j and not nested:
                            nonnested += 1
                        cases += 1
    assert shared_cores and nonnested
    print(f"Ordered pairs: {cases}, common cores: {shared_cores}, "
          f"overlapping nonnested intervals: {nonnested}")


def weighted_graph():
    # Distinct pairs of 6 sites have symmetric difference at least 2.
    # They meet the separation hypothesis of the projection argument alone.
    n, k, s = 6, 2, 5
    family = list(combinations(range(n), k))
    total = prefix_deficit = 0
    for sample in product(range(n), repeat=s):
        weights = Counter(sum(1 << j for j, site in enumerate(sample) if site in row)
                          for row in family)
        edges = sum(min(weights[x], weights[y]) for x, y in combinations(weights, 2)
                    if (x ^ y).bit_count() == 1)
        # VC dimension two. Repetitions remain distinct *positions*.
        assert edges <= 2 * len(family)
        total += edges
        prefix_deficit += len(family) - len({x >> 1 for x in weights})
    assert 2*n*total >= s*k*prefix_deficit > 0
    print(f"Weighted graph: {n**s} lists, "
          f"{2*n*total} >= {s*k*prefix_deficit}")


def cover_by_coordinates(d):
    # Build tests solely from coordinates. Minimize the cover of the strictly
    # deep grid points by branching on one unmet demand, without path routing.
    n = 2**d
    axis = [0]
    for _ in range(d):
        axis = [8*x+b for x in axis for b in (0, 1)]
    ellipses = [(axis[u], axis[v], 64**i, 64**(d-i))
                for i in range(d+1) for u in range(0, n, 2**(i+1))
                for v in range(0, n, 2**(d-i+1))]
    size = len(ellipses)
    rows = set()
    for x, y in product(axis, repeat=2):
        labels = []
        for j, (h, t, a, b) in enumerate(ellipses):
            val = 4*b*(x-h)**2+4*a*(y-t)**2-a*b
            assert val != 0
            if val < 0:
                labels.append(j)
        if len(labels)*n > size:
            rows.add(frozenset(labels))
    minimal = [r for r in rows if not any(z < r for z in rows)]
    masks = [sum(1 << i for i, row in enumerate(minimal) if j in row)
             for j in range(size)]

    @lru_cache(None)
    def optimum(remaining):
        if not remaining:
            return 0
        i = (remaining & -remaining).bit_length()-1
        return 1 + min(optimum(remaining & ~masks[j]) for j in minimal[i])

    result = optimum((1 << len(minimal))-1)
    assert 2*result >= size
    print(f"Grid n={n}, labels={size}, minimal demands={len(minimal)}, optimum={result}")


if __name__ == "__main__":
    ordered_pairs()
    weighted_graph()
    for depth in (1, 2, 3, 4):
        cover_by_coordinates(depth)
