"""复核双长方体的中心边、谷形路径覆盖和截面计数，全部使用整数。"""
from collections import Counter
from itertools import combinations, product
from math import comb
from random import Random

from boxes import cup, possible
from triangle import cells, small
from verify_shortcuts import require

def central(l, m, h, s, p, y, marker, L, top):
    d = len(l)
    def C(t, x):
        return t+(x, L)
    def T(t, x):
        return (top,)+t+(x,)
    center, bridge, target = C(m, p), C(h, p), T(l, y)
    cases = set()
    for j in {i for i, c in possible(center, target)}:
        if j <= d:
            t = l[:j]+m[j:]
            start = [C(m[:i]+t[i:], p) for i in range(j+1)]
            end = [T(t[:i]+l[i:], y) for i in range(j, d+1)]
            cup(start+end+[T(t, marker)], j, j, d+2)
        else:
            before = {i for i, c in possible(center, bridge)}
            after = {i for i, c in possible(bridge, target)}
            require(max(before) < d)
            allowed = {k for i, k in product(before, after) if min(i, k) <= j <= max(i, k)}
            require(allowed == {d+1})
            start = [C(h[:i]+l[i:], s) for i in range(d+1)]
            cup(start+[bridge, target], d+1, d+1, d+2)
        cases.add(j)
    return cases

def tails(d, b, g):
    counts = Counter()
    total = 0
    for raw in combinations(range(g, b-g+1), d):
        t = raw[::-1]
        u = t[-1]
        total += u
        for y in range(u+1):
            T = [tuple(sorted(t+(y, z), reverse=True)) for z in range(u+1, b+1)]
            counts.update(T)
            for x in range(y, u+1):
                for p, q in combinations(T, 2):
                    left = {i for i, c in possible(t+(x, y), p)}
                    right = {i for i, c in possible(p, q)}
                    require(d >= max(left) and min(left) >= max(right))
    require(max(counts.values()) <= d)
    require(total == comb(b-2*g+1, d+1)+g*comb(b-2*g+1, d))

def random_grid(rng, u):
    # 两个次序分别按正系数之和与异号系数之和排列，最后按点本身破平。
    W = [p for p in cells(u) if rng.random() > rng.choice((0.05, 0.2, 0.6))]
    a, b, c, d = (rng.randrange(1, 20) for _ in range(4))
    H = sorted(W, key=lambda p: (p[0]*a+p[1]*b, p))
    rank = {p: i for i, p in enumerate(sorted(W, key=lambda q: (q[0]*c-q[1]*d, q)))}
    B = {(p, q) for p, q in combinations(H, 2) if rank[p] < rank[q]}
    return H, B

def paths(H, B):
    """从所有起点出发的纯竖向长度和谷形长度，键为起点坐标。"""
    U, V = {}, {}
    for i, p in enumerate(H):
        U[p] = {p: 0}
        for q in H[:i]:
            if (q, p) not in B:
                for s, w in U[q].items():
                    U[p][s] = max(U[p].get(s, 0), w+1)
        V[p] = dict(U[p])
        for q in H[:i]:
            if (q, p) in B:
                for s, w in V[q].items():
                    V[p][s] = max(V[p].get(s, 0), w+1)
        require(all(w <= p[0]-s[1] for s, w in V[p].items()))
    return U, V

def cover(u, g, H, B, missing, rng, count):
    _, V = paths(H, B)
    bad = set()
    Ls, Ys = set(), set()
    classes = {}
    for (x, y), data in V.items():
        for (s, L), w in data.items():
            if y <= s+1 and w+g >= u+1+missing[y]:
                require(x > u-g and L < g)
                bad.add((s, y))
                classes.setdefault((x, L, missing[y]), {})[s, y] = w
    for (x, L, m), E in classes.items():
        for w in range(x, u-g+m, -1):
            W = [(s, y) for (s, y), z in E.items() if s not in Ls and y not in Ys and z == w]
            rng.shuffle(W)
            P, Q = set(), set()
            M = []
            for s, y in W:
                if s not in P and y not in Q:
                    M.append((s, y))
                    P.add(s)
                    Q.add(y)
            M.sort()
            for i in range(len(M)):
                for j in range(i, 0, -1):
                    a, b = M[j-1]
                    c, d = M[j]
                    if b <= d:
                        break
                    require(E[a, d] == E[c, b] == w)
                    M[j-1], M[j] = (a, d), (c, b)
                    count["交换"] += 1
            require([y for s, y in M] == sorted(Q))
            Ls.update(P)
            Ys.update(Q)
    require(all(s in Ls or y in Ys for s, y in bad))
    count["覆盖"] += len(bad)
    return [p for p in H if p[0] not in Ls or p[1] >= g], [
        g if y in Ys else m for y, m in enumerate(missing)]

def code(u, g, H, B, missing, count):
    U, V = paths(H, B)
    inv, top, labels = Counter(), Counter(), set()
    for p in H:
        x, y = p
        def F(r):
            return max([x-g]+[w for (s, L), w in V[p].items() if s >= r])
        def G(r):
            return max([y-1]+[w for (s, L), w in U[p].items() if s >= r])
        X = x
        while X != F(G(X)):
            require(0 <= F(G(X)) < X)
            X = F(G(X))
        Y = G(X)
        require(min(X, Y) >= 0 and (X, Y) not in labels)
        labels.add((X, Y))
        if X < Y:
            require(x-y <= g-2 and F(y-1) < y-1)
            require(sum((x, r) not in U for r in range(y)) >= 2)
            inv[x] += 1
        if X > u-g:
            top[y] += 1
        for (s, L), w in V[p].items():
            if s >= y-1:
                require(w <= u-g+missing[y])
    holes = comb(u+2, 2)-len(H)
    require(all(z <= g-1 for z in inv.values()))
    require(2*sum(inv.values()) <= (g-1)*holes)
    require(all(z <= missing[y] for y, z in top.items()))
    require(len(H) <= comb(u-g+2, 2)+sum(inv.values())+sum(missing))
    count["倒置"] += sum(inv.values())
    count["顶端"] += sum(top.values())
    count["截面"] += 1

def verify():
    rng = Random(20261231)
    total = 0
    for d in range(1, 8):
        l = tuple(range(8*d, 0, -8))
        m = tuple(i+2 for i in l)
        h = tuple(i+5 for i in l)
        cases = set()
        for s, p in combinations(range(1, 9), 2):
            for y in range(1, s+2):
                for marker in range(y+1, min(p+1, l[-1])+1):
                    for L in range(min(s, y)):
                        cases.update(central(l, m, h, s, p, y, marker, L, 8*d+6))
                        total += 1
        require(cases == set(range(d+2)))
    print("大小长方体的参数组", total)
    for d in range(1, 6):
        for g in range(1, min(d+1, (12-d)//2)+1):
            tails(d, 11, g)
    print("外尾段的插入与重数核对通过")
    count = Counter()
    for g in range(1, 6):
        def tests():
            if g <= 2:
                for H, B in small(2):
                    if all((p, r) not in B for p, q, r in combinations(H, 3)
                           if (p, q) not in B and (q, r) not in B):
                        yield 2, H, B
            for u in range(max(3, g), 10):
                for _ in range(50):
                    yield u, *random_grid(rng, u)
        for u, H, B in tests():
            missing = [rng.randrange(g+1) for _ in range(u+1)]
            W, tail = cover(u, g, H, B, missing, rng, count)
            code(u, g, W, B, tail, count)
    print("覆盖与计数", dict(count))
    require(all(count[t] > 0 for t in ("覆盖", "交换", "倒置", "顶端")))

if __name__ == "__main__":
    verify()
