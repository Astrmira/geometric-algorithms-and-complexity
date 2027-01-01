"""按列或分界线合并变化。只用标准库。"""

from collections import Counter
from itertools import combinations, product
from math import comb
from random import Random
from bin_paths import bins, drop, fixed, lower, table
from level_cost import lattice, local, random_graph
from strong_lace import match
from verify_shortcuts import require


def cover(p, g, f, same=False):
    """每段从零起连续编号。返回能覆盖全部可变位置的一条或两条线。"""
    I = [(i, d) for i, (l, h) in enumerate(zip(lower(p, g), p)) for d in range(f[l] + 1, f[h] + 1)]
    C = sorted({i for i, d in I})
    D = sorted({d for i, d in I})
    size = 1 if same else 2
    if len(C) <= size:
        return "列", C
    if len(D) <= size:
        return "界", D
    if not same:
        for i in C:
            R = {u for j, u in I if i != j}
            if len(R) == 1:
                return "混合", (i, R.pop())
    return None


def solve(p, g, f, same, Q):
    kind, lines = cover(p, g, f, same)
    if kind == "列":
        return fixed(p, g, f, same, Q)
    lo = lower(p, g)
    L = bins(lo, f)
    H = bins(p, f)
    a = len(p)

    def reply(i, B):
        return max(lo[i], Q[i][tuple(sorted(drop(B, i), reverse=True))])

    # 每项是一列的段号，或跨某条分界的前若干列个数。
    if kind == "界":
        blocks = [(None, t, [i for i in range(a) if L[i] < t <= H[i]]) for t in lines]
    else:
        j, t = lines
        G = [i for i in range(a) if i != j and L[i] < t <= H[i]]
        blocks = [(j, None, [j]), (None, t, G)]
        if j > G[0]:
            blocks.reverse()

    def vector(state):
        B = list(L)
        for (j, t, G), k in zip(blocks, state):
            if j is None:
                for i in G[:k]:
                    B[i] += 1
            else:
                B[j] += k
        return tuple(B)

    def respond(d, state):
        j, t, G = blocks[d]
        if j is not None:
            return f[reply(j, vector(state))] - L[j]
        V = state.copy()
        for k in range(len(G), 0, -1):
            V[d] = k
            if f[reply(G[k - 1], vector(V))] >= t:
                return k
        return 0

    j, t, G = blocks[0]
    state = [len(G) if j is None else H[j] - L[j]] + [0] * (len(blocks) - 1)
    while True:
        if len(blocks) > 1:
            state[1] = respond(1, state)
        k = respond(0, state)
        if k == state[0]:
            break
        require(k < state[0])
        state[0] = k
    B = vector(state)
    X = tuple(reply(i, B) for i in range(a))
    require(bins(X, f) == B and tuple(sorted(X, reverse=True)) == X)
    return X


def check(P, R, b, g, f, same):
    H = [i for i, p in enumerate(P) if cover(p, g, f, same)]
    S = [P[i] for i in H]
    if not S:
        return 0, 0
    E = local(S, {(i, j): R[H[i], H[j]] for i, j in combinations(range(len(H)), 2)}, g)
    D, W = table(S, E, g, f, same)
    V = [solve(p, g, f, same, Q) for p, Q in zip(S, D)]
    require(len(V) == len(set(V)))
    for i, X in enumerate(V):
        require(X[0] <= b - g or any(t == i for _, t in W))
    need = max(0, len(S) - comb(len(P[0]) + b - g, len(P[0])))
    require(match(W) >= need)
    return need, sum(
        len([v for v, u in zip(p, lower(p, g)) if f[v] != f[u]]) > (1 if same else 2) for p in S
    )


def responses(rng):
    # 独立构造随列号和段号单调的应答表。只查同段时允许不随段号单调。
    C = Counter()
    for a, b in [(3, 5), (4, 5), (5, 4), (6, 3)]:
        P = lattice(a, b)
        for g in range(1, b + 1):
            for w in product([0, 1], repeat=b):
                f = tuple(sum(w[:i]) for i in range(b + 1))
                targets = lattice(a - 1, f[-1])
                for same in (False, True):
                    T = [p for p in P if cover(p, g, f, same)]
                    for p in rng.sample(T, min(len(T), 25)):
                        m = cover(p, g, f, same)
                        require(
                            match(
                                (i, d)
                                for i, (l, h) in enumerate(zip(lower(p, g), p))
                                for d in range(f[l] + 1, f[h] + 1)
                            )
                            <= 2 - int(same)
                        )
                        Q = [{} for i in p]
                        for v in targets:
                            h = b
                            for i, x in enumerate(p):
                                h = min(h, x, rng.randint(-1, b + 2))
                                Q[i][v] = h
                        if not same:
                            for v in sorted(targets, key=sum):
                                for j, y in enumerate(v):
                                    if y and (j == len(v) - 1 or y > v[j + 1]):
                                        z = v[:j] + (y - 1,) + v[j + 1 :]
                                        for row in Q:
                                            row[v] = min(row[v], row[z])
                        X = solve(p, g, f, same, Q)
                        for i, t in enumerate(X):
                            Z = tuple(sorted(drop(bins(X, f), i), reverse=True))
                            require(t == max(lower(p, g)[i], Q[i][Z]))
                        C[m[0]] += 1
    require(len(C) == 3)
    print("专门构造的联立应答表", dict(C))


def test():
    rng = Random(20270104)
    responses(rng)
    for same in (True, False):
        extra = n = covered = 0
        for a, b in [(3, 4), (4, 4), (4, 5), (5, 3), (6, 3)]:
            for g in range(1, b + 1):
                for density in [100, 70]:
                    P, R = random_graph(a, b, density, rng)
                    for cuts in [(1,), (b,), (1, b), (2, 3), tuple(range(1, b + 1))]:
                        f = tuple(sum(t <= h for t in cuts) for h in range(b + 1))
                        c, e = check(P, R, b, g, f, same)
                        covered += int(c > 0)
                        extra += e
                        n += 1
        require(covered and extra)
        print(
            "同段" if same else "逐项比较", "图组数", n, "非零下界", covered, "新增纳入点次", extra
        )


if __name__ == "__main__":
    test()
