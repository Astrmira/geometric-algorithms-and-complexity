"""中心点集的窄带计数、角区间扫描和奇数情形的相邻位置编码。"""
from collections import Counter
from fractions import Fraction
from itertools import combinations
from math import comb

from band import band_count
from corona_points import center, ray
from periodic import events
from verify_shortcuts import area, require


def count(J, steps, a, b):
    u = [int(i == a) for i in range(J+1)]
    for _ in range(steps):
        u = [0]+[u[i-1]+u[i+1] for i in range(1, J)]+[0]
    return u[b]


def fib(n):
    a, b = 0, 1
    for _ in range(n):
        a, b = b, a+b
    return a


def upper(K, p):
    h, odd = divmod(K, 2)
    J, c = K-2*p, h-p-2
    if c == -1:
        return odd
    if not odd:
        return count(J, K+2*c, c+2, c+2)
    if c == 0:
        return fib(K+2)+2*fib(K-2)
    return comb(2*c+3, c+1)*count(J, K+2*c+1, c+3, c+3)


def sectors(Q, K, p):
    """从一条选定射线开始，先按极角排序，再放进各个扇区。"""
    odd = K % 2
    step = 1 if odd else 2
    m = K//step
    angles = [ray(Fraction(step*i-p-odd, K)) for i in range(m+1)]
    d, e = angles[0]
    P = sorted((d*y-e*x, -d*x-e*y, x, y) for x, y in Q)
    arcs = events([(a, b) for a, b, x, y in P])
    H = [[] for _ in range(m)]
    s = 0
    for i, j in arcs:
        vec = P[j][2]-P[i][2], P[j][3]-P[i][3]
        while s < m and area((0, 0), angles[s+1], vec) > 0:
            s += 1
        require(s < m and area((0, 0), angles[s+1], vec) < 0)
        H[s].append((i, j))
    return H+[[(j, i) for i, j in S] for S in H]


def respects(n, K, p, H):
    h, odd = divmod(K, 2)
    c = h-2-p
    for s in range(0, len(H), 1+odd):
        f = [0]*n
        for u in range(len(H)//2):
            for i, j in H[(s+u) % len(H)]:
                f[j] = max(f[j], f[i]+1)
            if u % (1+odd) == 0 and max(f) > 1+c+u//(1+odd):
                return False
    return True


def encode(n, K, p, H):
    h, odd = divmod(K, 2)
    c = h-p-2
    B = h+c+odd
    X = [[0, 0] for _ in range(n)]
    codes = [[] for _ in X]

    def pad(i, d, val):
        while X[i][d] < val:
            X[i][d] += 1
            require(-c-1-odd <= X[i][0]-X[i][1] <= c+1)
            codes[i].append(d)

    for s in range(h*(1+odd)):
        for i in range(n):
            for d in (0, 1):
                pad(i, d, (s+odd*d)//(1+odd))
        for i, j in H[s]:
            pad(j, 0, X[i][0]+1)
            pad(i, 1, X[j][1]+1)
    for i, (x, y) in enumerate(X):
        require(max(x, y) <= B)
        while X[i] != [B, B]:
            d = int(X[i][0] > X[i][1])
            pad(i, d, X[i][d]+1)
    words = list(map(tuple, codes))
    for S in H[:h*(1+odd)]:
        require(all(words[i] != words[j] for i, j in S))
    bound = comb(2*c+3, c+1) if odd else 1
    require(max(Counter(words).values()) <= bound)
    return words


def odd_labels(n, K, H):
    """把长扇区的方向编号为偶数，再按模 K 读取。"""
    A = [None]*K
    for s in range(K):
        A[(2*s) % K] = H[2*s+1]
    eligible = [[True]*n for _ in range(K)]
    mark = [[False]*n for _ in range(K)]
    for t, S in enumerate(A):
        for x, y in S:
            eligible[t][y] = False
            eligible[(t+1) % K][x] = False
    for t in range(0, K-1, 2):
        for x, y in A[t]:
            if not eligible[t][x] or (t and mark[t-1][x]):
                mark[t+1][y] = True
    for t in range(K-2, 0, -2):
        for x, y in A[t]:
            if not eligible[t+1][y] or (t+2 < K and mark[t+2][y]):
                mark[t][x] = True
    for t in range(0, K, 2):
        for x in range(n):
            mark[t][x] = bool(eligible[t][x] and not (t and mark[t-1][x])
                              and not (t+1 < K and mark[t+1][x]))
    for t in range(K):
        require(all(not mark[t][x] or eligible[t][x] for x in range(n)))
        if t < K-1:
            require(all(mark[t][x] or mark[t+1][y] for x, y in A[t]))
    words = [tuple(int(m[x]) for m in mark) for x in range(n)]
    for w, r in Counter(words).items():
        require(all(i+j < 2 for i, j in zip(w, w[1:])))
        require(r <= (1 if w[0] or w[-1] else 1+w[1]+w[-2]))
    return words


def verify():
    for K in range(3, 40):
        for p in range(K//2):
            J = K-2*p
            W = band_count(K, p+1)
            require(2*W == sum(count(J, K, i, J-i) for i in range(1, J)))
            require(W <= upper(K, p))
            if J <= 4:
                require(W == upper(K, p))
            if J == 5:
                require(W == fib(K-1)+fib(K+1))
    print("窄带计数、反射迹、上下界及小带宽公式核验通过")
    tested = 0
    for K in range(4, 10):
        for p in range(K//2-1):
            Q = center((p,)*K)
            n = len(Q)
            H = sectors(Q, K, p)
            for s in range(0, len(H), 1+K % 2):
                G = H[s:]+H[:s]
                require(respects(n, K, p, G))
                encode(n, K, p, G)
                if K-2*p == 5:
                    odd_labels(n, K, G)
                tested += 1
    print("有理方向的点集和切口组合", tested)
    for K in (5, 7, 9, 11, 13, 15, 25, 51):
        p = (K-5)//2
        print("吸收边界间距为五，参数", K, "中心下界", band_count(K, p+1),
              "中心上界", upper(K, p))


if __name__ == "__main__":
    verify()
