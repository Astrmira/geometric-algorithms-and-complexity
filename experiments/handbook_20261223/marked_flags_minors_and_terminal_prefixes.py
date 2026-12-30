"""精确复算续加坐标、按子式转移、两套旗的差别及参照前缀计数。"""
from collections import Counter
from fractions import Fraction
from itertools import combinations, permutations, product


def det(matrix):
    """沿最稀疏的行递归。"""
    if not matrix:
        return 1
    r = min(range(len(matrix)), key=lambda i: sum(bool(x) for x in matrix[i]))
    return sum((-1)**(r+c)*value*det([row[:c]+row[c+1:]
                                       for k, row in enumerate(matrix) if k != r])
               for c, value in enumerate(matrix[r]) if value)


def minor(matrix, cols):
    return det([[row[c] for c in cols] for row in matrix])


def rank(matrix):
    a = [list(map(Fraction, row)) for row in matrix]
    r = 0
    for col in range(len(a[0])):
        i = next((i for i in range(r, len(a)) if a[i][col]), None)
        if i is None:
            continue
        a[i], a[r] = a[r], a[i]
        for i in range(r+1, len(a)):
            if a[i][col]:
                q = a[i][col]/a[r][col]
                a[i] = [x-q*y for x, y in zip(a[i], a[r])]
        r += 1
    return r


def old(x):
    """自由坐标为 x,z，取真值 z=x³。"""
    return [[x, 1, 0, 0], [x**3, 0, x, 1]]


def extended(x):
    return [row+[0, 0] for row in old(x)] + [[0, x*x, 0, -1, x, 1]]


def substitutes():
    xs = list(range(-4, 5))
    pairs = list(combinations(range(4), 2))
    pl = [[minor(old(x), c) for c in pairs] for x in xs]
    d = rank(pl)
    assert d == 4
    count = 0
    for anchors in combinations(range(len(xs)), d):
        assert rank([pl[i] for i in anchors]) == d
    for x, y in permutations(xs, 2):
        rows = extended(x)[:2]+extended(y)
        assert abs(det(extended(x)+extended(y))) == abs(x-y)**3
        for cols in combinations(range(6), 5):
            z = 0
            for a, b in combinations(range(5), 2):
                remain = [c for i, c in enumerate(cols) if i not in (a, b)]
                z += ((-1)**(a+b+1)*minor(rows[:2], (cols[a], cols[b]))
                      * minor(rows[2:], remain))
            assert z == minor(rows, cols)
            count += 1
    return count


def two_families():
    """每一族内的两项横截，换成跨族配对后全部降秩。"""
    def a(x):
        return [[x, 1]+[0]*4, [0, 0, 1, x, 0, 0], [0, 0, 0, 0, 1, x]]

    def b(y):
        return [[y, 1]+[0]*4, [0, 0, 1, 0, y, 0], [0, 0, 0, 1, 0, y]]

    count = 0
    for x, y in permutations(range(8), 2):
        assert rank(a(x)+a(y)) == rank(b(x)+b(y)) == 6
        assert rank(a(x)+b(y)) == 5
        count += 1
    return count


def change():
    count = 0
    for xp, xq, si, sj in product(range(-3, 4), repeat=4):
        if xp == xq or si == sj:
            continue
        bj = xp*xq+1
        yp = bj+sj*xq+si*(xp-xq)
        assert Fraction(yp-bj-si*xp, sj-si) == xq
        assert Fraction(yp-bj-sj*xq, xp-xq) == si
        count += 1
    return count


def prefixes():
    """逐层标出高补法数前缀。"""
    k, b = 4, 8
    forbidden = [x for x in product(range(b), repeat=k)
                 if all(t < b//2 for t in x)]
    forbidden.pop()
    tables = [Counter(x[:l] for x in forbidden) for l in range(k+1)]
    caps = [(b//2)**(k-l) for l in range(k+1)]
    assert tables[0][()] < caps[0]
    for l in range(k):
        for y in product(range(b), repeat=l):
            if tables[l][y] < caps[l]:
                bad = sum(tables[l+1][y+(a,)] >= caps[l+1] for a in range(b))
                assert bad*caps[l+1] < caps[l]
    for a, b in product(range(21), repeat=2):
        t = a+b+1
        assert (t*t+4*t) - t*(4+a+b) == t
    return len(forbidden)


if __name__ == "__main__":
    n, m, w, z = substitutes(), two_families(), change(), prefixes()
    print(f"子式展开 {n} 组，跨族降秩 {m} 组，换元 {w} 组，禁止前缀的末层有 {z} 项。")
