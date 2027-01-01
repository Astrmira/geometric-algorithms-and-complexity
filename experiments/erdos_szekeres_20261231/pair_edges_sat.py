"""两侧分别给出偏序链或反链，并检验同时出现时的限制。"""

from itertools import combinations as co, product
from pathlib import Path
from sat_trace import exclude
from shadow_sat import Formula
import sys


class Pair(Formula):
    def __init__(self, u, l):
        super().__init__()
        self.n = n = u + l
        self.P = range(n)
        self.W = range(n + 2)
        self.U = range(u)
        self.L = range(u, n)
        self.p = p = n
        self.q = q = n + 1
        self.a = a = self.clauses.append
        self.e = [1] * u + [-1] * l
        S = self.S
        V = self.var
        for T in co(self.W, 3):
            V(T)
        for i in self.P:
            a([self.e[i] * S(p, q, i)])
        for T in co(self.W, 4):
            b, c, d, f = map(V, co(T, 3))
            a([b, -c, d, -f])
            a([-b, c, -d, f])
            h = V(T)
            # 四点处于凸位置时必须选中。
            for z in product((1, -1), repeat=4):
                if z[0] * z[1] == z[2] * z[3]:
                    a([h] + [x * y for x, y in zip(z, (b, c, d, f))])
        # 固定一个点后，四个向量的三个交叉乘积满足 Grassmann–Plücker 关系。
        for x in self.W:
            for i, j, k, m in co((v for v in self.W if v != x), 4):
                D = (S(x, i, j), S(x, k, m), -S(x, i, k), S(x, j, m), S(x, i, m), S(x, j, k))
                for r in [1, -1]:
                    for g, h, b in product((1, -1), repeat=3):
                        a([w * y for w, y in zip(D, (g, g * r, h, h * r, b, b * r))])
        for T in co(self.W, 5):
            if T[-1] >= n:
                a([-V(B) for B in co(T, 4)])
        for O in (self.X, self.Y):
            for i, j, k in co(self.P, 3):
                L = [O(i, j), O(j, k), O(k, i)]
                a(L)
                a([-z for z in L])
        for i, j in product(self.U, self.L):
            a([-self.X(i, j), -self.Y(i, j)])

    def S(self, i, j, k):
        return self.var(tuple(sorted((i, j, k)))) * (-1) ** ((i > j) + (i > k) + (j > k))

    def X(self, i, j):
        return -self.e[i] * self.e[j] * self.S(self.p, i, j)

    def Y(self, i, j):
        return self.e[i] * self.e[j] * self.S(self.q, i, j)

    def comp(self, i, j):
        self.a([self.X(i, j)])
        self.a([self.Y(i, j)])

    def anti(self, U):
        for i, j in co(U, 2):
            self.a([self.X(i, j)])
            self.a([-self.Y(i, j)])
        for T in co(U, 3):
            self.a([self.S(*T)])

    def one(self, pairs):
        d = []
        for i, j in pairs:
            z = self.var(("见", i, j))
            self.a([-z, self.X(i, j)])
            self.a([-z, self.Y(i, j)])
            d.append(z)
        self.a(d)


def mixed(a, b, d, e):
    E = Pair(a + d, b + e)
    U = tuple(range(a))
    R = tuple(range(a, a + d))
    W = tuple(range(a + d, a + d + e))
    L = tuple(range(a + d + e, E.n))
    E.A = U
    E.B = L
    E.anti(U)
    E.anti(L)
    for V in (R, W):
        for i, j in co(V, 2):
            E.comp(i, j)
    for i, j in product(W, R):
        E.comp(i, j)
    if d and e:
        E.one((i, R[0]) for i in U)
        E.one((W[-1], j) for j in L)
        for i, j in product(U, R):
            E.a([-E.X(j, i), -E.Y(j, i)])
        for i, j in product(L, W):
            E.a([-E.X(i, j), -E.Y(i, j)])
    return E


def extend(E, A, r, guard=None, omit=()):
    """若候选增量能接回整条链，其长度必须不大于 r。"""
    if guard is None:
        guard = ((A[len(A) // 2 - 2], A[len(A) // 2 + 1]),)
    for T in co([i for i in E.P if i not in A], r + 1):
        z = [-E.var(B) for B in co(sorted(A + T), 4) if any(i in T for i in B)]
        z.extend(-E.S(i, j, x) for i, j in guard for x in T)
        yield list(omit) + z


def gains(F, h, G=None, H=None):
    # 枚举两条链各自增量的上界，总和为 h。
    switch = []
    for i in range(h + 1):
        v = F.var(("上限", i))
        switch.append(v)
        F.clauses.extend(extend(F, F.A, i, G, (-v,)))
        F.clauses.extend(extend(F, F.B, h - i, H, (-v,)))
    F.a(switch)
    return F


def cases():
    yield mixed(2, 1, 2, 2)
    F = mixed(3, 2, 1, 1)
    F.a([F.Y(3, 0)])
    F.a([F.X(3, 2)])
    yield F
    for n, d, e in [(6, 0, 0), (6, 1, 1), (4, 2, 1)]:
        yield gains(mixed(n, n, d, e), 1 + d + e)


def export(F, stem):
    F.save(stem.with_suffix(".cnf"))
    res = exclude(F, "cadical300", stem.with_suffix(".proof"))
    print(
        "完成",
        stem.name,
        "变量",
        len(F.names),
        "子句",
        len(F.clauses),
        "冲突",
        res["conflicts"],
        flush=True,
    )


if __name__ == "__main__":
    root = Path(sys.argv[1])
    root.mkdir(exist_ok=True, parents=True)
    for i, F in enumerate(cases()):
        export(F, root / f"pair_{i}")
