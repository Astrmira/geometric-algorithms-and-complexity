"""Exact primal and dual certificates for the seven-site instance of Section 1."""

from fractions import Fraction
from itertools import combinations, permutations

P = ((-10, -2), (-8, -6), (-7, 5), (1, -1), (8, -1), (8, -4), (9, 0))
V = range(len(P))


def edge(s, u):
    return f"{min(s, u)}{max(s, u)}"


def check():
    dist = [[(x - a)**2 + (y - b)**2 for a, b in P] for x, y in P]
    assert all(len(set(row)) == len(V) for row in dist)
    candidates = {(s, t): {u for u in V if dist[u][t] < dist[s][t]}
                  for s, t in permutations(V, 2)}

    # The integral cover and the disjoint LP requirements have equal size.
    stars = ((1, 2), (0, 3), (0, 3), (0, 4), (3, 5, 6), (1, 4), (4,))
    witnesses = ((1, 2), (0, 5), (0, 3), (1, 4), (3, 5, 6), (1, 4), (4,))
    for s in V:
        chosen = set(stars[s])
        assert len(chosen) == len(witnesses[s])
        assert all(chosen & candidates[s, t] for t in V if t != s)
        for u, v in combinations(witnesses[s], 2):
            assert candidates[s, u].isdisjoint(candidates[s, v])

    rows = {(s, t): frozenset(edge(s, u) for u in r)
            for (s, t), r in candidates.items()}
    forced = {next(iter(r)) for r in rows.values() if len(r) == 1}
    assert forced == {"01", "02", "34", "45", "46"}
    residual = {r for r in rows.values() if r.isdisjoint(forced)}
    minimal = {r for r in residual if not any(q < r for q in residual)}
    pairs = ((1, 5), (3, 1), (3, 2), (2, 3), (5, 1))
    listed = ["13 14 15 16", "03 13", "03 23", "23 24 25 26", "05 15 25 35"]
    assert [rows[a] for a in pairs] == [frozenset(s.split()) for s in listed]
    assert set(rows[a] for a in pairs) == minimal

    # At most two of the five undominated constraints can share an edge.
    edges = {edge(i, j) for i, j in combinations(V, 2)}
    assert all(sum(e in r for r in minimal) <= 2 for e in edges)
    half = {"13", "03", "23", "25", "15"}
    optimum = forced | {"13", "23", "15"}
    cost = {e: int(e in forced) + Fraction(e in half, 2) for e in edges}
    for row in rows.values():
        assert row & optimum and sum(cost[e] for e in row) >= 1
    assert len(optimum) == 8 and sum(cost.values()) == Fraction(15, 2)
    print("All 42 demands verified. Directed optimum 14, undirected optimum 8, LP 15/2.")

    # The example has some repeated lengths on disjoint pairs. Break these
    # without changing any local comparison using the extra coordinate.
    n = len(V)
    b = [2*n*n*i + i*i for i in V]
    lifted = [[(4*n**3)**2 * dist[i][j] + (b[i]-b[j])**2 for j in V] for i in V]
    pairs = list(combinations(V, 2))
    assert len({dist[i][j] for i, j in pairs}) < len(pairs)
    assert len({lifted[i][j] for i, j in pairs}) == len(pairs)
    for (s, t), row in candidates.items():
        assert row == {u for u in V if lifted[u][t] < lifted[s][t]}
    print(f"All {len(pairs)} lifted lengths distinct, every candidate set preserved.")


if __name__ == "__main__":
    check()
