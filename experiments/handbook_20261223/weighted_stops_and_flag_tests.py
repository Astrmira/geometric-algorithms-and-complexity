"""第 1840、1841 篇。有序展开的权矩阵恒等式和两端读数的系数。"""
from fractions import Fraction as F
from itertools import permutations
from random import Random


def ordered_cost(rng, n, g):
    # 向量有 n 个可继续方向和 g 个例外方向，逐个输入基向量构造对称输出。
    m = n+g
    weights = [F(rng.randrange(1, 20), rng.randrange(1, 10)) for _ in range(n)]
    tensors = []
    for _ in range(n):
        values = {(i, j): rng.randrange(-5, 6) for i in range(m) for j in range(i, m)}
        tensors.append([[values[min(i, j), max(i, j)] for j in range(m)] for i in range(m)])
    maps = []
    for values in tensors:
        matrix = [[F(0)]*m for _ in range(m)]
        for i in range(n):
            for j in range(m):
                factor = 2*weights[j]/(weights[i]+weights[j]) if j < n else 2
                matrix[i][j] = factor*values[i][j]
        for i in range(m):
            for j in range(m):
                expected = values[i][j] if min(i, j) < n else 0
                assert matrix[i][j]+matrix[j][i] == 2*expected
        maps.append(matrix)
    for a in range(n):
        for b in range(a+1):
            left = sum(weights[i]*maps[a][i][j]*maps[b][i][j]
                       for i in range(n) for j in range(m))
            right = sum(2*weights[i]*weights[j]/(weights[i]+weights[j])
                        * tensors[a][i][j]*tensors[b][i][j]
                        for i in range(n) for j in range(n))
            right += sum(4*weights[i]*tensors[a][i][j]*tensors[b][i][j]
                         for i in range(n) for j in range(n, m))
            assert left == right


def third_moments():
    for second, third, expected in [(F(1, 5), F(1, 7), F(16, 945)),
                                    (F(1, 6), F(1, 10), F(1, 135))]:
        assert third-second+F(2, 27) == expected > 0


def mixed_coefficient(rng):
    # 用两个独立的三点均匀模型检验同端、异端系数。每对在不同下标上均匀。
    pairs = list(permutations(range(3), 2))

    def centered():
        x, y = rng.randrange(-6, 7), rng.randrange(-6, 7)
        return x, y, -x-y

    def inner(v, w):
        return F(sum(a*b for a, b in zip(v, w)), 3)

    for _ in range(250):
        z, b, h, k, residual = (centered() for _ in range(5))
        length = 0
        comm = 0
        for p, q in pairs:
            for i, j in pairs:
                value = b[p]+residual[i]
                length += value*h[i]*z[p]*k[i]
                comm += value*h[j]*(z[p]*k[j]-k[i]*z[q])
        expected = inner(z, b)*inner(h, k)
        assert F(length, len(pairs)**2) == expected
        assert F(comm, 2*len(pairs)**2) == F(3, 8)*expected


def main():
    if not __debug__:
        raise RuntimeError("核验时必须保留断言")
    rng = Random(1841)
    for n in range(1, 8):
        for g in range(4):
            for _ in range(3):
                ordered_cost(rng, n, g)
    print("84 组有序展开的对称化与权矩阵逐项恒等式通过。")
    third_moments()
    mixed_coefficient(rng)
    print("实复轴向三阶中心矩为正，250 组两端混合矩的长度系数为一、交换子系数为八分之三。")
    alpha = F(3, 4)
    assert alpha/2 == F(1, 2)-alpha/6 == F(3, 8)
    assert F(1, 2)-F(3, 7)/6 == F(3, 7)
    print("两组指数取值分别在七分之三和八分之三处平衡。")


if __name__ == "__main__":
    main()
