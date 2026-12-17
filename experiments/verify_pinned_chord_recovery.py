"""用整数和有理数复核 473–479 的方向计费、四点约束、横移及求交。"""

from collections import Counter
from fractions import Fraction as Q
from itertools import combinations, permutations, product
from random import Random


def dyadic_upper(n):
    """取满足 Q/2 < n ≤ Q 的二进上端。"""
    assert n > 0
    return 1 << (n - 1).bit_length()


def check_witnesses():
    """逐排列查找失败半径，检验见证的重数和扇区宽度。"""
    slopes = [0, 1, 3, 4, 2**20, 2**20 + 1, 2**45]
    cases = events = 0
    for order in permutations(slopes):
        charges = Counter()
        for i in range(4, len(order)):
            s = order[i]
            earlier = order[:i]
            for d in sorted({abs(s - x) for x in earlier}):
                if sum(abs(s - x) <= d for x in earlier) < 4:
                    continue
                candidates = [x for x in earlier if abs(s - x) <= 8 * d]
                cases += 1
                if any(
                    max(abs(j - s), abs(k - s)) <= 4096 * abs(j - k)
                    for j, k in combinations(candidates, 2)
                ):
                    continue
                a, c = min(candidates), max(candidates)
                q = max(abs(s - a), abs(s - c))
                upper = dyadic_upper(q)
                assert (c - a) * 4096 < q and q * 4095 <= 4096 * d
                for j in candidates:
                    assert upper < 3 * abs(s - j) and abs(s - j) <= upper
                    charges[j, upper] += 1
                events += 1
                break
        assert max(charges.values(), default=0) <= 2
    assert events > 0
    return cases, events


def check_pairs():
    """从每个余表中取四元组，验证分隔点和任意允许的插值。"""
    rng = Random(477)
    groups = estimates = 0
    for _ in range(180):
        pool = sorted(rng.sample(range(-20000, 20001), 180))
        while len(pool) >= 5:
            center = pool[len(pool) // 2]
            pairs = []
            for sign in [-1, 1]:
                seen = {}
                for x in pool:
                    gap = (x - center) * sign
                    if gap > 0:
                        key = gap.bit_length()
                        if key in seen:
                            pairs.append(sorted([x, seen[key]]))
                            break
                        seen[key] = x
            if len(pairs) < 2:
                break
            left, right = pairs
            width = right[0] - left[0]
            assert right[0] - left[-1] >= Q(width, 2)
            assert right[-1] - left[0] <= 2 * width
            for u in left + right:
                pool.remove(u)
                for p, q in product(left, right):
                    if u in (p, q):
                        continue
                    weight = Q(q - u, q - p)
                    assert weight * p + (1 - weight) * q == u
                    assert abs(weight) + abs(1 - weight) <= 9
                    estimates += 1
            groups += 1
    return groups, estimates


def accumulate(row, other, factor):
    for key, value in other.items():
        new_value = row.get(key, 0) + factor * value
        if new_value:
            row[key] = new_value
        else:
            row.pop(key, None)


def add_to_basis(basis, row):
    """精确增量消元。若属于旧行空间就返回假。"""
    row = {k: v for k, v in row.items() if v}
    while row:
        i = min(row)
        if i not in basis:
            basis[i] = {k: Q(v, row[i]) for k, v in row.items()}
            return True
        accumulate(row, basis[i], -row[i])
    return False


def check_rigidity():
    """三维整格投影中每个标号有三条四点行，检验投影与原约束的行空间。"""
    labels = list(product(range(4), repeat=3))
    slopes = (0, 1, 19)
    groups = {}
    for u in labels:
        for i in range(3):
            groups[u, i] = [u[:i] + (j,) + u[i + 1 :] for j in range(4)]

    def project(u, i):
        return {(u, 0): -slopes[i], (u, 1): 1} if slopes[i] else {(u, 1): 1}

    def interpolate(u, i):
        group = groups[u, i]
        p = group[int(u[i] == 0)]
        q = group[2 + int(u[i] == 2)]
        assert p != u and q != u
        weight = Q(q[i] - u[i], q[i] - p[i])
        out = {}
        accumulate(out, project(p, i), weight)
        accumulate(out, project(q, i), 1 - weight)
        return out

    basis = {}
    for u, i in groups:
        row = project(u, i)
        accumulate(row, interpolate(u, i), -1)
        add_to_basis(basis, row)
    rank = len(basis)
    # 每个轴的仿射函数空间及其补空间维数均为二。
    # 三轴均仿射时有两维向量自由度，恰一轴用补空间时只余一维。
    assert rank == 2 * len(labels) - (2 + 3) * (2**3)
    derived = 0
    for u, i in groups:
        j, k = [l for l in range(3) if l != i]
        lam = Q(slopes[k] - slopes[i], slopes[k] - slopes[j])
        row = project(u, i)
        first, second = interpolate(u, j), interpolate(u, k)
        assert {v for v, _ in first}.isdisjoint({v for v, _ in second})
        accumulate(row, first, -lam)
        accumulate(row, second, lam - 1)
        assert not add_to_basis(basis, row)
        derived += 1
    anchors = set()
    for u in labels:
        for j in (0, 1):
            if add_to_basis(basis, {(u, j): 1}):
                anchors.add(u)
    assert len(basis) == 2 * len(labels)
    return rank, derived, len(anchors)


def check_second_moment():
    """逐方向核查不交支撑给出的右二阶矩上界。"""
    rng = Random(476)
    count = 0
    for h in range(1, 18):
        rows = []
        for _ in range(h):
            rows.append([rng.randrange(-80, 81) for _ in range(8)])
        bound = max(sum(abs(x) for x in row) for row in rows)
        for _ in range(40):
            z = [[rng.randrange(-30, 31) for _ in range(8)] for _ in rows]
            values = [sum(a * x for a, x in zip(row, block)) for row, block in zip(rows, z)]
            square_sum = sum(x * x for block in z for x in block)
            second = sum(x * x for x in values)
            assert 0 <= h * second - sum(values) ** 2 <= h * bound**2 * square_sum
            count += 1
    return count


def check_constrained_chords():
    """不用优化器，直接验证可行子水平集中的误差传递。"""
    rng = Random(478)
    count = 0
    for m in (41, 251, 1009):
        for exponent in (1, 48, 180):
            d = Q(1, 2**exponent)
            height = Q(1, 2**(exponent + 52))
            x = [Q(1, 10) + d * t for t in (0, Q(1, 6), Q(5, 6), Q(3, 2))]
            for _ in range(28):
                slope = rng.randrange(-2**30, 2**30)
                change = rng.randrange(-200, 201) * height
                trial = slope + change
                y = [slope * v + i * height * d for i, v in enumerate(x)]
                new_x = [x[0]]
                for a, b in zip(x, x[1:]):
                    unit = (b - a) * m**4 / d
                    integer = unit.numerator // unit.denominator
                    new_x.append(new_x[-1] + (integer + Q(rng.randrange(7), 6)) * d / m**4)
                new_y = [trial * u - change * x[0] + rng.randrange(-15, 16) * height * d
                         for u in new_x]
                f = [yy - a - slope * (xx - b) for yy, a, xx, b in zip(new_y, y, new_x, x)]
                maximum = max(abs(v) for v in f) / d
                assert abs(trial - slope) <= 6 * maximum + 240 * height
                for p, q in product([0, 1], [2, 3]):
                    assert new_x[q] - new_x[p] >= d / 3
                    actual = (new_y[q] - new_y[p]) / (new_x[q] - new_x[p])
                    assert abs(actual - slope) <= 3 * (20 * height + 2 * maximum)
                    for u in set(range(4)) - {p, q}:
                        weight = (x[q] - x[u]) / (x[q] - x[p])
                        residual = f[u] - weight * f[p] - (1 - weight) * f[q]
                        bound = 40 * height + (6 * maximum + 240 * height) / m**2
                        assert abs(residual) <= 10 * bound * d
                        count += 1
    return count


def check_time_and_intersection():
    """检查颜色截止、同批共用参考及跨方向外推。"""
    rng = Random(479)
    windows = meets = 0
    for g in range(2, 14):
        positions = sorted(rng.sample(range(5000), 290))
        colors = [v // 42 for v in positions]
        sizes = Counter(colors)
        for r in range(4 * g + 1, len(colors)):
            if sizes[colors[r - 2 * g]] >= g:
                continue
            assert colors[r - 4 * g] < colors[r - 2 * g]
            start = r // g * g
            assert r - 2 * g <= start - g
            windows += 1
    for exponent in (0, 38, 90, 361):
        gap = Q(1, 2**exponent)
        height = gap / 2**48
        for _ in range(160):
            s = Q(rng.randrange(-10**5, 10**5))
            j = s + rng.randrange(-4095, 4096) * gap
            k = j + gap
            left = j + rng.randrange(-100, 101) * height
            right = k + rng.randrange(-100, 101) * height
            shift1 = rng.randrange(-100, 101) * height
            shift2 = rng.randrange(-100, 101) * height
            dx = (shift1 - shift2) / (right - left)
            dy = shift1 + left * dx
            assert dy == shift2 + right * dx
            assert abs(dx) <= 400 * height / gap
            assert abs(dy - s * dx) <= 2000000 * height
            meets += 1
    return windows, meets


if __name__ == "__main__":
    print("方向半径及失败见证", check_witnesses())
    print("平衡四元组及插值", check_pairs())
    print("原方程秩、导出投影及固定标号数", check_rigidity())
    print("右二阶矩检验次数", check_second_moment())
    print("二次约束内插余项检验次数", check_constrained_chords())
    print("颜色截止及求交", check_time_and_intersection())
