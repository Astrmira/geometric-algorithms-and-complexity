"""用最近两邻点定向布尔立方体。核对四点判据、单点变量和链矩阵。"""

from collections import Counter
from itertools import combinations, product
from math import prod
from random import Random
from shadow_sat import valid
from turn_words import rank, MOD
from verify_shortcuts import area, require


def local(n, D):
    return all(
        D[a, b, c] == D[a, b, d] or D[a, c, d] == D[b, c, d]
        for a, b, c, d in combinations(range(n), 4)
    )


def triples(p):
    return zip(p, p[1:], p[2:])


def subsets(A):
    for size in range(len(A) + 1):
        yield from combinations(A, size)


def permutes(V, D):
    image = set()
    a, b = V[0], V[-1]
    for S in subsets(V[1:-1]):
        p = (a,) + S + (b,)
        o = tuple(
            int(j in S) ^ D[max(x for x in p if x < j), j, min(x for x in p if x > j)]
            for j in V[1:-1]
        )
        if o in image:
            return False
        image.add(o)
    return True


def edges(V, D, y):
    return {
        (i, j): y[i] * prod(1 - y[h] for h in V if i < h < j and D[i, h, j])
        for i, j in combinations(V, 2)
    }


def mul(A, B):
    return [[sum(x * y for x, y in zip(r, c)) for c in zip(*B)] for r in A]


def eye(n):
    return [[int(i == j) for j in range(n)] for i in range(n)]


def dot(r, A):
    return [sum(x * y for x, y in zip(r, c)) for c in zip(*A)]


def direct(V, D, y, W=None):
    """用路径定义直接求各次系数，以及全部转向字。"""
    n = len(V)
    if W is None:
        W = edges(V, D, y)
    A = [eye(n)] + [[[0] * n for _ in V] for _ in range(n - 1)]
    B = [eye(n)] + [[[0] * n for _ in V] for _ in range(n - 1)]
    rows = Counter()
    for p in subsets(V):
        if not p:
            continue
        m = len(p) - 1
        i = V.index(p[0])
        j = V.index(p[-1])
        t = prod(W[e] for e in zip(p, p[1:]))
        w = int(m != 0)
        for x in triples(p):
            w = 2 * w + D[x]
        rows[j, w] += t
        if m and w == 1 << (m - 1):
            B[m][i][j] += t
        if m and w == (1 << m) - 1:
            A[m][i][j] += t
    return A, B, rows


def principal(V, D, T):
    """在指定端点的主子阵中，按列解单位上三角方程。"""
    W = {}
    for i, j in combinations(V, 2):
        R = [i] + [k for k in V if i < k < j and D[i, k, j]]
        s = {j: 1}
        for p in reversed(R):
            s[p] = -sum(T[p, q] * u for q, u in s.items())
        W[i, j] = -s[i]
    return W


def prescribed(V, D, T):
    W = principal(V, D, T)
    A, B, _ = direct(V, D, None, W)
    require(
        all(
            sum(M[i][j] for M in A) == T[p, q]
            for i, p in enumerate(V)
            for j, q in enumerate(V)
            if i < j
        )
    )
    H = {
        (i, j): sum((-1) ** k * M[x][z] for k, M in enumerate(B))
        for x, i in enumerate(V)
        for z, j in enumerate(V)
        if x < z
    }
    require(principal(V, {s: 1 - a for s, a in D.items()}, H) == {e: -w for e, w in W.items()})
    F = {
        (i, j): sum((-2) ** k * M[x][z] for k, M in enumerate(A))
        for x, i in enumerate(V)
        for z, j in enumerate(V)
        if x < z
    }
    require(principal(V, D, F) == {e: -2 * w for e, w in W.items()})


def inspect(V, D, y):
    prescribed(
        V, D, {(i, j): y[i] ** 2 + y[j] * i - (i + j + 1) ** 3 for i, j in combinations(V, 2)}
    )
    n = len(V)
    A, B, rows = direct(V, D, y)
    for i, u in enumerate(V):
        for j, v in enumerate(V):
            x = 0 if j < i else (1 if j == i else y[u])
            q = 0 if j < i else (1 if j == i else -y[u] * prod(1 - y[l] for l in V[i + 1 : j]))
            require(sum(M[i][j] for M in A) == x)
            require(sum((-1) ** l * M[i][j] for l, M in enumerate(B)) == q)
    for h in range(1, n):
        Z = [[0] * n for _ in V]
        for i in range(h + 1):
            C = mul(A[h - i], B[i])
            for s, t in combinations(range(n), 2):
                Z[s][t] += (-1) ** i * C[s][t]
        require(not any(any(row) for row in Z))
    for m in range(1, n):
        # 一个一位表示这一处不截断，要求正转向。
        R = {}
        for mask in range(1 << (m - 1)):
            r = [1] * n
            h = 1
            for j in range(m - 1):
                if mask >> (m - 2 - j) & 1:
                    h += 1
                else:
                    r = dot(r, A[h])
                    h = 1
            R[mask] = dot(r, A[h])
        for z in range(m - 1):
            for mask in range(1 << (m - 1)):
                if not mask >> z & 1:
                    R[mask] = [x - u for x, u in zip(R[mask], R[mask | (1 << z)])]
        for mask, r in R.items():
            require(r == [rows[j, mask + (1 << (m - 1))] for j in range(n)])


def all_tables(n):
    A = list(combinations(range(n), 3))
    for v in product([0, 1], repeat=len(A)):
        yield dict(zip(A, v))


def extend(n, D):
    # 新增最右点。按中间点排序，这样每次赋值后就能检查相应四点。
    E = [(i, j, n) for j in range(1, n) for i in range(j)]

    def scan(k):
        if k == len(E):
            yield D.copy()
            return
        i, j, w = E[k]
        for x in [0, 1]:
            D[i, j, w] = x
            if all(D[a, i, j] == D[a, i, w] or D[a, j, w] == x for a in range(i)):
                yield from scan(k + 1)
        del D[i, j, w]

    yield from scan(0)


def check_tables():
    rng = Random(20270106)
    count = Counter()
    for n in range(2, 6):
        V = tuple(range(n))
        for D in all_tables(n):
            ok = local(n, D)
            require(ok == all(permutes(s, D) for s in subsets(V) if len(s) >= 4))
            if not ok:
                continue
            count[n] += 1
            inspect(V, D, [rng.randrange(2, 100) for _ in V])
            if n == 5:
                for F in extend(n, D):
                    require(local(6, F))
                    require(permutes(tuple(range(6)), F))
                    count[6] += 1
    require(count[4] == 12 and count[5] == 264 and count[6] == 23408)
    print("通过局部判据的符号表", dict(count))


def defects(V, D, y, allow, lam=1):
    out = [[0] * len(V) for _ in range(2)]
    for S in subsets(V):
        if not S:
            continue
        if lam is None:
            W = principal(S, D, {(i, j): pow(y[j], i + 1, MOD) for i, j in combinations(S, 2)})
        else:
            W = {
                e: z * (1 + lam * pow(y[e[1]], e[0] + 1, MOD)) % MOD
                for e, z in edges(S, D, y).items()
            }
        rows = {j: Counter() for j in S}
        labels = set()
        for p in subsets(S):
            if not p:
                continue
            w = int(len(p) > 1)
            for t in triples(p):
                w = 2 * w + D[t]
            if w not in allow:
                continue
            labels.add(w)
            rows[p[-1]][w] += prod(W[e] for e in zip(p, p[1:]))
        m = len(S)
        r = rank([[c[t] % MOD for t in labels] for c in rows.values()])
        out[0][m - 1] = max(out[0][m - 1], m - r)
        out[1][m - 1] = max(out[1][m - 1], m - len(labels))
    return max(out[0]), max(out[1])


def exception():
    V = tuple(range(5))
    P = [(0, 0), (1, 1), (2, 3), (3, -4), (4, 0)]
    D = {t: int(area(*(P[i] for i in t)) > 0) for t in combinations(V, 3)}
    require(all(area(*(P[i] for i in t)) for t in D))
    require("".join(map(str, D.values())) == "1000010011")
    W = {0, 1, 2, 3, 6}
    Y = [2, 3, 5, 7, 11]
    require(defects(V, D, Y, W, 0) == (1, 0))
    require(defects(V, D, Y, W, 1) == (0, 0))
    require(defects(V, D, Y, W, None) == (0, 0))
    print("五点失秩例与不同前驱幂次核对通过")


def test():
    exception()
    check_tables()
    rng = Random(20270107)
    V = tuple(range(5))
    c = 0
    for D in all_tables(5):
        y = [rng.randint(2, MOD - 1) for _ in V]
        for W in [set(range(8)), {0, 1, 2, 3, 5, 6}, {w for w in range(16) if rng.randrange(2)}]:
            for lam in (1, None):
                a, b = defects(V, D, y, W, lam)
                require(a == b)
                c += 1
    print("按顶点给变量的最大秩亏与内部缺字核对通过，组数", c)
    for n in range(6, 11):
        for _ in range(4):
            P = [(i * 10000000 + i * i, rng.randint(1, 10000000)) for i in range(n)]
            V = tuple(range(n))
            D = {t: int(area(*(P[i] for i in t)) > 0) for t in combinations(V, 3)}
            require(valid(n, D) and local(n, D))
            inspect(V, D, [rng.randrange(2, 100) for _ in V])
    print("指定上三角矩阵、主子阵反演、转向字乘积及逐点代入核对通过")


if __name__ == "__main__":
    test()
