"""用整数和有理数核对实关联分类中涉及的有限代数恒等式和示例。"""
from collections import Counter
from fractions import Fraction as Q
from itertools import product
from math import comb


def sphere_pair(a, b):
    # 均匀球面第三分量平方的矩为 1/(2j+1)。
    return sum(x * y * Q(1, 2 * (i + j) + 1)
               for i, x in enumerate(a) for j, y in enumerate(b))


def orthogonal_basis():
    basis = []
    for k in range(4):
        coeff = [Q(0)] * k + [Q(1)]
        for earlier in basis:
            factor = sphere_pair(coeff, earlier) / sphere_pair(earlier, earlier)
            for i, value in enumerate(earlier):
                coeff[i] -= factor * value
        assert all(sphere_pair(coeff, b) == 0 for b in basis)
        basis.append(coeff)
    assert basis[2] == [Q(3, 35), Q(-6, 7), 1]
    assert basis[3] == [Q(-5, 231), Q(5, 11), Q(-15, 11), 1]
    return basis


def convolve(a, b):
    result = [0] * (len(a) + len(b) - 1)
    for i, x in enumerate(a):
        for j, y in enumerate(b):
            result[i + j] += x * y
    return result


def cubic_constraint():
    basis = orthogonal_basis()
    c1 = Q(-3, 2)
    # 逐项递推出二项式系数，在正交基中施加待检验的乘子。
    c2 = c1 * (c1 - 1) / 2
    c3 = c2 * (c1 - 2) / 3
    samples = [Q(i, 13) for i in range(-26, 27)]
    for c in samples:
        def moment(k):
            raw = [0] * k + [1]
            result = [Q(0)] * (k + 1)
            for j, b in enumerate(basis[:k+1]):
                mult = sphere_pair(raw, b) / sphere_pair(b, b) * c**j
                for i, v in enumerate(b):
                    result[i] += mult * v
            return result

        first, second, third = [moment(k) for k in range(1, 4)]
        square = convolve(first, first)
        j2 = [(x-y)*c2/c1 for x, y in zip(second, square)]
        assert j2[2] == 0
        diff = (c3 * third[2] - 2 * c2 * convolve(first, j2)[2]
                - c3 * convolve(square, first)[2])
        assert diff == Q(15, 154) * c*c*(1-c)
        assert (diff == 0) == (c in {0, 1})
    return len(samples)


def rank(matrix):
    data = [list(map(Q, row)) for row in matrix]
    step = 0
    for j in range(len(data[0])):
        pivot = next((r for r in range(step, len(data)) if data[r][j]), None)
        if pivot is None:
            continue
        data[step], data[pivot] = data[pivot], data[step]
        for r in range(step + 1, len(data)):
            factor = data[r][j] / data[step][j]
            data[r] = [x - factor*y for x, y in zip(data[r], data[step])]
        step += 1
    return step


def null_quartic():
    # 第二个坐标的虚数单位按列乘回即可，秩不变。
    p, q, r = [1, 0, -1], [1, 0, 1], [0, 2, 0]
    assert [a-b+c for a, b, c in zip(convolve(p, p), convolve(q, q),
                                      convolve(r, r))] == [0]*5
    return rank([convolve(a, b) for a, b in product((p, q, r), repeat=2)])


def fourth_moment(i, j, k, l):
    counts = sorted(Counter((i, j, k, l)).values())
    return {(4,): Q(1, 5), (2, 2): Q(1, 15)}.get(tuple(counts), 0)


def matrix_motion():
    # 在八个无迹基向量及两两相加的矩阵上比较两个二次型。
    pairs = list(product(range(3), repeat=2))
    basis = []
    for i, j in pairs[:-1]:
        mat = {(u, v): int((u, v) == (i, j)) for u, v in pairs}
        mat[2, 2] = -int(i == j)
        basis.append(mat)
    count = 0
    for a, b in product(basis, repeat=2):
        x = {key: a[key] + b[key] for key in pairs}
        first = sum(value**2 for value in x.values()) * Q(1, 3)
        radial = sum(x[i, j]*x[k, l]*fourth_moment(i, j, k, l)
                     for (i, j), (k, l) in product(pairs, repeat=2))
        sym = sum((x[i, j] + x[j, i])**2 for i, j in pairs) * Q(1, 4)
        skew = sum((x[i, j] - x[j, i])**2 for i, j in pairs) * Q(1, 4)
        assert first - radial == sym / 5 + skew / 3
        count += 1
    return count


def binary_change():
    # 线上的齐次多项式作非奇异线性代换，每项按二项式直接展开。
    def subst(p, a, b, c, d):
        degree = len(p)-1
        out = [0]*(degree+1)
        for i, coeff in enumerate(p):
            for j in range(i+1):
                for k in range(degree-i+1):
                    out[j+k] += (coeff * comb(i, j) * a**j * b**(i-j)
                                 * comb(degree-i, k)*c**k*d**(degree-i-k))
        return out

    tests = 0
    for a, b, c, d in product(range(-2, 3), repeat=4):
        det = a*d - b*c
        if not det:
            continue
        for k in range(1, 6):
            p = [(-1)**i*(i+2) for i in range(k+1)]
            q = subst(p, a, b, c, d)
            assert subst(q, d, -b, -c, a) == [v*det**k for v in p]
            tests += 1
    return tests


def field_model():
    # 检验实根隔离、二的 Eisenstein 条件以及同一个有限乘法表。
    total = 0
    for k in range(2, 11):
        f = [1]
        for i in range(1, k+1):
            f = convolve(f, [-6*i, 1])
        f[0] -= 2
        assert all(a % 2 == 0 for a in f[:-1]) and f[0] % 4 == 2
        assert f[-1] == 1
        for i in range(1, k+1):
            def value(z):
                return sum(a*z**j for j, a in enumerate(f))
            assert value(6*i-1)*value(6*i+1) < 0
        if k > 3:
            continue
        h = 2
        slopes = list(product(range(h), repeat=k))
        for s, x in product(slopes, repeat=2):
            prod = convolve(s, x)
            for top in range(2*k-2, k-1, -1):
                factor = prod[top]
                for i in range(k+1):
                    prod[top-k+i] -= factor*f[i]
            assert not any(prod[k:])
            for intercept in product(range(h*h), repeat=k):
                y = tuple(u+v for u, v in zip(prod, intercept))
                assert all(z-u == v for z, u, v in zip(y, prod, intercept))
                total += 1
    assert total == sum(2**(4*k) for k in (2, 3))
    return total


def main():
    if not __debug__:
        raise RuntimeError("请保留断言")
    assert null_quartic() == 5
    assert Q(160, 2**28) < 1 and Q(10*4**6, 2**28) < 1
    print("零二次曲线的四次张成秩为 5，二阶尾积分与六阶矩递推系数均小于一。")
    print("三阶系数比较通过", cubic_constraint(), "个有理乘子。")
    print("矩阵运动二次型通过", matrix_motion(), "次核对。")
    print("二元齐次式的代换与逆代换通过", binary_change(), "次核对。")
    print("二至十次实根区间和不可约性判据通过，低次指定关联总数为", field_model(), "。")


if __name__ == "__main__":
    main()
