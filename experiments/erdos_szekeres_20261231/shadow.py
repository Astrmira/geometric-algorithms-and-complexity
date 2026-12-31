"""末边秩的短子图形、弱定向补点及其核对。只用标准库。"""
from functools import cache
from itertools import combinations, product
from random import Random
from fan import diagrams
from verify_shortcuts import POINTS, area, require


def sub(A, B):
    return len(A) <= len(B) and all(a <= b for a, b in zip(A, B))


def inside(A, x, y):
    return len(A) >= y and A[y-1] >= x


def height_sum(A):
    return A[0]+len(A) if A else 0


def transpose(A):
    return tuple(sum(t >= x for t in A) for x in range(1, A[0]+1)) if A else ()


def corners(A):
    return [(x, y) for y, x in enumerate(A, 1) if y == len(A) or A[y] < x]


@cache
def short(K, a, b):
    return tuple(sorted(diagrams(K, (a,)*b+(0,)*(K-1-b)), key=lambda z: (sum(z), z)))


def ranks(n, signs):
    """1 表示下链，0 表示上链。格子按下链、上链的次序存放。"""
    H = {}
    labels = []
    for j in range(n):
        rows = [0]*j
        for i in range(j):
            x = y = 1
            for h in range(i):
                u, c = H[h, i]
                if signs[h, i, j]:
                    x = max(x, u+1)
                else:
                    y = max(y, c+1)
            H[i, j] = x, y
            for r in range(y):
                rows[r] = max(rows[r], x)
        labels.append(tuple(t for t in rows if t))
    return H, labels


def maximum(n, signs):
    """固定左端求两条单色路径。允许内部重叠。"""
    best = 1 if n else 0
    for i in range(n):
        R = {}
        for l in range(i+1, n):
            u = c = 1
            for j in range(i, l):
                x = y = 1
                if i < j:
                    for h in range(i, j):
                        s, t = R[h, j]
                        if signs[h, j, l]:
                            x = max(x, s+1)
                        else:
                            y = max(y, t+1)
                    # 只有从 i 开始的路径可计入。长度一的边 jl 本身不算。
                    x = x if x > 1 else 0
                    y = y if y > 1 else 0
                R[j, l] = x, y
                u, c = max(u, x), max(c, y)
            best = max(best, u+c)
    return best


def match(labels, G):
    """求最大匹配。先尝试用回短图形本身。"""
    adj = [[J for J in G if sub(J, A)] for A in labels]
    owner = {}
    def visit(i, seen):
        for J in reversed(adj[i]):
            if J in seen:
                continue
            seen.add(J)
            if J not in owner or visit(owner[J], seen):
                owner[J] = i
                return True
        return False
    for i in sorted(range(len(labels)), key=lambda j: len(adj[j])):
        visit(i, set())
    return {i: J for J, i in owner.items()}


def extend(n, signs, G):
    """在末尾接入没有被任何原标签包含的短图形，返回新定向和指定的图形。"""
    H, labels = ranks(n, signs)
    result = signs.copy()
    extra = [J for J in G if not any(sub(J, A) for A in labels)]
    for J in sorted(extra, key=lambda z: (sum(z), z)):
        j = len(labels)
        for i, I in enumerate(labels):
            x, y = next((x, y) for x, y in corners(J) if not inside(I, x, y))
            for h in range(i):
                u, c = H[h, i]
                require(x > u or y > c)
                result[h, i, j] = int(x > u)
            H[i, j] = x, y
        labels.append(J)
    return result, labels


def audit(n, signs, K, a, b):
    old_edges, old = ranks(n, signs)
    require(maximum(n, signs) <= K)
    require(all(not L or L[0] <= a and len(L) <= b for L in old))
    require(all(inside(old[j], x, y) and not inside(old[i], x, y)
                for (i, j), (x, y) in old_edges.items()))
    G = short(K, a, b)
    H = {J for J in G if any(sub(J, D) for D in old)}
    R, targets = extend(n, signs, G)
    m = len(targets)
    require(m == n+len(G)-len(H))
    require(all(R[t] == v for t, v in signs.items()))
    require(maximum(m, R) <= K)
    edges, actual = ranks(m, R)
    require(actual == targets)
    require(all(edges[t] == v for t, v in old_edges.items()))
    M = match(old, G)
    require(len(set(M.values())) == len(M))
    require(all(sub(z, old[i]) for i, z in M.items()))
    return len(M), m-n


def as_signs(P):
    return {I: int(area(*(P[i] for i in I)) > 0)
            for I in combinations(range(len(P)), 3)}


def actual_points(K):
    """对全部短图形一起造点，再抽取向下封闭的子族。"""
    cells = [(x, y) for x in range(1, K) for y in range(K-x, 0, -1)]
    B = 4*len(cells)+4
    vectors = [(B**j, (j+1)*B**j) for j in range(len(cells))]
    P = {}
    for J in short(K, K-1, K-1):
        indices = [i for i, (x, y) in enumerate(cells) if inside(J, x, y)]
        P[J] = tuple(sum(vectors[i][h] for i in indices) for h in range(2))
    return P


def verify():
    rng = Random(20261231)
    cases = added = 0
    for n in range(1, 6):
        triples = list(combinations(range(n), 3))
        for w in product((0, 1), repeat=len(triples)):
            S = dict(zip(triples, w))
            K = max(2, maximum(n, S))
            a = b = K-1
            m, z = audit(n, S, K, a, b)
            require(m == n)
            cases += 1
            added += z
    print("五点以内的全部弱定向", cases, "组，补入", added, "个顶点")
    extra = 0
    for K in range(3, 10):
        for _ in range(20):
            a, b = (2, K-1) if rng.randrange(2) else (K-1, 2)
            G = short(K, a, b)
            A = rng.sample(G, rng.randint(1, min(8, len(G))))
            S, L = extend(0, {}, A)
            n = len(A)
            m, z = audit(n, S, K, a, b)
            require(m == n)
            extra += z
    print("两行或两列的补点核对，新增", extra, "个顶点")
    for K in range(2, 8):
        P = actual_points(K)
        require(len(P) == 1 << (K-1))
        for _ in range(15):
            A = rng.sample(list(P), rng.randint(1, min(6, len(P))))
            S = sorted((p, J) for J, p in P.items() if any(sub(J, T) for T in A))
            pts = [p for p, J in S]
            D = as_signs(pts)
            require(len(set(x for x, y in pts)) == len(pts))
            require(all(area(*t) for t in combinations(pts, 3)))
            require(maximum(len(S), D) <= K)
            require(ranks(len(S), D)[1] == [J for p, J in S])
    print("实点构造核对到 K = 7")
    P = sorted((x*1000+y, y) for x, y in POINTS)
    signs = as_signs(P)
    require(maximum(16, signs) == 5)
    _, labels = ranks(16, signs)
    require(any(height_sum(L) > 5 for L in labels))
    require(audit(16, signs, 5, 4, 4) == (16, 0))
    print("十六点例子有", sum(height_sum(L) > 5 for L in labels), "个长图形，匹配覆盖全部点")


if __name__ == "__main__":
    verify()
