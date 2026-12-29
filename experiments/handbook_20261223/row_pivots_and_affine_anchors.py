"""有理数核验矩阵束主元、隐变量与仿射锚点基。"""

from fractions import Fraction as Q
from itertools import combinations, product
from random import Random


def dot(a, b):
    return sum(x*y for x, y in zip(a, b))


def norm(row):
    return max(map(abs, row))


def solve(rows):
    """行消元，返回行列式及逆矩阵。"""
    n = len(rows)
    a = [list(map(Q, w))+[Q(i == j) for j in range(n)] for i, w in enumerate(rows)]
    z = Q(1)
    for i in range(n):
        k = next((j for j in range(i, n) if a[j][i]), None)
        if k is None:
            return Q(0), []
        if k != i:
            a[k], a[i] = a[i], a[k]
            z = -z
        h = a[i][i]
        z *= h
        a[i] = [x/h for x in a[i]]
        for j in range(n):
            if j != i and a[j][i]:
                a[j] = [x-a[j][i]*y for x, y in zip(a[j], a[i])]
    return z, [w[n:] for w in a]


def maxbasis(rows):
    choice = None
    val = Q(0)
    for indices in combinations(range(len(rows)), len(rows[0])):
        d, inv = solve([rows[i] for i in indices])
        if abs(d) > val:
            val = abs(d)
            choice = indices, list(zip(*inv))
    indices, dual = choice
    assert all(abs(dot(row, col)) <= 1 for row in rows for col in dual)
    return indices, dual


def pencils():
    """多组病态基，选取两种来源的主元，都留出一列消去比例变化。"""
    rng = Random(1992)
    m = 4
    seen = set()
    total = 0
    for trial in range(10):
        w = [[rng.randint(-6, 6) for _ in range(m)] for _ in range(m)]
        v = [[rng.randint(-6, 6) for _ in range(m)] for _ in range(m)]
        for row in w+v:
            row[-1] = 10**23*row[0]+Q(row[-1], 10**12)
        for r in (Q(10**15), Q(-1, 10**15)):
            rows = w+[[x/r for x in row] for row in v]
            indices, dual = maxbasis(rows)
            j = [i for i, k in enumerate(indices) if k < m]
            if len(j) < 2:
                j = [i for i, k in enumerate(indices) if k >= m]
            seen.add(indices[j[0]]//m)
            j = j[:2]
            assert max(abs(dot(rows[(indices[k]+m) % (2*m)], dual[l]))
                       for k, l in product(j, repeat=2)) < Q(1, 8*m)
            for a in ([0]*m, [1, 2, 3, 4], [3, -5, -1, 0]):
                wa = [dot(row, a) for row in w]
                fixed = max(j, key=lambda k: abs(wa[indices[k] % m]))
                direction = dual[next(i for i in j if i != fixed)]
                wt = [dot(row, direction) for row in w]
                vt = [dot(row, direction) for row in v]
                sigmas = [0, -7, Q(1, 13)]+[(y-r*x)/z for x, y, z in zip(wt, vt, wa) if z]
                for sigma in sigmas:
                    d = [y-r*x-sigma*z for x, y, z in zip(wt, vt, wa)]
                    assert abs(r)*norm(wt)+norm(vt) <= 8*m*norm(d)
                    total += 1
    assert seen == {0, 1}
    return total


def anchors():
    """重建共同中心，逐行验证余量及工作点处的矩阵束。"""
    rng = Random(1994)
    eps = Q(1, 10**6)
    m = 3
    count = 0
    for case in range(12):
        center = [Q(rng.randrange(-10, 11), 3) for _ in range(2*m)]
        a = [[Q(1), Q(x), Q(x*x)] for x in range(1, 10)]
        weights = [Q(3**(i % 4), 2**(i % 3)) for i in range(len(a))]
        rates = [Q((-1)**i*(i+1)**3) for i in range(len(a))]
        raw = [[-r*t for t in v]+v for v, r in zip(a, rates)]
        constants = [-dot(row, center)+eps*w*Q(rng.randrange(-5, 6), 6)
                     for row, w in zip(raw, weights)]
        indices, dual = maxbasis([[z/b for z in row] for row, b in zip(raw, weights)])
        _, inv = solve([raw[i] for i in indices])
        x0 = [-dot(v, [constants[i] for i in indices]) for v in inv]
        err = [x-y for x, y in zip(center, x0)]
        for i, col in zip(indices, dual):
            assert tuple(x*weights[i] for x in [v[indices.index(i)] for v in inv]) == col
            assert dot(raw[i], x0)+constants[i] == 0
        for v, r, h in zip(a, rates, weights):
            w = [dot(col[:m], v) for col in dual]
            z = [dot(col[m:], v) for col in dual]
            assert norm([y-r*x for x, y in zip(w, z)]) <= h
            assert abs(dot(err[:m], v)) <= 2*m*eps*norm(w)
            assert abs(dot(err[m:], v)) <= 2*m*eps*norm(z)
            count += 1
    return count


if __name__ == "__main__":
    print(f"两种来源的主元、零向量与比例变化共核对 {pencils()} 组。")
    print(f"归一化行基、仿射中心和工作点误差共核对 {anchors()} 组。")
