"""用有理数和整数核对两次三阶微分、梯度、交错和及相位矩阵。"""

from collections import Counter
from fractions import Fraction as F
from itertools import combinations, product
from math import comb


def derivative(poly, axis):
    out = Counter()
    for ex, a in poly.items():
        if ex[axis]:
            ix = list(ex)
            ix[axis] -= 1
            out[tuple(ix)] += ex[axis]*a
    return out


def dx(poly):
    return derivative(poly, 0)


def dy(poly):
    out = derivative(poly, 1)
    for (i, j, k), a in derivative(poly, 2).items():
        out[i+1, j, k] -= a
    return out


def change_sides(poly):
    # 对偶化，常数项以外也暂不交换边的计分正负。
    out = Counter()
    for (r, j, k), a in poly.items():
        for v in range(k+1):
            out[j+v, r+v, k-v] += (-1)**k*a*comb(k, v)
    return out


def evaluate(poly, x, s, b):
    return sum(a*x**r*s**j*b**k for (r, j, k), a in poly.items())


def index_triples(d):
    for r in range(d+1):
        for j in range(d+1-r):
            for k in range(d+1-r-j):
                yield r, j, k


def monomial_test(d):
    # 以稀疏列消元。所有运算均为有理数。
    pivots = {}
    for idx in index_triples(d):
        r, j, k = idx
        p = Counter({idx: 1})
        assert p == change_sides(change_sides(p))
        assert dx(change_sides(p)) == change_sides(dy(p))
        assert dy(change_sides(p)) == change_sides(dx(p))
        if r == 0 or k == 0 and j <= r:
            continue
        a, b = dx(dx(dy(p))), dy(dy(dx(p)))
        col = {(i, key): F(t) for i, f in enumerate((a, b))
               for key, t in f.items() if t}
        while col:
            u = min(col)
            k0 = col[u]
            if u not in pivots:
                pivots[u] = {key: coef/k0 for key, coef in col.items()}
                break
            for key, coef in pivots[u].items():
                col[key] = col.get(key, 0)-k0*coef
                if not col[key]:
                    del col[key]
        assert col
    for v in range(1+d//2):
        for u in range(1+d-2*v):
            p = Counter({(u+j, j, v-j): comb(v, j) for j in range(v+1)})
            assert not any(dx(dx(dy(p))).values())
            assert not any(dy(dy(dx(p))).values())
    expected = comb(d+3, 3)-comb(d+2, 2)-sum(d-2*v+1 for v in range(1+d//2))+1
    assert len(pivots) == expected
    return expected


def gradient_test():
    seen = 0
    for idx in index_triples(7):
        p = Counter({idx: 1})
        h = dy(p)
        for x, s, b in ((F(2), F(3), F(-1)), (F(-1, 3), F(1, 2), F(1, 5))):
            def speed(z):
                return ((evaluate(h, x, s, b)-evaluate(h, z, s, b))/(x-z)
                        + evaluate(derivative(p, 2), x, s, b))
            for z in (x-1, x+1, x+3):
                # 沿过第二点的直线族直接微分。
                ds = derivative(p, 1)
                db = derivative(p, 2)
                term = (evaluate(ds, x, s, b)-evaluate(ds, z, s, b)
                        -z*(evaluate(db, x, s, b)-evaluate(db, z, s, b)))/(x-z)
                assert term == speed(z)
            # 拉格朗日基在 x 处的导数。
            nodes = [x+i for i in range(1, 9)]
            value = 0
            for u in nodes:
                basis = F(1)
                for v in nodes:
                    if u != v:
                        basis *= (x-v)/(u-v)
                value += speed(u)*basis*sum(1/(x-v) for v in nodes if v != u)
            assert 2*value == evaluate(dx(dx(h)), x, s, b)
            seen += 1
    return seen


def area_recovery():
    # 三个参照点所得的线性方程，含无界的两个端点值。
    refs = [(1, 1), (3, 2), (-2, 5), (4, -4), (2, 8)]
    count = 0
    for triple in combinations(refs, 3):
        def det(mat):
            a, b, c = mat
            return sum(a[i]*(b[(i+1) % 3]*c[(i+2) % 3]
                             - b[(i+2) % 3]*c[(i+1) % 3]) for i in range(3))
        matrix = [[-w, z, 1] for z, w in triple]
        delta = det(matrix)
        if delta == 0:
            continue
        x, y, u = 7, -3, 10**70+51
        rhs = []
        for j, (z, w) in enumerate(triple):
            s = F(y-w, x-z)
            b = w-z*s
            v = 13**100+j
            uq = 10**80-17*j
            kp, kq = u-v-x*b, uq-v-z*b
            assert (x-z)*b == x*w-z*y
            rhs.append(uq+kp-kq)
        values = []
        for col in range(3):
            new = [row[:] for row in matrix]
            for j in range(3):
                new[j][col] = rhs[j]
            values.append(det(new)/delta)
        assert tuple(values) == (x, y, u)
        count += 1
    assert count
    return count


def walk_test():
    # 相位取半整数频率，因此只出现正负一。
    points = list(product(range(3), range(4)))
    lines = list(product([-2, -1, 0, F(1, 2), 1, 2], range(-1, 5)))
    n = len(points)
    adj = [[] for _ in range(n+len(lines))]
    for i, (x, y) in enumerate(points):
        for j, (s, b) in enumerate(lines, n):
            if y == s*x+b:
                adj[i].append((j, x*b))
                adj[j].append((i, -x*b))
    sums = Counter()
    def paths(start, curr, total, prefix):
        if len(prefix) == 9:
            if curr == start:
                row = [points[i] for i in prefix[::2]]
                area = sum(x*w-z*y for (x, y), (z, w) in zip(row, row[1:]))
                assert area == total
                mid = prefix[3:5]
                left = sum(dict(adj[i])[j] for i, j in zip(prefix[:3], prefix[1:4]))
                right = sum(dict(adj[i])[j] for i, j in zip(prefix[:4:-1], prefix[-2:3:-1]))
                assert left+dict(adj[mid[0]])[mid[1]]-right == total
                sums[area] += 1
            return
        for j, w in adj[curr]:
            paths(start, j, total+w, prefix+[j])
    for i in range(n):
        paths(i, i, 0, [i])
    assert any(x % 2 for x in sums)
    for freq in (0, 1):
        a = [{j: (-1)**((freq*w) % 2) for j, w in neighbors} for neighbors in adj[:n]]
        g = [[sum(x*q.get(j, 0) for j, x in p.items()) for q in a] for p in a]
        square = [[sum(u*v for u, v in zip(p, q)) for q in g] for p in g]
        trace = sum(v*v for row in square for v in row)
        assert trace == sum((-1)**((freq*t) % 2)*cnt for t, cnt in sums.items())
        assert sum(square[i][j]*g[i][j] for i in range(n)
                   for j in range(n)) >= sum(len(p)**3 for p in a)
    return sum(sums.values()), len(sums)


if __name__ == "__main__":
    print("次数二至十的多项式商空间维数", [monomial_test(d) for d in range(2, 11)])
    print("梯度与差商导数的有理样本数", gradient_test())
    print("三点反解的非奇异参照组数", area_recovery())
    print("八步闭游走与两倍有向面积值的个数", *walk_test())
    assert 16*(3*F(1, 1000)+6*F(1, 100)) == F(126, 125) < F(5, 3)
    print("反解和四轮更新后的合并组指数", "126/125")
