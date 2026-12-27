"""核对分层排序数字、二次投影、前缀费用和三重对数的幂次。"""
from collections import Counter
from fractions import Fraction as Q
from itertools import product

from optimal_gaussian_and_gram_shells import Box, log, parameters


def powers():
    beta = Box("1.94007", "1.94008")
    t = Box("0.5414", "0.5415")
    _, _, _, _, _, _, _, rho, alpha, z = parameters(beta, t)
    f = 3 * (1 + 2 * rho)
    w = (1 - rho).square() / 3
    u = z + f * alpha.square()
    y = 1 + u - 2 * f * alpha / 3
    p = log(u) / 2 - log(w) / 4
    v = 2 * p / 3 - log(y) / 2
    assert Q("0.81") < p.l and p.h < Q("0.83")
    assert v.l > Q("0.39")
    assert (4 * y - (4 + u - 4 * f * alpha / 3)).l > 2
    # 总记录数、平移数、各组上界和进位预留分别贡献相应的多项式因子。
    delta = Q(1, 4)
    cost = 2 * delta - Q(1, 2) + Q(1, 2) + 2 * delta
    translations = -Q(5, 4) + 2 * delta / 3
    assert cost == 1 and translations == -Q(13, 12)
    exponent = 4 + cost - beta * translations + 3 * log(2) / log(3)
    assert Q("8.9944") < exponent.l and exponent.h < Q("8.9946")
    print("费用指数在 8.9944 与 8.9946 之间，严格小于九。区间长度及平方项均有严格余量。")


def digits(width):
    """先放整块倍数，再利用块内的互异余数。"""
    cut = width.bit_length()
    size = 1 << cut
    return [(k + 1) * size if k < cut else cut * size + k - cut + 1
            for k in range(width)]


def tag_check():
    for width in range(7, 600):
        pos = digits(width)
        assert pos[-1] < 2**width
        assert all(a < b for a, b in zip(pos, pos[1:]))
    count = peak = 0
    # 相邻两段的步长取二幂，首段也覆盖负的主码。短段只检查重数。
    for widths in ((8,), (4, 4), (3, 6), (5, 4), (3, 3, 3), (2, 3, 4), (1, 8)):
        shifts = []
        for size in widths:
            step = 1 << len(shifts)
            shifts.extend(step * i for i in digits(size))
        n = 1 << sum(widths)
        domain = range(-n // 2, n // 2)
        for root in domain:
            hits = Counter()
            for f in domain:
                if f == root:
                    continue
                z = abs(f - root)
                k = (z & -z).bit_length() - 1
                hits[f + shifts[k]] += 1
                count += 1
            peak = max(peak, max(hits.values()))
    # 按真实间隔排列两段数字，取完整的带符号十四位主码范围。
    shifts = digits(7) + [128 * a for a in digits(7)]
    assert shifts == sorted(set(shifts))
    domain = range(-8192, 8192)
    tags = [sum(1 << (2 * (shifts[-1] - pos)) for j, pos in enumerate(shifts) if (f >> j) & 1)
            for f in domain]
    for root in (-8192, -4023, -1, 0, 20, 510, 4096, 8191):
        hits = Counter()
        for f in domain:
            if f == root:
                continue
            z = abs(f - root)
            k = (z & -z).bit_length() - 1
            diff = abs(tags[f + 8192] - tags[root + 8192])
            lead = 1 << (2 * (shifts[-1] - shifts[k]))
            assert 2 * lead <= 3 * diff <= 4 * lead
            hits[f + shifts[k]] += 1
            count += 1
        peak = max(peak, max(hits.values()))
    assert peak == 2
    print(f"分层二进标记逐对核验 {count} 组，调整后的同档最大重数为 {peak}。")


def quadratic():
    n = 0
    for a, b, c, z, t in product((-2, 0, 1), repeat=5):
        for digits_used in ((), (1,), (2, 5), (1, 4, 7)):
            r = sum((Q(4) ** -i for i in digits_used), Q(0))
            A, B, C, Z, T = (Q(4) ** i for i in (a, b, c, z, t))
            L, I, J, K = Q(103), Q(1, 5), Q(1, 127), Q(1, 257)
            P = A * L + T * r
            X, Y, V = B * J, C * I, Z * K
            S = P + X + Y
            W = Q(4) ** (2 * a - t) * L**2 + 2 * r * A * L + T * r**2
            W -= Q(4) ** (2 * c - t) * I**2
            assert T * W == P**2 - Y**2
            assert S * (-(P - X - Y) * V) - W * (-T * V) == (2 * X * Y + X**2) * V
            assert W / S - P / T == -(P * (X + Y) + Y**2) / (T * S)
            n += 1
    print(f"含记录标记的平方展开、斜率差及曲率行列式通过 {n} 组有理数核验。")


def intervals():
    n = 0
    for i, length in product(range(1, 8), range(1, 9)):
        width = (i + 1)**2 * length
        for scale in (1, 2):
            values = {-scale * j - 2 * k for j in range(width) for k in range(length)}
            assert len(values) <= width + 2 * length
            if scale == 2:
                assert len(values) == width + length - 1
            else:
                extended = {a - b for a in values for b in range(length + 1)}
                assert len(extended) <= width + 3 * length
            n += 1
    print(f"负号区间及其偶数平移通过 {n} 组计数核验。")


if __name__ == "__main__":
    powers()
    tag_check()
    quadratic()
    intervals()
