"""逐个中央次序检查可达性，再用实际整数导纳和完整行列式核验负载构造。"""
from fractions import Fraction as F
from itertools import permutations, accumulate
from math import ceil


def reachable(graph, p):
    seen, frontier = {p}, [p]
    while frontier:
        for q in graph[frontier.pop()]:
            if q not in seen:
                seen.add(q)
                frontier.append(q)
    return seen


def central():
    g = {p: set() for p in permutations([1, 2, 4, 5])}
    back = {p: set() for p in g}
    a, b = (2, 4, 1, 5), (1, 5, 2, 4)
    for p in g:
        for i in range(3):
            d = sum(p[i+2:])-3-sum(p[:i])
            if (p[i]-p[i+1])*d >= 0:
                q = p[:i]+(p[i+1], p[i])+p[i+2:]
                g[p].add(q)
                back[q].add(p)
    both = reachable(g, a) & reachable(back, b)
    assert {''.join(map(str, r)) for r in both} == set('1245 1254 1524 2145 2154 2415'.split())
    assert g[a] & both == {(2, 1, 4, 5)} and back[b] & both == {(1, 2, 5, 4)}
    print("中央 24 种排列，放宽平局后双向可达交集为 6 个，必经首步及末步均唯一")


def det(xs, bonds):
    last, now = 0, 1
    for x, a, b in zip(xs, [0]+bonds, bonds+[0], strict=True):
        last, now = now, (x+a+b)*now-a*a*last
    return now


def response(xs, keys):
    a, b = 0, 1
    for x, k in zip(xs, keys, strict=True):
        p = a+b*x
        a, b = k*p, b*k+p
    return F(a, b)


def check(weights, target):
    m, W = len(weights), sum(weights)
    right = [100*m] + [200*m+20*i+a for i in range(1, m+1) for a in (10, 0)]
    T = sum(right)
    assert T == 420*m*m+130*m and m >= 10 and 0 < target < W
    n, S = 2*m+8, 2*T+15
    X, U = T//2, T//3
    V = T+3-X-U
    left = [X, U, V]
    start = left+[2, 4, 1, 5]+right[::-1]
    assert X > U > V > max(right) and len(set(start)) == n and sum(start) == S
    M = 2**20*n*n*S**3*(n+W)**2
    kr = [F(M)] * len(right)
    for i, w in enumerate(weights):
        j = 1+2*i
        a = sum(right[:j+1])
        kr[j] = F(M*(a*a-(a-10)**2), w)
    D = sum(M*p*p/k for p, k in zip(accumulate(right), kr, strict=True))-target
    delta = (X+U)**2-(X+V)**2
    B = F((X+U)**2+(X+V)**2, 4*delta)
    kl = [M*X*X/(D-B-1), 2*M*delta, M*(T+3)**2]
    assert min(kl+kr) >= F(M, 10*(n+W)) >= 128*n*S*S
    kl, kr = list(map(ceil, kl)), list(map(ceil, kr))
    keys = kl+[M]*3+kr[::-1]
    low = response(left, kl)-3
    high = response([X, V, U], kl)-3
    y = T-D/M
    err = F(1, 1000*M)
    assert 0 <= low-y+F(1, 4*M) < err and 0 <= high-y-F(1, 4*M) < err
    solutions = []
    for mask in range(1 << m):
        a = right.copy()
        picked = 0
        for i in range(m):
            if (mask >> i) & 1:
                j = 1+2*i
                a[j], a[j+1] = a[j+1], a[j]
                picked += weights[i]
        r = response(a, kr)
        assert 0 <= r-y-F(picked-target, M) < err
        assert (low < r < high) == (picked == target)
        if picked == target:
            solutions.append(mask)
    finish = [X, V, U, 1, 5, 2, 4] + [v for i in range(m, 0, -1)
                                         for v in right[2*i-1:2*i+1]] + [100*m]
    assert sum(finish.index(x)>finish.index(y) for i,x in enumerate(start) for y in start[i+1:]) == m+5
    for mask in solutions:
        pos = lambda bit: [n-3-2*i for i in range(m) if (mask >> i) & 1 == bit]
        plan = pos(1)+[4, 5, 3, 1, 4]+pos(0)
        p = start.copy()
        old = det(p, keys)
        for i in plan:
            p[i], p[i+1] = p[i+1], p[i]
            new = det(p, keys)
            assert 0 < new < old
            old = new
        assert p == finish and len(plan) == m+5
    return 1 << m, len(solutions), (m+5)*len(solutions)


if __name__ == '__main__':
    if not __debug__:
        raise RuntimeError("请保留断言")
    central()
    tests = [([1 << i for i in range(10)], 745), ([2]*10, 11),
             ([1]*10, 5), ([3, 7, 6, 11, 19, 12, 4, 4, 33, 25, 8], 54),
             ([10**20+2*i for i in range(10)], 2*10**20+12)]
    res = [check(*p) for p in tests]
    assert res[1][1] == 0 and res[0][1] == 1 and res[2][1] == 252
    a, b, c = [sum(q) for q in zip(*res)]
    print(f"真导纳与子集和对照 {a} 组，成功路径 {b} 条，完整行列式严格下降 {c} 步")
