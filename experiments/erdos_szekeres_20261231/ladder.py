"""任意长图形的短子图形缺口，以及同一矩形内的两个长图形。"""

from collections import Counter, defaultdict
from itertools import combinations, combinations_with_replacement, product
from functools import cache

from shadow import sub, height_sum, transpose
from verify_shortcuts import require


def trim(A):
    return tuple(h for h in A if h)


def clip(H, w, b):
    return tuple(min(x, b) for x in H[:w])


def starts(T):
    ranges = [range(h - 1, min(g - 1, h) + 1) for g, h in zip(T, T[1:])]
    return [s + (0,) for s in product(*ranges)]


def routes(T, s):
    a, b = len(T), T[0]
    X = [trim(T[:i] + s[i:]) for i in range(a + 1)]
    Y = [trim(tuple(max(x, min(t, y)) for x, y in zip(s, T))) for t in range(b + 1)]
    return X, Y


def cells(P, Q):
    return [
        (i + 1, y) for i, h in enumerate(Q) for y in range((P[i] if i < len(P) else 0) + 1, h + 1)
    ]


def valid_sets(sets, axis):
    return all(sets) and all(
        min(x[axis] for x in S) >= max(y[axis] for y in T) for S, T in zip(sets, sets[1:])
    )


def chain(P, axis, cut=None):
    W = []
    for x, y in zip(P, P[1:]):
        S = cells(x, y)
        if cut and (x, y) in cut:
            require(set(cut[x, y]) <= set(S))
            S = cut[x, y]
        W.append(S)
    require(valid_sets(W, axis))


@cache
def arms(T):
    a, b = len(T), T[0]
    k = a + b - 1
    A = []
    common = None
    for p in starts(T):
        X, Y = routes(T, p)
        require(X[0] == Y[0] and X[-1] == Y[-1] == T)
        W = set(X[:-1] + Y[:-1])
        require(len(W) == k and all(height_sum(w) <= k and sub(w, T) for w in W))
        require(all(sub(x, y) for R in [X, Y] for x, y in zip(R, R[1:])))
        chain(X, 1)
        chain(Y, 0)
        common = W if common is None else common & W
        A.append((X[-3], Y[-3]))
    return A, common


def transition(H, k, C):
    a, b = len(H), H[0]
    i0 = k - b
    for i in range(i0, a + 1):
        h = k - i
        G = clip(H, i, h)
        R = arms(clip(H, i + 1, h))[0] if i < a else []
        D = arms(clip(H, i, h + 1))[0] if i > i0 else []
        for r, c in cells(G, H):
            C["末边"] += 1
            if c <= h:
                require(r > i and R)
                for X, _ in R:
                    require(min(y for x, y in cells(X, G)) >= c)
                continue
            if r <= i:
                require(D)
                for _, Y in D:
                    require(min(x for x, y in cells(Y, G)) >= r)
                continue
            require(R and D)
            require(all(X == Y == (h,) * (i - 1) + (h - 1,) for X, _ in R for _, Y in D))
            C["共用倒数第二条边"] += 1
    C["长图形"] += 1


def bypass(S, T, L):
    # 缺位在按列增加的路径上。先确定较早遇到缺位的一方。
    a, b = len(S), S[0]

    def step(V):
        x, y = routes(V, starts(V)[0])
        require(L in x and L not in y)
        return x.index(L)

    if (step(S), T) > (step(T), S):
        S, T = T, S
    k = step(S)
    z, w = S[k], T[-1]
    require(S[k:] == (z,) * (a - k))
    require(T == S[:k] + (z - 1,) * (a - 1 - k) + (w,) and z > w)
    require(step(T) == a - 1)
    X, Y = routes(S, starts(S)[0])
    A, B = X[k - 1], X[k + 1]
    require(A != T and sub(A, T))
    Z = starts(T)[0]
    R, U = routes(T, Z)

    def inspect(C, D, V, extra, cut=None):
        require(len(C) == a + 1 and len(D) == b + 1)
        require(C[0] == D[0] and C[-1] == D[-1] == V)
        for p in set(C + D) - {V, extra}:
            require(p != L and height_sum(p) <= a + b - 1 and (sub(p, S) or sub(p, T)))
        chain(C, 1, cut)
        chain(D, 0)

    E = cells(A, T)
    require({r for r, c in E} == {k, a})
    # 中心边末列增加，改走到较低的目标。
    C = [trim(A[:i] + Z[i:]) for i in range(a - 1)] + [A, T]
    require(all(sub(x, y) for x, y in zip(C, C[1:])))
    inspect(C, U, T, None, {(A, T): [e for e in E if e[0] == a]})
    if k < a - 1:
        require(not sub(T, B) and not sub(B, T))
        # 若中间替代点较早，就抬高起点的第 k 列。
        p = Z[: k - 1] + (z - 1,) + Z[k:]
        require(p in starts(T))
        _, D = routes(T, p)
        C = [trim(B[:i] + p[i:]) for i in range(a - 1)] + [B, T]
        require(all(sub(x, y) for x, y in zip(C[:-1], C[1:-1])))
        inspect(C, D, T, None)
    # 剩下的次序中用较低目标顶替缺位。
    inspect(X[:k] + [T] + X[k + 1 :], Y, S, T, {(A, T): [e for e in E if e[0] == k]})
    return k < a - 1


def pairs(a, b, C):
    H = defaultdict(list)
    for t in combinations_with_replacement(range(1, b + 1), a - 1):
        T = (b,) + t[::-1]
        for L in arms(T)[1]:
            H[L].append(T)
    for L, Z in H.items():
        for S, T in combinations(Z, 2):
            if len(L) == a:
                S, T, L0 = transpose(S), transpose(T), transpose(L)
            else:
                L0 = L
            require(L0 and L0[0] == S[0] and len(L0) < len(S))
            diff = bypass(S, T, L0)
            C["异步" if diff else "同一步"] += 1


def check():
    C = Counter()
    for k in range(3, 10):
        for a in range(2, k):
            for t in combinations_with_replacement(range(1, k), a):
                H = t[::-1]
                if height_sum(H) > k:
                    transition(H, k, C)
    print("逐截面末边核对通过", dict(C))
    C.clear()
    for a, b in product(range(2, 8), repeat=2):
        pairs(a, b, C)
    print("同矩形内两个目标共用一个空位的全部情形通过", dict(C))


if __name__ == "__main__":
    check()
