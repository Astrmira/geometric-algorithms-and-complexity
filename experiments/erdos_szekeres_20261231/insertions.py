"""验证任意高度插入、两组长方体的下链和三列的中间计数。"""
from collections import Counter
from itertools import combinations, combinations_with_replacement, product
from random import Random

from boxes import cup, possible
from paired_boxes import paths, random_grid
from permutation import levels, signotopes
from shadow import ranks
from triangle import cells, small
from verify_shortcuts import require


def effective(t, points, R):
    def k(z):
        return 1+sum(a > z for a in t)
    A = set()
    for i, j in combinations(points, 2):
        if R[i, j] > k(points[i][0]):
            A.add((i, j))
    count = len(A)
    for j in points:
        A.update({(i, r) for i in points for r in points if (i, j) in A and (j, r) in A})
    for i, j in combinations(points, 2):
        z = int((i, j) in A)
        u = points[i][z]
        v = points[j][z]
        require(u < v and k(v)+z <= R[i, j] <= k(u)+z)
    for i, j, r in combinations(points, 3):
        x = (i, j) in A
        y = (j, r) in A
        if x == y:
            require(((i, r) in A) == x)
        if x or not y:
            require(R[i, j] >= R[j, r])
    return len(A)-count


def labels(n, signs):
    R = levels(n, signs)[2]
    E = ranks(n, signs)[0]
    a = max(R.values())
    groups = {}
    if a < 3:
        return Counter()
    for j in range(n):
        label = tuple(max([0]+[E[i, j][1] for i in range(j) if R[i, j] >= d])
                      for d in range(1, a+1))
        for x, y in set(combinations(label, 2)):
            t = list(label)
            t.remove(x)
            t.remove(y)
            groups.setdefault(tuple(t), {})[j] = (x, y)
    C = Counter()
    for t, points in groups.items():
        if len(points) >= 2:
            C["截面"] += 1
            C["闭包新增"] += effective(t, points, R)
    return C


def sorted_label(t, p):
    return tuple(sorted(t+p, reverse=True))


def ranges(t, u):
    def k(z):
        return 1+sum(a > z for a in t)
    count = 0
    for p, q in product(cells(u), repeat=2):
        for r, (x, y) in enumerate(zip(sorted_label(t, p), sorted_label(t, q)), 1):
            if x >= y:
                continue
            z = int(r > k(p[0]))
            require(p[z] < q[z] and k(q[z])+z <= r <= k(p[z])+z)
            count += 1
    return count


def bridges(h, k, s, p, y, z):
    i = h
    a = h+k+2
    P0 = tuple(10*(j+k)+20 for j in range(h, 0, -1))
    Pm = tuple(w+1 for w in P0)
    Pf = tuple(w+4 for w in P0)
    Q0 = tuple(10*j for j in range(k, 0, -1))
    Qf = tuple(w-4 for w in Q0)
    Qm = tuple(w-1 for w in Q0)
    b = 10*(h+k)+31
    def C(P, v, Q):
        return P+(v,)+Q+(1,)
    def T(P, v, Q):
        return (b,)+P+(v,)+Q
    U, V = C(Pm, p, Q0), T(P0, y, Qf)
    X, Y = C(Pf, p, Q0), T(P0, y, Qm)
    # 列标从零开始，中心边左侧与右侧的改动可能为空。
    for j in range(i+1):
        P = P0[:j]+Pm[j:]
        L = [C(Pm[:r]+P[r:], p, Q0) for r in range(j+1)]
        D = [T(P[:r]+P0[r:], y, Qf) for r in range(j, h+1)]
        D += [T(P, z, Q0[:r]+Qf[r:]) for r in range(k+1)]
        require((L[-1], D[0]) == (U, V))
        cup(L+D, j, j, a)
    for j in range(i+1, a):
        d = j-i-1
        Q = Qm[:d]+Q0[d:]
        L = [C(Pf[:r]+P0[r:], s, Q) for r in range(h+1)]
        L += [C(Pf, p, Q0[:r]+Q[r:]) for r in range(d+1)]
        D = [T(P0, y, Q[:r]+Qm[r:]) for r in range(d, k+1)]
        require((L[-1], D[0]) == (X, Y))
        cup(L+D, j, j, a)
    require(set(j for j, _ in possible(U, V)) == set(range(a)))
    require(set(j for j, _ in possible(X, Y)) == set(range(a)))
    require(U == X or max(j for j, _ in possible(U, X)) < i)
    require(V == Y or min(j for j, _ in possible(V, Y)) > i+1)
    require(possible(X, V))


def check_middle(b, t, W, B, count):
    # 先用全三角形的实际最长路径判断削去哪些端点。
    _, V = paths(W, B)
    target = {(p, q) for q, v in V.items() for p, w in v.items()
              if w == b and q[1] <= p[0]+1 and (p[0]-t)*(q[1]-t) >= 0}
    W = [p for p in W if all(p != (r if (r[0]+s[1]) % 2 else s) for r, s in target)]
    _, V = paths(W, B)
    require(not any(w == b and q[1] <= p[0]+1 and (p[0]-t)*(q[1]-t) >= 0
                    for q, v in V.items() for p, w in v.items()))
    H = [p for p in W if p[1] <= t <= p[0]]
    A, D = {}, {}
    for i, p in enumerate(H):
        x, y = p
        A[p] = {x} if y == 0 else set()
        D[p] = set()
        if x == t and all((max(z, y), min(z, y)) in V for z in range(t+1)):
            D[p].add(y)
        for q in H[:i]:
            if (q, p) not in B and q[1]+1 == y:
                A[p].update(A[q])
            if (q, p) in B and q[0]+1 == x:
                D[p].update(D[q])
    code = {}
    for p in H:
        x, y = p
        X = x
        while True:
            Y = y-int(not any(s >= X for s in A[p]))
            Z = x-int(not any(s >= Y for s in D[p]))
            if Z == X:
                break
            require(Z < X)
            X = Z
        require(X < b and Y >= 0 and (X, Y) not in code)
        code[X, Y] = p
        if X < t:
            require(x == t and any((max(z, y), min(z, y)) not in V for z in range(t)))
            count["左边"] += 1
        if Y == t:
            require(y == t and any((max(z, x), min(z, x)) not in V for z in range(t+1, b+1)))
            count["上边"] += 1
    missing = set(cells(b))-set(W)
    L = sum(x <= t for x, y in missing)
    R = sum(y >= t for x, y in missing)
    C = sum(y <= t <= x for x, y in missing)
    require(t+1 <= L+C and b-t+1 <= R+C)
    require(b+1 <= C+2*L+2*R)
    require(3*(L+R+C) >= 2*b+3)
    count["三块"] += 1


def verify():
    C = Counter()
    for n, data in signotopes(7):
        for signs in data:
            C.update(labels(n, signs))
    for d in range(1, 5):
        for t in combinations_with_replacement(range(5), d):
            C["候选秩"] += ranges(t[::-1], 4)
    print("排列插入", dict(C))
    count = 0
    for d in range(1, 8):
        for h in range(d+1):
            k = d-h
            for s, p in combinations(range(3, 9), 2):
                for y in range(1, s+2):
                    for z in range(y+1, p+2):
                        args = (10*k+j+1 for j in (s, p, y, z))
                        bridges(h, k, *args)
                        count += 1
    print("两类长方体的参数组", count)
    C = Counter()
    for W, B in small(1):
        check_middle(2, 1, W, B, C)
    rng = Random(20270101)
    for b in range(3, 10):
        for _ in range(25):
            H, B = random_grid(rng, b)
            for t in range(1, b):
                check_middle(b, t, H, B, C)
    print("三块计数", dict(C))
    require(all(C[t] > 0 for t in ("左边", "上边", "三块")))


if __name__ == "__main__":
    verify()
