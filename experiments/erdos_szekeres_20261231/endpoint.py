"""检查把一个新点放在最左端的所有四点条件扩张。"""

from fractions import Fraction
from itertools import combinations

from binary import example

from periodic import events
from switch import points


class Extensions:
    """编号 0、1 分别代表假、真，后续每条有向边表示一个蕴含。"""

    def __init__(self, n, order, K, u=None, c=None):
        # 旧表须满足凸子集上限。u,c 只限制以新点为左端的链。
        assert K >= 3 and n >= 1 and sorted(order) == list(combinations(range(n), 2))
        self.graph = [[], []]
        self.node = {e: self.new() for e in order}
        u = K - 1 if u is None else u
        c = K - 1 if c is None else c
        assert 1 <= min(u, c) <= max(u, c) < K

        def row():
            return [self.new() for _ in range(K - 2)]

        prev = [None] * n
        U = [row() for _ in range(n)]
        A = [row() for _ in range(n)]
        start = A.copy()
        for i, j in order:
            x = self.node[i, j]
            for t in (i, j):
                if prev[t] is not None:
                    self.link(prev[t], x)
                prev[t] = x
            # U 记录已有的下链，A 记录尚未扫描的边无法产生的上链。
            v, b = row(), row()
            for h in range(K - 2):
                self.link(U[j][h], v[h])
                self.link(A[j][h], b[h])
                if h == 0:
                    self.link(x, v[h])
                    self.link(A[j][h], x)
                else:
                    self.link(v[h], v[h - 1])
                    self.link(A[j][h - 1], A[j][h])
                    self.link(U[i][h - 1], v[h])
                    self.link(A[j][h], A[i][h - 1])
            self.link(U[i][-1], 0)
            self.link(1, A[i][-1])
            U[j], A[j] = v, b
        for r, s in zip(U, start):
            for d in range(2, K):
                self.link(r[d - 2], s[K - 1 - d])
                if d > u:
                    self.link(r[d - 2], 0)
                if d > c:
                    self.link(1, s[d - 2])
        self.reverse = [[] for r in self.graph]
        for i, lst in enumerate(self.graph):
            for j in lst:
                self.reverse[j].append(i)

    def new(self):
        self.graph.append([])
        return len(self.graph) - 1

    def link(self, a, b):
        self.graph[a].append(b)

    def reach(self, seeds, back=False):
        E = self.reverse if back else self.graph
        q = list(seeds)
        seen = set(q)
        for a in q:
            for b in E[a]:
                if b not in seen:
                    seen.add(b)
                    q.append(b)
        return seen

    def feasible(self, partial):
        src = [1] + [self.node[e] for e, v in partial.items() if v]
        dst = [0] + [self.node[e] for e, v in partial.items() if not v]
        return self.reach(src).isdisjoint(dst)

    def bounds(self):
        lo = self.reach([1])
        if 0 in lo:
            return None
        no = self.reach([0], True)
        return (
            {e for e, h in self.node.items() if h in lo},
            {e for e, h in self.node.items() if h not in no},
        )

    def component(self, e):
        q = [self.node[e]]
        S = self.reach(q) & self.reach(q, True)
        return {e for e, h in self.node.items() if h in S}


def determinant(a, b, c):
    return (b[0] - a[0]) * (c[1] - a[1]) - (c[0] - a[0]) * (b[1] - a[1])


def check_small():
    # 逐一检验新点的所有十位取向，按每个四点组和每个候选凸子集判定。
    P = [(0, -3), (1, 3), (2, 1), (3, -2), (4, -2), (5, -3)]
    counter = 0
    for Y in combinations(P, 5):
        order = events(Y)
        T = {t: int(determinant(*(Y[i] for i in t)) > 0) for t in combinations(range(5), 3)}
        X = {K: Extensions(5, order, K) for K in [4, 5]}
        assert any(
            T[i, j, k] != T[i, j, l] or T[i, k, l] != T[j, k, l]
            for i, j, k, l in combinations(range(5), 4)
        )
        for z in range(1 << len(order)):
            M = {e: z >> i & 1 for i, e in enumerate(order)}
            D = T | {(-1, i, j): a for (i, j), a in M.items()}
            valid = True
            failures = []
            for q in combinations(range(-1, 5), 4):
                a, b, c, d = (D[t] for t in combinations(q, 3))
                if (a != b) + (b != c) + (c != d) > 1:
                    valid = False
                    break
                if a != b or c != d:
                    failures.append(q)
            for K, G in X.items():
                permit = valid and not any(
                    all(not set(q).issubset(s) for q in failures)
                    for s in combinations(range(-1, 5), K + 1)
                )
                assert G.feasible(M) == permit
                counter += 1
    return counter


def full_size():
    P = example()
    a, b = max(P, key=lambda z: z[1])
    O = sorted((Fraction(x - a, b - y), Fraction(1, b - y)) for x, y in P if (x, y) != (a, b))
    p, Y = O[0], O[1:]
    G = Extensions(len(Y), events(Y), 6, u=4)
    X = {e: int(determinant(p, Y[e[0]], Y[e[1]]) > 0) for e in G.node}
    assert G.feasible(X)
    lo, hi = G.bounds()
    H = G.component((0, 5))
    assert (len(lo), len(hi), len(H)) == (32, 398, 210)
    assert H <= hi - lo
    print("三十二点例的可变分量大小", len(H))


def verify(K):
    P, L = points(K, False)
    Q, _ = points(K, True)
    assert P[1:] == Q[1:]
    Y = P[1:]
    n = len(Y)
    L = L[1:]
    order = events(Y)
    G = Extensions(n, order, K)
    h = (L.index("l"), L.index("r"))
    lo, hi = G.bounds()
    assert h in hi - lo
    F = G.component(h)
    T = L.index("t")
    for i, j in order:
        if j >= T and (i >= T or L[i] in "alr" or j >= T + K - 3):
            assert (i, j) in F
    for b, X in enumerate((P, Q)):
        M = {(i, j): int(determinant(X[0], Y[i], Y[j]) > 0) for i, j in order}
        assert G.feasible(M)
        assert all(M[e] == b for e in F)
    print("上限", K, "固定点对数", len(order), "同一可变分量中的点对数", len(F))


if __name__ == "__main__":
    print("穷举核验的取向和上限组合数", check_small())
    full_size()
    for k in (6, 7, 8):
        verify(k)
