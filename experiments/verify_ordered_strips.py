"""用整数和有理数复算笔记 285–288 中的树计数、分组、平移与尺度。"""

from collections import Counter
from fractions import Fraction as F
from itertools import combinations, permutations, product
from random import Random

from verify_planar_slice_arrays import contains, hull
from verify_transverse_tables import det
from verify_vertical_profiles import exponent, homogeneous


def verify_masks(totals):
    """逐个固定叶位子集，直接数可变输入，核对满子树公式。"""
    for depth in range(1, 5):
        size = 2**depth
        for mask in range(1, 2**size):
            full = [False] * (2 * size)
            for i in range(size):
                full[size + i] = bool(mask >> i & 1)
            for i in reversed(range(1, size)):
                full[i] = full[2 * i] and full[2 * i + 1]
            by_two = 0
            by_input = 0
            free_labels = 0
            for i in range(1, size):
                assisted = full[2 * i] or full[2 * i + 1]
                if assisted:
                    by_two += 1
                else:
                    by_input += 1
                    free_labels += int(i != 1)
            free_labels += sum(not full[i] for i in range(size, 2 * size))
            fixed = mask.bit_count()
            top = int(full[2] or full[3])
            if fixed == size:
                assert by_two == size - 1 and not by_input and not free_labels
            else:
                assert by_two == fixed
                assert 2 * size - 2 - free_labels == 2 * fixed - top
                assert not top or 2 * fixed >= size
                for h, d, m in [(1, 16, 2), (17, 5, 9), (9, 9, 3), (49, 1, 7)]:
                    q = F(h, d * m * m)
                    ratio = F(h, d) ** (by_two - top) * min(F(h, d), 1) ** top
                    ratio /= m ** (2 * size - 2 - free_labels)
                    assert ratio**size <= q ** (fixed * (size - 1))
            totals["叶位掩码"] += 1


def verify_moments(totals):
    """在三阶仿射平面上枚举带重复叶块的树，独立计算二阶矩。"""
    points = list(product(range(3), repeat=2))
    lines = [
        tuple((x, (a * x + b) % 3) for x in range(3))
        for a, b in points
    ] + [tuple((x, y) for y in range(3)) for x in range(3)]

    def endings(point, parent):
        for line in lines:
            if point in line and line != parent:
                yield from permutations(v for v in line if v != point)

    for u in points:
        roots = [line for line in lines if u in line][:3]
        proofs = []
        for line in roots:
            for v, w in permutations(z for z in line if z != u):
                for left, right in product(endings(v, line), endings(w, line)):
                    proofs.append(left + right)
        assert len(proofs) == 6**3
        assert any(len(set(row)) < len(row) for row in proofs)
        matches = Counter(sum(x == y for x, y in zip(a, b)) for a in proofs for b in proofs)
        fixed = Counter()
        for j in range(5):
            for subset in combinations(range(4), j):
                counts = Counter(tuple(tree[i] for i in subset) for tree in proofs)
                fixed[j] += sum(k * k for k in counts.values())
        for z in (2, 3, 7):
            assert sum(k * z**i for i, k in matches.items()) == sum(
                k * (z - 1) ** i for i, k in fixed.items()
            )
        totals["证明对"] += len(proofs) ** 2


def verify_powers(totals):
    """只用分数验证一组接近门槛的有限参数。"""
    for a in (F(281, 1000), F(29, 100), F(3, 10), F(8, 25)):
        p = 1 + a
        assert 2 * a**2 + 3 * a > 1
        depth = 16
        steps = 10000
        top = 1 - a / 2
        for i in range(1, steps + 1):
            c = top * (steps + 1 - i) / steps
            b = top * (steps - i) / steps
            assert 1 - b < p * (1 - c)
            assert 1 - b - a < a or (
                p * c < 3 * a and 1 - b + (p * c - 3 * a) * (1 - F(1, 2**depth)) < a
            )
            totals["相邻指数"] += 1


def best_strip(points, labels):
    """给定任意几项，枚举包络折点以求最小竖直半宽。"""
    slopes = {F(0)}
    for i, j in combinations(labels, 2):
        x, y = points[i]
        u, v = points[j]
        if u != x:
            slopes.add((v - y) / (u - x))
    bands = []
    for a in slopes:
        heights = [points[i][1] - a * points[i][0] for i in labels]
        lo, hi = min(heights), max(heights)
        bands.append(((hi - lo) / 2, a, (lo + hi) / 2))
    return min(bands)


def verify_core(points, row, height, table, subset, strip, totals):
    """核验一组先前记录是否确实落入同一内接平行四边形。"""
    width, slope, const = strip
    poly = hull(
        homogeneous(points[i][0], points[i][1] - offset)
        for i in row
        for offset in (F(0), 4 * height)
    )
    xs = [points[i][0] for i in subset]
    corners = hull(
        homogeneous(x, slope * x + const - z)
        for x in (min(xs), max(xs))
        for z in (2 * width, 2 * height)
    )
    assert all(contains(poly, v) for v in corners)
    for i in subset:
        x, y = points[i]
        assert 16 * width <= table[i] <= height
        assert contains(corners, homogeneous(x, y - table[i]))
        totals["内接平移点"] += 1
    if len({table[i] for i in subset}) > 1:
        totals["混合平移"] += 1


def greedy(points, candidates, limit, totals):
    """用所有达到门槛的子集作检验，不预设斜率或误差尺度。"""
    table = {}
    kept = []
    for height, row in sorted(candidates):
        own = best_strip(points, row)
        assert own[0] <= height / 100
        for subset in combinations([i for i in row if i in table], limit):
            band = best_strip(points, subset)
            if min(table[i] for i in subset) >= 16 * band[0]:
                verify_core(points, row, height, table, subset, band, totals)
                totals["跳过行"] += 1
                break
        else:
            table.update(dict.fromkeys(row, height))
            kept.append((height, row))
            verify_core(points, row, height, table, row, own, totals)
            totals["保留行"] += 1
    return kept


def estimate(points, small_rows, seeds, tau, totals):
    """按轮插值，并同时更新每个标号对最初种子的线性系数。"""
    basis = {u: tuple(F(i == u) for i in seeds) for u in seeds}
    ys = [points[i][1] for i in seeds]
    max_error = F(0)
    gap = max(abs(x - u) for (x, _), (u, _) in combinations(points, 2))
    step = min(abs(x - u) for (x, _), (u, _) in combinations(points, 2) if x != u)
    factor = 2 * gap / step
    while True:
        known = set(basis)
        for height, row in small_rows:
            assert height <= tau
            available = [i for i in row if i in known]
            pair = next(
                ((u, v) for u, v in combinations(available, 2) if points[u][0] != points[v][0]),
                None,
            )
            if pair is None:
                continue
            u, v = pair
            for z in row:
                if z in basis:
                    continue
                f = (points[z][0] - points[u][0]) / (points[v][0] - points[u][0])
                basis[z] = tuple((1 - f) * a + f * b for a, b in zip(basis[u], basis[v]))
                assert sum(basis[z]) == 1
                totals["插值恢复"] += 1
        if len(known) == len(basis):
            break
        max_error = factor * (max_error + tau / 100) + tau / 100
        assert all(
            abs(points[z][1] - sum(a * b for a, b in zip(coeffs, ys))) <= max_error
            for z, coeffs in basis.items()
        )
    return {z: sum(a * b for a, b in zip(coeffs, ys)) for z, coeffs in basis.items()}


def verify_late(points, kept, split, seeds, limit, totals):
    """核对所有三点残差以及后半各组的旧标号数量。"""
    tau = kept[split - 1][0]
    yhat = estimate(points, kept[:split], seeds, tau, totals)
    error = max(abs(y - points[i][1]) for i, y in yhat.items())
    bound = max(tau, 2 * error)
    marked = set(range(exponent(tau), exponent(128 * bound) + 2))
    for triple in combinations(yhat, 3):
        u, z, v = sorted(triple, key=lambda i: points[i][0])
        if points[u][0] == points[v][0]:
            continue
        f = (points[z][0] - points[u][0]) / (points[v][0] - points[u][0])
        value = yhat[z] - (1 - f) * yhat[u] - f * yhat[v]
        exact = points[z][1] - (1 - f) * points[u][1] - f * points[v][1]
        assert abs(value - exact) <= bound
        if value:
            j = exponent(abs(value))
            marked.update(range(j - 10, j + 11))
        totals["三点残差"] += 1
    seen = set()
    last = None
    for height, row in kept[split:]:
        j = exponent(height)
        if j != last and (last is None or any(last <= x <= j for x in marked)):
            seen.clear()
        overlap = seen.intersection(row)
        assert len(overlap) < limit
        seen.update(yhat.keys() & set(row))
        last = j
        totals["未标指数行" if j not in marked else "已标指数行"] += 1


def verify_charts(totals):
    """混合多个间隔悬殊的层级，在竖线上允许出现不同标号。"""
    rng = Random(470287)
    for trial in range(24):
        points = []
        candidates = []
        seeds = []
        for group in range(3):
            start = len(points)
            a = F(rng.randint(-99, 99), 7)
            c = (group + 1) * F(2) ** (-150 + group * 60)
            indices = list(range(start, start + 8))
            for i in range(8):
                x = F(i + 3 * group, 3)
                if i == 7 and trial % 2:
                    x -= F(1, 3)
                y = a * x + c + F(rng.randint(-20, 20), 2**230)
                points.append((x, y))
            seeds.extend(indices[:2])
            for j in range(3):
                candidates.append((F(2) ** (-200 + j), tuple(indices[2 * j:2 * j + 4])))
        for i in range(12):
            row = tuple(rng.sample(range(len(points)), 6))
            width = best_strip(points, row)[0]
            height = max(F(1, 2**190), 100 * width)
            candidates.append((height, row))
            candidates.append((2 * height, tuple(reversed(row))))
        kept = greedy(points, candidates, 3, totals)
        assert len(kept) >= 9
        verify_late(points, kept, 9, seeds, 3, totals)

    # 在小残差与大残差之间刻意留出很宽的未标指数段。
    points = [(F(i), F(3 * i + 1)) for i in range(24)]
    candidates = [
        (F(2) ** (-180 + j), tuple(range(2 * j, 2 * j + 4))) for j in range(4)
    ]
    candidates.extend([
        (F(2) ** -80, (0, 5, 10, 11)),
        (F(2) ** -40, (10, 11, 12, 13)),
        (F(2) ** -20, (4, 6, 8, 9)),
    ])
    kept = greedy(points, candidates, 3, totals)
    verify_late(points, kept, 4, [0, 1] + list(range(10, 14)), 3, totals)
    assert totals["未标指数行"] >= 2 and totals["混合平移"] >= 1


def verify_projected_fibers(totals):
    """用各阶子式枚举原点的最小正支撑，复核降秩时的纤维删除。"""
    rng = Random(470288)
    for axes in range(2, 5):
        data = [(0,) * axes] * 3
        for i in range(axes):
            data.extend(tuple(a * int(i == j) for j in range(axes)) for a in (-3, -1, 1, 2))
        for t in range(2, axes + 1):
            data.append(tuple(-int(j < t) for j in range(axes)))
        for length in range(1, axes + 2):
            n = len(data)
            rows = {}
            for indices in combinations(range(n), length):
                pts = [data[i] for i in indices]
                for dims in combinations(range(axes), length - 1):
                    matrix = [[1, *(p[j] for j in dims)] for p in pts]
                    denominator = det(matrix)
                    if not denominator:
                        continue
                    nums = [
                        (-1) ** i * det([v[1:] for j, v in enumerate(matrix) if j != i])
                        for i in range(length)
                    ]
                    assert sum(nums) == denominator
                    if min(x * denominator for x in nums) <= 0:
                        break
                    if any(sum(x * p[j] for x, p in zip(nums, pts)) for j in range(axes)):
                        break
                    # 以所有输入标号在仿射包中的成员资格表示这个空间。
                    def same_flat(q):
                        local = [1, *(q[j] for j in dims)]
                        co = [det(matrix[:i] + [local] + matrix[i + 1:]) for i in range(length)]
                        return all(
                            sum(z * p[j] for z, p in zip(co, pts)) == denominator * q[j]
                            for j in range(axes)
                        )

                    mask = tuple(i for i, q in enumerate(data) if same_flat(q))
                    for row in permutations(indices):
                        rows[row] = mask
                    break
            assert rows
            verify_fiber_counts(rows, length, n, rng, totals)

    # 原点两侧各放二十个重合标号，另在第二坐标轴的两侧各放一个标号。
    side = 20
    n = 2 * side + 2
    rows = {(i, j): (0,) for i in range(side) for j in range(side, 2 * side)}
    rows.update({(j, i): (0,) for i, j in list(rows)})
    rows[n - 2, n - 1] = (1,)
    verify_fiber_counts(rows, 2, n, rng, totals)
    assert totals["删除的低次数元组"] > 0


def verify_fiber_counts(rows, length, n, rng, totals):
    """抽取纤维子族，核对删除总量和每个留下的仿射包中元组的下界。"""
    totals["正支撑元组"] += len(rows)
    for rate in (0, 2, 3, 7):
        active = {row: mask for row, mask in rows.items() if not rate or rng.randrange(rate)}
        if not active:
            row = rng.choice(list(rows))
            active[row] = rows[row]
        size = len(active)
        threshold = F(size, 2 * length * n ** (length - 1))
        while True:
            fibers = {}
            for row, mask in active.items():
                for i in range(length):
                    key = (i, row[:i] + row[i + 1:])
                    fibers.setdefault(key, []).append(row)
            for choices in fibers.values():
                assert len({active[row] for row in choices}) == 1
            to_delete = {row for v in fibers.values() if len(v) < threshold for row in v}
            if not to_delete:
                break
            totals["删除的低次数元组"] += len(to_delete)
            for row in to_delete:
                del active[row]
        assert 2 * len(active) >= size
        assert min(Counter(active.values()).values()) >= threshold**length
        totals["同一张成空间的纤维"] += len(fibers)


def main():
    totals = Counter()
    verify_masks(totals)
    verify_moments(totals)
    verify_powers(totals)
    verify_charts(totals)
    verify_projected_fibers(totals)
    print("有序窄带的有限算术检查通过。")
    for name, count in totals.items():
        print(f"{name}共 {count:,} 项")


if __name__ == "__main__":
    main()
