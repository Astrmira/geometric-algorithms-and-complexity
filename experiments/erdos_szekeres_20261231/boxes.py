"""核对长方体、插入高度的上链、三列有序匹配使用的下链与有限上界。"""
from itertools import combinations, combinations_with_replacement, product
from math import comb, isqrt
from verify_shortcuts import require


def grid_bound(d, m):
    """不含二元长方体时，按共同前缀的二次不等式递推。"""
    if m < 2:
        return m**d
    z = 1
    for j in range(2, d+1):
        p = m**(j-1)
        z = min(p*m, (p+isqrt(p*p+4*p*m*(m-1)*z))//2)
    return z


def bounds(a, b, g):
    require(2 <= a <= b and 1 <= g < a)
    full = comb(a+b, a)
    low = sum(comb(a+b-g-1, i) for i in range(a-g-1, a+1))
    require(full-low == sum((comb(g+1, j)-1)*comb(a+b-g-1, a-j)
                            for j in range(1, g+1)))
    m = max(0, b-2*g+1)
    good = max(0, comb(m, a-1)-comb(g+1, 2)*grid_bound(a-1, m))
    upper = full-(g*good+a-1)//a
    require(low <= upper <= full)
    return low, upper, full


def possible(p, q):
    """逐列包含时，任一条实际边的标签必在这里。"""
    require(len(p) == len(q) and max(x-y for x, y in zip(p, q)) <= 0 and p != q)
    return [(j, c) for j, (x, y) in enumerate(zip(p, q))
            for c in range(x+1, y+1)]


def cup(chain, jump, column, limit=None):
    prev = None
    for i, (p, q) in enumerate(zip(chain, chain[1:])):
        e = [c for j, c in possible(p, q) if i != jump or j == column]
        require(e and (prev is None or prev >= max(e)))
        prev = min(e)
    if limit is not None:
        require(len(chain) == limit+1)


def box(low, high, shift, L, top):
    d = len(low)
    def C(t):
        return tuple(x+r for x, r in zip(t, shift))+(L,)
    def T(t):
        return (top,)+t
    for j in range(d+1):
        t = low[:j]+high[j:]
        prefix = [C(high[:k]+t[k:]) for k in range(j+1)]
        tail = [T(t[:k]+low[k:]) for k in range(j, d+1)]
        cup(prefix+tail, j, j, d+1)


def insertion(t, b):
    L = [tuple(sorted(t+(y,), reverse=True)) for y in range(b+1)]
    for i, j, k in combinations(range(b+1), 3):
        left = [x for x, c in possible(L[i], L[j])]
        right = [x for x, c in possible(L[j], L[k])]
        require(min(left) >= max(right))


def central(l, h, p, s, y, a, c, L, top):
    """两行共用一对标记位置时，按中心边的列号核对三步下链。"""
    def C(t, x):
        return (t, x, L)
    def T(t, x):
        return (top, t, x)
    X, Y = C(h, p), T(l, y)
    for j in {k for k, r in possible(X, Y)}:
        W = [(X, Y, T(h, y), T(h, c)),
             (C(l, p), X, Y, T(l, a)),
             (C(l, s), C(h, s), X, Y)][j]
        cup(W, j, j, 3)


def verify():
    total = 0
    for d in range(1, 7):
        low = tuple(range(10*d, 0, -10))
        high = tuple(x+3 for x in low)
        for shift in product((-1, 0, 1, 3), repeat=d):
            box(low, high, shift, 1, 10*d+10)
            total += 1
    print("含整数偏移的长方体核对", total, "组")
    total = 0
    for d in range(1, 5):
        for t in combinations_with_replacement(range(8), d):
            insertion(t[::-1], 7)
            total += 1
    print("插入高度后允许中间缺项的上链", total, "组")
    total = 0
    for L in (0, 1):
        for s, p in combinations(range(2, 9), 2):
            for l, h in combinations(range(p, 10), 2):
                for y in range(L, s+2):
                    for a, c in product(range(y+1, min(p+1, l)+1), range(y+1, p+2)):
                        central(l, h, p, s, y, a, c, L, 10)
                        total += 1
    print("三步下链的中心边", total, "组")
    for a in range(2, 12):
        for g in range(1, a):
            for b in (*range(a, 100), 1000, 10000):
                bounds(a, b, g)
    for b in (10, 100, 1000):
        lo, hi, full = bounds(3, b, 2)
        print("上链上限", b, "构造", lo, "有限上界", hi, "杯帽界", full)


if __name__ == "__main__":
    verify()
