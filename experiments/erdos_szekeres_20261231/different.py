"""核对宽和高之和相同、宽不同的两个目标共用缺位时的替代链。"""

from collections import defaultdict, Counter
from itertools import combinations, combinations_with_replacement
from ladder import starts, routes, arms, cells, trim
from shadow import transpose, height_sum, sub
from verify_shortcuts import require


def evaluate(S, T, k, L):
    def check(X, Y, order=(), cuts=None, turn=None):
        require(X[0] == Y[0] and X[-1] == Y[-1] and len(X) + len(Y) == k + 3)
        for P in set(X + Y):
            require(P != L and (sub(P, S) or sub(P, T)))
            require(height_sum(P) <= k or P in (S, T))
        # 额外次序在原标签按包含关系排列后再作比较。
        for P, Q in order:
            require(not sub(Q, P))
        for axis, Z in enumerate((Y, X)):
            edges = []
            for P, Q in zip(Z, Z[1:]):
                require(P != Q and (sub(P, Q) or (P, Q) in order))
                V = cells(P, Q)
                if cuts and (P, Q) in cuts:
                    V = [e for e in V if cuts[P, Q](e)]
                require(V)
                edges.append(V)
            for i, (F, G) in enumerate(zip(edges, edges[1:])):
                if (tuple(Z[i : i + 3]), axis) == turn:
                    continue
                require(min(v[axis] for v in F) >= max(v[axis] for v in G))

    return check


def change(T, i, x):
    return trim(T[: i - 1] + (x,) + T[i:])


def joint(L, S, T, C, k, e):
    # 第 k 列和第 h 行形成边界。e=1 表示两路在缺位之后再次相遇。
    w, h = len(L), L[0]
    z = T[-1]
    b = z - 1
    require(S == (h + 1,) * k + (b,) * (w - k) and T == (h,) * k + (z,) * (w + 1 - k))
    require(1 <= k <= w and (k == w or z >= 2))
    if e:
        require(z == h)
    check = evaluate(S, T, w + h, L)
    XT, YT = routes(T, starts(T)[0])
    require(L == XT[k - e])
    F = XT[k + 1]
    A = XT[k - 1 + e]
    order = [(S, F)]
    if k == 1:
        check([A, S] + XT[k + 1 :], YT, order)
        C["首列"] += 1
        return
    X = XT[k - 2]
    check(XT[: k - 1] + [A, S] + XT[k + 1 :], YT, order, turn=((X, A, S), 1))
    # 在 X、A、S 为上链的分支中，先找一个能从较低起点出发的下链。
    p = (h,) * (k - 2) + (b,) + (b - 1,) * (w - k) + (0,)
    require(min(p) >= 0)
    U = routes(A + (0,) * (w - len(A)), p)[1][:-2] + [X, A, S]
    require(U[-3] == X)
    E = (h + 1,) * (k - 1) + A[k - 1 : w - 1]
    require(len(E) == w - 1)
    low = lambda v: v[0] == w and v[1] <= z
    if any(low(x) for x in cells(E, S)):
        Z = routes(E, p[:-1])[0] + [S]
        check(Z, U, order, {(E, S): low}, ((X, A, S), 0))
    high = {(E, S): lambda v: not low(v)}
    if not any(not low(x) for x in cells(E, S)):
        return
    p0 = (h,) * (k - 1) + A[k - 1 : w - 1]
    W = routes(E, p0)[0][:k] + [S] + XT[k + 1 :]
    if z < h:
        # 先沿最后一列，再让各个高度同时升到 z，最后只升第 k 列。
        chain1 = routes(A, p0 + (0,))[1][: b + 1]
        V = [(h,) * (k - 1) + (i,) + (z,) * (w - k) for i in range(z, h)]
        M = V[-1]
        require(chain1[-1] == A)
        check(W, chain1 + V + [T], order, high | {(M, T): lambda v: v[0] == k})
        require(M != A)
        path = [(h,) * (k - 1) + (h - 1,) + (z,) * i + (b,) * (w - k - i) for i in range(w - k + 1)]
        check(XT[:k] + path + [T], YT, order, high | {(M, T): lambda v: v[0] == w + 1})
        C["末高较低"] += 1
    else:
        D = trim((h,) * (k - 1) + (h - 2,) * (w - k + 1))
        Y = trim(A[:-1] + (h - 2,))
        g = order + [(D, X)]
        Z = routes(S, starts(S)[0])[0]
        V = routes(D + (0,) * (w - len(D)), starts(S)[0])[1][: h - 1]
        require(V[-1] == D)
        check(Z, V + [X, A, S], g, high, ((X, A, S), 0))
        f = order + [(X, D)]
        V = routes(A, p0 + (0,))[1][: h - 1]
        require(V[-1] == Y)
        check(W, V + [A, T], f, high, ((Y, A, T), 0))
        V = routes(A, D + (0,) * (w - len(D)))[0][k - 1 :]
        require(V[0] == D and V[-2] == Y)
        check(XT[: k - 1] + V + [T], YT, f, high, ((Y, A, T), 1))
        C["末高相同"] += 1


def one(L, S, T, C):
    w, h = len(L), L[0]
    check = evaluate(S, T, w + h, L)
    XT, YT = routes(T, starts(T)[0])
    XS, YS = routes(S, starts(S)[0])
    k = XT.index(L)
    j = YS.index(L)
    z = T[-1]
    t = sum(x == h + 1 for x in S)
    A = XT[k - 1]
    P = XT[k + 1]
    Q = YS[j + 1]
    require(1 <= k <= w and 1 <= j <= h and A == change(L, k, z - 1))
    e = int(P == Q)
    if e:
        require(t == k + 1 and z == j + 1 and k < w and j < h)
        require(L == (h,) * k + (j,) * (w - k))
    else:
        require(t <= k and z <= j)
    # 比较相遇后的首个不同点。另一种次序交给转置。
    R = YS[j + 1 + e]
    F = XT[k + 1 + e]
    order = [(R, F)]
    if t == k + e and j + e == h:
        require(R == S)
        joint(L, S, T, C, t, e)
        return
    if e:
        require(h > z)
        p = starts(T)[0]
        p = p[: k - 1] + (z,) + p[k:]
        require(p in starts(T))
        X, Y = routes(T, p)
        B = X[k - 1]
        check(XT[:k] + [B] + XT[k + 1 :], YT, order, {(B, P): lambda v: v[0] == k + 1})
        check(X[:k] + [P, R] + XT[k + 2 :], Y, order, {(B, P): lambda v: v[0] == k})
        C["再会"] += 1
    elif t == k:
        require(L[k - 1] == j < h and k > 1)
        p = starts(T)[0]
        p = p[: k - 2] + (j,) + p[k - 1 :]
        require(p in starts(T))
        X, Y = routes(T, p)
        check(X[:k] + [Q] + X[k + 1 :], Y, order)
        C["提高起点"] += 1
    else:
        require(t < k)
        B = change(L, k, L[k - 1] - 1)
        # 若 A 到 Q 用前 t 列，则 B 到 Q 也只能用前 t 列。
        require(all(r == k or r <= t for r, c in cells(A, Q) + cells(B, Q)))
        if A != B:
            require(sub(A, B) and {r for r, c in cells(A, B)} == {k})
        check(XT[:k] + [Q] + XT[k + 1 :], YT, order, {(A, Q): lambda v: v[0] == k})
        V = routes(B + (0,) * (w - len(B)), starts(S)[0])[1][: j + 1]
        require(V[-1] == B)
        check(XS, V + YS[j + 1 :], order, {(B, Q): lambda v: v[0] <= t})
        C["秩传递"] += 1


def gap(L, S, T, k, C):
    w, h = len(L), L[0]
    d = k + 1 - w - h
    check = evaluate(S, T, k, L)
    require(d >= 2 and T == L + (1,) * d)
    F = (h + 1,) + L[1:]
    R = L + (1,)
    X = routes(F, starts(F)[0])[0]
    Y = routes(T, starts(T)[0])[1]
    check(X + [L + (1,) * r for r in range(1, d + 1)], Y, [(F, R)])
    if S == (h + d,) + L[1:]:
        X = routes(S, starts(S)[0])[0]
        Y = routes(R, starts(R)[0])[1]
        check(X, Y + [(h + r,) + L[1:] for r in range(1, d + 1)], [(R, F)])
        C["两条外伸"] += 1
    else:
        require(d == 2 and S == (h + 1,) * (w + 1) and h >= 2 and L == (h,) * w)
        P = (h - 1,) * (w - 1) + (1, 1)
        D = L + (2,)
        X = routes(R, P)[0][:-1]
        Y = routes(T, P + (0,))[1]
        check(X + [D, T], Y, [(D, T)])
        X = [R] + [(h + 1,) * i + (h,) * (w - i) for i in range(1, w + 1)] + [S]
        Y = [R, T] + [L + (j,) for j in range(2, h + 1)] + [S]
        check(X, Y, [(R, F), (T, D)])
        C["方块与外伸"] += 1


def test(U, V, k, L, C):
    w, h = len(L), L[0]

    def compare(S, T):
        if len(S) == w and T[0] == h:
            if w + h == k:
                one(L, S, T, C)
                one(transpose(L), transpose(T), transpose(S), C)
            else:
                gap(L, S, T, k, C)
            return True
        return False

    if compare(U, V) or compare(V, U):
        return
    if U[0] != h and V[0] != h:
        L = transpose(L)
        U, V = transpose(U), transpose(V)
    if U[0] == L[0]:
        U, V = V, U
    gap(L, U, V, k, C)


def verify():
    C = Counter()
    for k in range(3, 13):
        H = defaultdict(list)
        for a in range(2, k):
            b = k + 1 - a
            for u in combinations_with_replacement(range(1, b + 1), a - 1):
                W = (b,) + u[::-1]
                for L in arms(W)[1]:
                    H[L].append(W)
        for L, F in H.items():
            for U, V in combinations(F, 2):
                if len(U) != len(V):
                    C["不同矩形"] += 1
                    test(U, V, k, L, C)
    print("跨矩形的单缺位核对通过", dict(C))


if __name__ == "__main__":
    verify()
