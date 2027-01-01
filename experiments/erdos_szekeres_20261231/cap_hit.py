"""给定一条 K 点上链。在至多 2K−1 点时，从凸 K 边形中选出能打断全部凸 K 边形的 K−1 点上链。"""

from collections import Counter
from itertools import combinations as choose, permutations
from verify_shortcuts import require
from cap_family import example, signs, upper, defect, check_family


def find(n, D, C):
    """前提是无四点下链、无凸 K+1 边形，C 按顺序给出。"""
    P = tuple(range(n))
    k = len(C)
    C = tuple(C)
    require(k >= 4 and n <= 2 * k - 1 and upper(D, C))
    attempts = 0

    class Found(Exception):
        pass

    def rest(T):
        return tuple(i for i in P if i not in T)

    def ask(H, x):
        nonlocal attempts
        attempts += 1
        R = tuple(i for i in H if i != x)
        require(len(H) == k and not defect(D, H) and len(R) == k - 1 and upper(D, R))
        Y = rest(R)
        if len(Y) < k or defect(D, Y):
            raise Found(R, H, attempts)
        return Y

    def try_both():
        nonlocal P, C
        if n < 2 * k - 1:
            ask(C, C[0])
        S = rest(C)
        if not upper(D, S):
            t = next(y for x, y, z in choose(S, 3) if D[x, y, z])
            T = defect(D, sorted(C + (t,)))
            require(T)
            x = next(i for i in C if i not in T)
            H = ask(C, x)
            ask(H, t)
            raise ArithmeticError("内点交换失效")

        # 让一条满上链同时经过两个外端。
        if (P[0] in C) != (P[-1] in C):
            start = P[0] in C
            x = P[0] if start else P[-1]
            H = ask(C, x)
            if upper(D, H):
                C = H
            else:
                t = S[0] if start else S[-1]
                C = ask(H, t)
            S = rest(C)
            require(upper(D, C) and upper(D, S))
        if P[0] not in C:
            require(P[-1] not in C)
            x = next((i for i in C if not D[P[0], i, P[-1]]), None)
            if x is None:
                for j in range(k - 1):
                    L = tuple(i for i in S if i < C[j])
                    R = tuple(i for i in S if i > C[j + 1])
                    for H, side, t in [(L + C[j:], L, P[0]), (C[: j + 2] + R, R, P[-1])]:
                        if len(side) >= 2 and len(H) >= k and upper(D, H):
                            # 取两个外层点，其中包括整个序列的一端。
                            H = H[:k] if t == P[0] else H[-k:]
                            ask(H, t)
                raise ArithmeticError("两端拼接失效")
            C = ask(C, x)
            S = rest(C)
        require(upper(D, C) and upper(D, S) and C[0] == P[0] and C[-1] == P[-1])

        # 令两条满上链共用最左点。反射不改变上链集合。
        if D[P[0], S[0], S[-1]]:
            require(not D[S[0], S[-1], P[-1]])
            P = P[::-1]
            C = C[::-1]
            S = S[::-1]
        ask(C, P[0])
        p = P[0]
        a, b = C[1:], S
        lt = lambda i, j: P.index(i) < P.index(j)
        require(upper(D, (p,) + a) and upper(D, (p,) + b))
        if lt(a[-2], b[-1]) and lt(a[-2], b[-2]):
            # 末两点异组，交换它们，再把含末点的组记作 a。
            H = ask((p,) + a, a[-1])
            ask(H, b[-1])
            a, b = b[:-1] + a[-1:], a[:-1] + b[-1:]
            require(upper(D, (p,) + a) and upper(D, (p,) + b))
        ask((p,) + b, b[-1])
        H = ask((p,) + a, a[-2])
        if lt(b[-1], a[-2]):
            ask(H, b[-1])
            if lt(b[-1], a[0]):
                ask((p,) + a, a[0])
        raise ArithmeticError("末端转向与假设矛盾")

    try:
        try_both()
    except Found as ans:
        require(1 <= attempts <= 6)
        return ans.args


def small(n):
    if n == 2:
        yield {}
        return
    for D in small(n - 1):
        pairs = list(choose(range(n - 1), 2))
        E = D.copy()

        def add(j):
            if j == len(pairs):
                yield E.copy()
                return
            b, c = pairs[j]
            for t in (False, True):
                for a in range(b):
                    x, y, z = D[a, b, c], E[a, b, n - 1], E[a, c, n - 1]
                    if (x != y) + (y != z) + (z != t) > 1 or x and t:
                        break
                else:
                    E[b, c, n - 1] = t
                    yield from add(j + 1)

        yield from add(0)


def trial(n, D):
    k = (n + 1) // 2
    if k < 4 or any(not defect(D, H) for H in choose(range(n), k + 1)):
        return Counter()
    c = Counter()
    for T in choose(range(n), k):
        if upper(D, T):
            R, H, i = find(n, D, T)
            require(set(R) < set(H) and len(H) == k and not defect(D, H))
            require(upper(D, R) and defect(D, sorted(set(range(n)) - set(R))))
            c[i] += 1
    return c


def test():
    c = Counter()
    for D in small(7):
        c.update(trial(7, D))
    print("七点符号表按试选次数统计", sorted(c.items()))
    # 取排列对应的整数点，另外在无穷族中逐个去掉一点。
    c = Counter()
    for v in permutations(range(7)):
        D = {(i, j, k): v[i] < v[j] > v[k] for i, j, k in choose(range(7), 3)}
        c.update(trial(7, D))
    print("七点排列按试选次数统计", sorted(c.items()))
    for m in range(1, 4):
        P = example(m)
        c = Counter()
        for i in range(len(P)):
            Q = P[:i] + P[i + 1 :]
            c.update(trial(len(Q), signs(Q)))
        print("原点数", len(P), "每次去一点按试选次数统计", sorted(c.items()))
    check_family()


if __name__ == "__main__":
    test()
