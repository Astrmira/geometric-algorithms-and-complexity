"""格路标签的两条满长链。只用标准库核对必须空出的格子。"""

from itertools import combinations
from rankgrid import labels
from verify_shortcuts import require


def chains(z, w):
    """第 i 列从 z_i 降到 w_i。行按从高到低的次序清空。"""
    X = [w[:i] + z[i:] for i in range(len(z) + 1)]
    Y = [tuple(max(v, min(u, j)) for u, v in zip(z, w)) for j in range(z[-1], -1, -1)]
    return X, Y


def groups(a, b, W):
    index = {z: i for i, z in enumerate(W)}
    L = []
    for z in W:
        if z[-1] != b:
            continue
        for w in W:
            if w[0] or not all(t > u for t, u in zip(z, w)):
                continue
            if not all(z[i] <= w[i + 1] + 1 for i in range(a - 1)):
                continue
            if not all(w[i + 1] <= z[i] for i in range(a - 1)):
                continue
            X, Y = chains(z, w)
            require(X[0] == Y[0] and X[-1] == Y[-1])
            P = X + Y[-2:0:-1]
            require(len(P) == len(set(P)) == a + b)
            if all(t in index for t in P):
                L.append(tuple(index[t] for t in P))
    return L


def cover(n, L):
    # 取还未碰到的第一组，试遍该组里可以空出的位置。
    uses = [0] * n
    for j, row in enumerate(L):
        for i in row:
            uses[i] |= 1 << j

    def pick(mask, k):
        if not mask:
            return []
        if k == 0:
            return None
        j = (mask & -mask).bit_length() - 1
        for i in L[j]:
            tail = pick(mask & ~uses[i], k - 1)
            if tail is not None:
                return [i] + tail
        return None

    for budget in range(n + 1):
        S = pick((1 << len(L)) - 1, budget)
        if S is not None:
            require(len(S) == budget and all(set(S).intersection(row) for row in L))
            return S
    raise ArithmeticError("未找到覆盖")


def verify():
    for a, b, t in ((3, 3, 2), (3, 4, 3), (4, 3, 3), (4, 4, 6)):
        W = labels(a, b, 1)
        L = groups(a, b, W)
        S = cover(len(W), L)
        require(len(S) == t)
        print("列数", a, "行数", b, "格路数", len(W), "链组数", len(L), "最少空位", len(S))
        if a == b == 3:
            require(not set.intersection(*map(set, L)))
        if a == b == 4:
            require(any(len(set().union(*C)) == (a + b) * 4 for C in combinations(L, 4)))


if __name__ == "__main__":
    verify()
