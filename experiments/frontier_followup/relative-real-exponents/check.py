"""Finite exact checks only. No packages or random seed required."""
from fractions import Fraction as F
from itertools import combinations, product


def bits(labels):
    return sum(1 << i for i in labels)


def witness_patch():
    # q=floor(4^(3/2)); a=5/4, b=1/4. A deterministic pair pattern.
    q = 8
    H = [bits({i, (i + 1 + (i % 3)) % q}) for i in range(q)]
    G = [[F((row >> j) & 1) - F(row.bit_count(), q) for j in range(q)]
         for row in H]
    assert all(not sum(row) for row in G)
    Q = [[sum(x * y for x, y in zip(row, col)) / q for col in G] for row in G]
    trace = sum(Q[i][i] for i in range(q))
    trace2 = sum(x*x for row in Q for x in row)
    fourth = sum(sum(x*x for x in col)**2 for col in zip(*G)) / q
    assert trace == F(3, 2)
    print(f"patch q={q}: trQ={trace}, trQ^2={trace2}, fourth={fourth}")

    # Test the hereditary constant exactly by comparing fourth powers.
    def max_ratio(rows, n):
        worst = F(0)
        for y in range(1, 1 << n):
            m = y.bit_count()
            sizes = [t.bit_count() for t in {r & y for r in rows}]
            for k in range(1, m + 1):
                count = sum(s <= k for s in sizes)
                worst = max(worst, F(count**4, m**5 * k))
        return worst

    rows = [(1 << q) - 1] + [((1 << q) - 1) ^ row for row in H]
    local = max_ratio(rows, q)
    clone = list(range(q)) + [3, 1, 4, 4]
    A = [bits(j for j, src in enumerate(clone) if row >> src & 1)
         for row in rows]
    cloned = max_ratio(A, len(clone))
    assert local == cloned
    print(f"max trace ratio^4: local={local}, clones={cloned}, "
          f"restrictions={(1 << q) + (1 << len(clone)) - 2}")

    # Check (3) for every outer-mask pattern on these cloned labels.
    for mask in range(1 << len(clone)):
        for i in range(q):
            rho = F(H[i].bit_count(), q)
            for j, src in enumerate(clone):
                member = (mask >> j) & 1
                assert (1 - rho)*member - ((mask & A[i+1]) >> j & 1) == G[i][src]*member
    print(f"combined identities checked={(1 << len(clone))*q*len(clone)}")


def feasible(rows, support, n, p, delta):
    """Exact feasibility by vertex enumeration. Skip dependent columns."""
    intervals = []
    for row in rows:
        f = F(row.bit_count(), n)
        eps = delta * max(f, p)
        intervals.append((f - eps, f + eps))
    r = len(support)
    mat = [[F((row >> j) & 1) for j in support] for row in rows]
    for pivots in combinations(range(len(mat)), r):
        for sides in product((0, 1), repeat=r):
            aug = [mat[i] + [intervals[i][s]] for i, s in zip(pivots, sides)]
            for c in range(r):
                j = next((j for j in range(c, r) if aug[j][c]), None)
                if j is None:
                    break
                aug[j], aug[c] = aug[c], aug[j]
                aug[c] = [x / aug[c][c] for x in aug[c]]
                for h in range(r):
                    if c != h:
                        aug[h] = [x-aug[h][c]*y for x, y in zip(aug[h], aug[c])]
            else:
                w = [row[-1] for row in aug]
                if all(lo <= sum(x*y for x, y in zip(row, w)) <= hi
                       for row, (lo, hi) in zip(mat, intervals)):
                    return True
    return False


def signed_test():
    # Fano lines: every nonempty signed support of size <=2 misses a line.
    n = 7
    rows = [bits((i, (i+1) % n, (i+3) % n)) for i in range(n)]
    assert all(
        len([row for row in rows if row >> i & 1 and row >> j & 1]) == 1
        for i, j in combinations(range(n), 2))
    p = F(3, 7)
    counts = []
    for r in range(4):
        counts.append(sum(feasible(rows, s, n, p, F(1, 2))
                          for s in combinations(range(n), r)))
    # At delta=1/2 support on a line with all weights 3/14 suffices.
    assert counts == [0, 0, 0, 7]
    assert feasible(rows, (), n, p, F(1))
    print(f"Fano signed feasible supports sizes 0..3 at delta=1/2: {counts}; "
          "delta=1 permits zero")


if __name__ == "__main__":
    witness_patch()
    signed_test()
