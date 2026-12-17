"""分层匹配的整数与有理数检查，覆盖笔记 392 至 395 的有限计算。"""

from collections import Counter
from fractions import Fraction
from itertools import combinations
from math import gcd


def grid(width, height, slopes):
    """只保留不回绕且没有越过四列网格边界的四元组。"""
    return [
        (s, c) for s in slopes for c in range(height)
        if 0 <= c+(width-1)*s < height
    ]


def jac(width, height, edges):
    """按有向面积在标准网格上取精确微分。"""
    for s, c in edges:
        for j in range(width-2):
            z = {}
            for r, w in enumerate([1, -2, 1], j):
                k = 2*(r*height+c+r*s)
                z[k] = -s*w
                z[k+1] = w
            yield {i: v for i, v in z.items() if v}


def reduce_basis(basis, row):
    """整数行消元，每步除去整行公因子。"""
    while row:
        i = min(row)
        if i not in basis:
            basis[i] = row
            return
        t = basis[i]
        a, b = t[i], row[i]
        g = gcd(a, b)
        a //= g
        b //= g
        z = {j: a*row.get(j, 0)-b*t.get(j, 0) for j in row.keys() | t.keys()}
        z = {j: v for j, v in z.items() if v}
        g = gcd(*z.values())
        row = {j: v//g for j, v in z.items()} if g > 1 else z


def pinned(m):
    return {
        2*(r*m+u)+axis
        for r in range(4) for u in (0, m-1)
        for axis in (range(2) if r in (0, 3) else range(1))
    }


def rank(m, edges, remove=()):
    basis = {}
    for row in jac(4, m, edges):
        reduce_basis(basis, {i: x for i, x in row.items() if i not in remove})
    return len(basis)


def determinant(matrix):
    """无分数行列式消元，逐项检查整除。"""
    a = [r[:] for r in matrix]
    n = len(a)
    assert all(len(r) == n for r in a)
    last = sign = 1
    for p in range(n-1):
        k = next(i for i in range(p, n) if a[i][p])
        if k != p:
            a[p], a[k] = a[k], a[p]
            sign *= -1
        for i in range(p+1, n):
            for j in range(p+1, n):
                val = a[p][p]*a[i][j] - a[i][p]*a[p][j]
                assert val % last == 0
                a[i][j] = val//last
            a[i][p] = 0
        last = a[p][p]
    return sign*a[-1][-1]


def check_grid():
    cols = sorted(set(range(96))-pinned(12))
    mat = [
        [row.get(i, 0) for i in cols]
        for row in jac(4, 12, grid(4, 12, range(-2, 3)))
    ]
    det = abs(determinant(mat))
    assert det == 73429102497890304
    ranks = []
    edges = []
    for s in (0, 1, -1, 2, -2, 3, -3, 4, -4):
        edges.extend(grid(4, 16, [s]))
        ranks.append(rank(16, edges))
    assert ranks == [32, 58, 84, 104, 116, 116, 116, 116, 116]
    for m in range(4, 12):
        edges = grid(4, m, range(-m, m+1))
        total = rank(m, edges)
        removable = set()
        for e in edges:
            others = [f for f in edges if f != e]
            if rank(m, others) == total:
                removable.add(e)
                assert m == 11 and rank(m, others, pinned(m)) == 76
        if m <= 10:
            assert not removable
        else:
            assert total == 76 and len(removable) == 33
            assert set(edges) - removable == {
                (-1, 3), (-1, 10), (0, 0), (0, 1), (0, 9), (0, 10), (1, 0), (1, 7),
            }
    print("十二行固定坐标后行列式的绝对值", det)
    print("十六行逐层整数秩", ranks, "十一行可逐条删除的边数", len(removable))


def check_kernel():
    """逐个折点核核验。非负线性组合保持这些不等式。"""
    checked = 0
    for l in range(11):
        for r in range(l, 21):
            for t in range(-l, r+1):
                d = min(l+t, r-t)
                f = (l+t if t < 0 else 0) + (l if 0 <= 2*t <= l else 0)
                h = max(0, min(t, r-t))
                assert f+h <= 3*d and d <= 3*(f+h)
                for mid in range(-l+1, r):
                    lam = Fraction(mid+l, l+r)
                    val = min((1-lam)*(t+l), lam*(r-t))
                    assert min(lam, 1-lam)*d <= val <= d
                    checked += 1
    print("逐点折线核与内插误差核核对", checked, "项")


def check_lower():
    """用共同二次函数逐元组核对全部误差和跨层分离。"""
    m, ell, gap = 2048, 4, 10**6
    scale = 10**15
    buckets = {}
    occupied = {}
    step = 1
    count = 0
    while (ell-1)*step <= m//2:
        hits = set()
        for c in range(m-(ell-1)*step):
            seq = [c+j*step for j in range(ell)]
            y = [scale*u+u*u for u in seq]
            slopes = [(y[j]-y[i])//(j-i) for i, j in combinations(range(ell), 2)]
            lo, hi = min(slopes), max(slopes)
            assert (hi-lo)*(ell-1) <= 200*ell*ell*step*step
            for i, j, k in combinations(range(ell), 3):
                err = Fraction((k-j)*y[i]+(j-i)*y[k], k-i) - y[j]
                assert err == (j-i)*(k-j)*step*step
                assert step*step <= err <= ell*ell*step*step
            for label in enumerate(seq):
                assert label not in hits
                hits.add(label)
                for a, b in occupied.get(label, []):
                    assert lo-b >= gap*max(hi-lo, b-a)
                occupied.setdefault(label, []).append((lo, hi))
            count += 1
        if buckets:
            assert min(step*step-2*b for b in buckets.values()) >= 0
        buckets[step] = ell*ell*step*step
        step *= 4*ell
    print("共同二次函数的分离层数", len(buckets), "合格元组", count)


def check_local():
    """同一份四列标号上逐一核验小表的满行秩与齐次斜率可分性。"""
    p, ell = 5, 4
    table = [tuple(r*p+(c+r*s) % p for r in range(ell)) for s in range(p) for c in range(p)]
    assert all(len(set(a) & set(b)) <= 1 for a, b in combinations(table, 2))
    used = Counter()
    for size in (1, 2, 3):
        for edges in combinations(table, size):
            basis = {}
            for i, e in enumerate(edges):
                for r, v in enumerate(e):
                    # 横坐标放大一千倍，使每一列内的标号也互异。
                    x = 1000*r+v % p
                    row = {v: 1, ell*p+2*i: -x, ell*p+2*i+1: -1}
                    reduce_basis(basis, {j: val for j, val in row.items() if val})
            assert len(basis) == size*ell
            for i, j in combinations(range(size), 2):
                b = basis.copy()
                reduce_basis(b, {ell*p+2*i: 1, ell*p+2*j: -1})
                assert len(b) == len(basis)+1
            used[size] += 1
    print("逐份核对小表的线性条件", dict(used))


if __name__ == "__main__":
    check_grid()
    check_kernel()
    check_lower()
    check_local()
