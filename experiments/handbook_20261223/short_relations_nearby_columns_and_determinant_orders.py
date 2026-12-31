"""核对关系格高度、圆核的系数比较与多项式矩阵的消失阶数。"""
from fractions import Fraction as F
from itertools import combinations, product
from math import comb, gcd
from random import Random


def determinant(a):
    if not a:
        return 1
    n = len(a)
    return sum((-1)**j * a[0][j] * determinant(
        [r[:j]+r[j+1:] for r in a[1:]]) for j in range(n))


def minor(a, rows, cols):
    return determinant([[a[i][j] for j in cols] for i in rows])


def primitive_volume(a):
    minors = [minor(a, range(len(a)), cols)
              for cols in combinations(range(len(a[0])), len(a))]
    index = gcd(*minors)
    return index, sum(x*x for x in minors)


def volume():
    rng = Random(2300)
    checked = common = 0
    for _ in range(600):
        a = [[rng.randrange(-7, 8) for _ in range(3)] for _ in range(2)]
        index, size = primitive_volume(a)
        if not index:
            continue
        # 两行的本原法向量给出一维核格。再以可逆整数左乘改变像格的指数。
        normal = [(-1)**j * minor(a, [0, 1], [k for k in range(3) if k != j]) // index
                  for j in range(3)]
        assert gcd(*normal) == 1
        assert all(sum(u*v for u, v in zip(r, normal)) == 0 for r in a)
        change = [[2, -1], [3, 5]]
        b = [[sum(c*t for c, t in zip(row, col)) for col in zip(*a)] for row in change]
        d, z = primitive_volume(b)
        assert d == 13*index
        assert F(z, d*d) == F(size, index*index) == sum(x*x for x in normal)
        checked += 1
        common += index > 1
    return checked, common


def fourier():
    count = 0
    for b in [4, 5, 8, 11, 16, 23, 40, 53, 128, 257]:
        # 去掉公共分母后作精确整数卷积。
        data = {k: b-abs(k) for k in range(1-b, b)}
        for k in range(1-2*b, 2*b):
            val = sum(d*data.get(k-l, 0) for l, d in data.items())
            assert 0 <= b*b*data.get(k, 0) <= 64*val
            count += 1
    return count


def nearby():
    tested = 0
    for n in range(3, 12):
        for c in (2, 3, 7, 13):
            # 正交补是长本原向量，最后一个单位向量与原空间相距很小。
            normal = [c**i for i in reversed(range(n))]
            assert gcd(*normal) == 1
            a = [[int(i == j)-c*int(i == j+1) for i in range(n)] for j in range(n-1)]
            assert all(sum(u*v for u, v in zip(row, normal)) == 0 for row in a)
            dist2 = F(1, sum(x*x for x in normal))
            assert dist2 < F(1, c**(2*n-2))
            # 最后一个方向补维，前面的三角子式等于一。
            assert all(a[i][i] == 1 and not any(a[i][:i]) for i in range(n-1))
            tested += 1
    return tested


def order():
    count = changes = 0
    rng = Random(2306)
    for n in range(2, 6):
        for rank in range(1, n+1):
            for _ in range(20):
                # 两个矩阵分别作为常数部分及增量的一次项。
                u = [[rng.randrange(-2, 3) for _ in range(rank)] for _ in range(n)]
                v = [[rng.randrange(-2, 3) for _ in range(n)] for _ in range(rank)]
                a = [[sum(x*y for x, y in zip(row, col)) for col in zip(*v)] for row in u]
                b = [[rng.randrange(-2, 3) for _ in range(n)] for _ in range(n)]
                coeff = [0]*(n+1)
                for mask in product((0, 1), repeat=n):
                    data = [[(b if mask[j] else a)[i][j] for j in range(n)] for i in range(n)]
                    coeff[sum(mask)] += determinant(data)
                assert not any(coeff[:n-rank])
                changes += bool(rank < n and any(coeff))
                for t in [-1, 1, 3]:
                    val = [[x+t*y for x, y in zip(r, s)] for r, s in zip(a, b)]
                    assert determinant(val) == sum(x*t**i for i, x in enumerate(coeff))
                count += 1
    return count, changes


def restricted():
    count = 0
    rng = Random(2304)
    for _ in range(60):
        a = [[rng.randrange(-3, 4) for _ in range(5)] for _ in range(4)]
        left = [[rng.randrange(-3, 4) for _ in range(4)] for _ in range(2)]
        right = [[rng.randrange(-3, 4) for _ in range(5)] for _ in range(2)]
        projected = [[sum(l[i]*a[i][j]*r[j] for i, j in product(range(4), range(5)))
                      for r in right] for l in left]
        total = sum(minor(left, range(2), ii)*minor(a, ii, jj)*minor(right, range(2), jj)
                    for ii in combinations(range(4), 2) for jj in combinations(range(5), 2))
        assert determinant(projected) == total
        for mat in (left, right):
            w = len(mat[0])
            values = [minor(mat, range(2), ii) for ii in combinations(range(w), 2)]
            assert sum(map(abs, values))**2 <= comb(w, 2)*sum(x*x for x in values)
        count += 1
    return count


if __name__ == "__main__":
    print("核格高度与原像格带公因子的检查数", volume())
    print("圆核及其平方的逐频率比较数", fourier())
    print("短整向量贴近原空间并补维的组数", nearby())
    print("行列式消失阶检查数及发生增秩的组数", order())
    print("双侧限制后按子式展开的一致性检查数", restricted())
