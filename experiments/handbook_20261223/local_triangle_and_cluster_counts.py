"""用整数及有理数核对笔记 1675–1678 的局部几何和参数运算，只涉及有限数据。"""
from fractions import Fraction as F
from itertools import combinations, product
from random import Random


def in_trapezoid(a, b, p):
    """基线已剪切到零，横坐标放大了十二倍。"""
    (x, y), (u, v), (z, h) = a, b, p
    if x == u:
        return z == x and 0 <= h <= max(y, v)
    return x <= z <= u and 0 <= h * (u - x) <= y * (u - z) + v * (z - x)


def dominates(p, q):
    x, y = p
    z, h = q
    return h * x <= y * z and h * (12 - x) <= y * (12 - z)


def upper_chain(row):
    chain = []
    for x, y in [(0, 0), *row, (12, 0)]:
        while len(chain) >= 2:
            (a, u), (b, v) = chain[-2:]
            if (b - a) * (y - v) < (v - u) * (x - b):
                break
            chain.pop()
        chain.append((x, y))
    return chain


def check_rows():
    rows = pairs = marked = rankings = tied = 0
    for heights in product(range(5), repeat=5):
        row = [(x, y) for x, y in enumerate(heights, 1) if y]
        if not row:
            continue
        rows += 1
        extended = [(0, 0), *row, (12, 0)]
        h = max(sum(in_trapezoid(a, b, p) for p in row)
                for a, b in combinations(extended, 2))
        graph = {p: set() for p in row}
        for p, q in combinations(row, 2):
            x, y = p
            u, v = q
            left = y * u - v * x
            right = v * (12 - x) - y * (12 - u)
            bad = dominates(p, q) or dominates(q, p)
            assert bad == (min(left, right) <= 0)
            if bad:
                graph[p].add(q)
                graph[q].add(p)
            else:
                assert all(abs(v - y) * a <= b * (u - x) for a, b in (p, q))
            pairs += 1
        for p in row:
            assert sum(dominates(p, q) for q in row if p != q) <= 2 * h
            # 在完整行上按横距标记，等距时按标签的横向编号决定次序。
            ordered = sorted((q for q in row if p != q and dominates(p, q)),
                             key=lambda q: (abs(q[0] - p[0]), q[0]))
            for q in ordered:
                radius = abs(q[0] - p[0])
                closer = [t for t in ordered if abs(t[0] - p[0]) <= radius]
                if sum(abs(t[0] - p[0]) == radius for t in closer) > 1:
                    tied += 1
                for twice_limit in range(1, 2 * len(row) + 2):
                    if 2 * len(closer) < twice_limit:
                        assert q in ordered[:twice_limit // 2]
                    rankings += 1
        remaining = set(row)
        ordering = []
        while remaining:
            p = min(remaining, key=lambda v: (len(graph[v] & remaining), v))
            assert len(graph[p] & remaining) <= 4 * h
            remaining.remove(p)
            ordering.append(p)
        colors = {}
        for p in reversed(ordering):
            taken = {colors[q] for q in graph[p] if q in colors}
            colors[p] = next(j for j in range(4 * h + 1) if j not in taken)
        assert all(colors[p] != colors[q] for p in row for q in graph[p])
        for n in range(1, len(row) + 1):
            for subset in combinations(row, n):
                chain = upper_chain(subset)
                trapezoids = list(zip(chain, chain[1:]))
                assert all(any(in_trapezoid(a, b, p) for a, b in trapezoids)
                           for p in subset)
                num = len(chain) - 2
                assert num > 0 and len(subset) <= h * (num + 1) <= 2 * h * num
                assert all(not dominates(p, q) and not dominates(q, p)
                           for p, q in combinations(chain[1:-1], 2))
                marked += 1
    print(f"上凸链与支配关系通过 {rows} 行、{pairs} 对、{marked} 个指定子集。")
    print(f"原行最近支配对核验 {rankings} 项，含并列横距的候选对 {tied} 个。")


def check_grids():
    tests = 0
    for a in range(-10, 11):
        length = F(2) ** a
        for j in range(3):
            shift = F((-1) ** (a % 2) * j, 3)
            assert (-2 * shift - shift).denominator == 1
        for k in range(-144, 145):
            center = length * k / 72
            for factor in (F(1, 12), F(1, 9), F(11, 72), F(119, 720)):
                radius = factor * length
                assert 6 * radius < length <= 12 * radius
                valid = 0
                for j in range(3):
                    shift = F((-1) ** (a % 2) * j, 3)
                    left = (center - radius) / length - shift
                    right = (center + radius) / length - shift
                    valid += left // 1 == right // 1
                assert valid >= 2
                tests += 1
    print(f"嵌套二进格与闭区间覆盖通过 {tests} 项。")


def check_common_pair():
    eta = F(1, 10**9)
    x, u = F(1, 4), F(1, 4) + eta
    previous = (F(0), F(0))
    for i in range(64):
        s = 2**i
        hp, hq = 1000 * eta * s, 999 * eta * s
        assert hq <= hp <= F(1005, 1000) * hq
        assert hq * (1 - x) < hp * (1 - u)
        radii = (1000 * hp / x, 1000 * hq / u)
        assert all(r <= s / F(250) for r in radii)
        assert all(s - r > prev for prev, r in zip(previous, radii))
        previous = tuple(s + r for r in radii)
    print("两个标号共用 64 行的例子满足角区间分离、窄高度带和单向支配。")


def check_recombined_rows():
    """保留所有颜色时，分别检查两种共同邻居数和近对删除的先后次序。"""
    # 共用点对可以跨行重复。分色后两种共同邻居数均至多为一。
    for depth in range(2, 65):
        all_rows = [{"左", "右", (i, 1), (i, 2)} for i in range(depth)]
        colors = [[{endpoint, (i, k)} for i in range(depth)]
                  for k, endpoint in enumerate(("左", "右"), 1)]
        assert all(a.isdisjoint(b) and a | b == row
                   for a, b, row in zip(*colors, all_rows))
        assert sum({"左", "右"} <= row for row in all_rows) == depth
        assert max(len(a & b) for a, b in combinations(all_rows, 2)) == 2
        for group in colors:
            assert max(len(a & b) for a, b in combinations(group, 2)) == 1
            seen = set()
            for row in group:
                for pair in combinations(row, 2):
                    key = frozenset(pair)
                    assert key not in seen
                    seen.add(key)
    rng = Random(1676)
    near = passive = pairs = 0
    for _ in range(256):
        depth = rng.randint(2, 8)
        threshold = rng.randint(2, 12)
        rows = []
        for i in range(depth):
            # 各行共用接近的两端点，私有点横距更小。
            count = rng.randrange(1, 2 * threshold + 1)
            ordered = [(i, k) for k in range(count)] + ["共用右端"]
            chosen = ordered[:threshold]
            surviving = [q for q in ordered if q == "共用右端" or rng.randrange(3) == 0]
            if any(q in chosen for q in surviving):
                continue
            assert len(ordered) > threshold
            rows.append((i, len(ordered)))
            pairs += 1
        for left, right in combinations(rows, 2):
            assert min(left[1], right[1]) > threshold
        # 圆心在归一化点集内，非活动点也要计入放大球。
        for _ in range(40):
            z = rng.randint(1, 24)
            r = F(1, rng.randint(2, 50))
            xi = r * r / (100 * z * z)
            tau = xi * xi / 8
            x = F(rng.randint(1, 49), 50)
            s = F(rng.randint(0, 16), 16)
            hp = F(rng.randint(1, 16), 8) * tau
            slope = F(rng.randint(-z + 1, z - 1), 1)
            center = (x, s * x + hp)
            pool = []
            for j in range(-4, 5):
                xq = x + xi * j / 4
                hq = hp * F(4 - abs(j), 5)
                point = (xq, s * xq + hq)
                dx, dy = (a - b for a, b in zip(point, center))
                assert max(abs(dx), abs(dy)) <= 2 * xi
                assert max(abs(dx), abs(dy - slope * dx)) <= 2 * z * xi
                pool.append((dx, dy))
                near += 1
            enlarged = 24 * z * xi
            for _ in range(5):
                dx = F(rng.randrange(-40, 41), 40) * enlarged
                dy = F(rng.randrange(-40, 41), 40) * enlarged + slope * dx
                pool.append((dx, dy))
                passive += 1
            assert all(max(abs(a), abs(b)) <= 4 * r for a, b in pool)
            assert tau * 4 < xi * xi
    assert pairs > 0
    print(f"分色检查 63 组，标记前后保留的共用点对 {pairs} 项，近点包围 {near} 项，附加样本 {passive} 项。")


def check_weight_counts():
    """额外标签只参与格权。按两端较小的权重核对二进分解。"""
    examples = 0
    for point_weight, row_weight, threshold in product(range(1, 41), repeat=3):
        if point_weight < threshold:
            continue
        scales = [1 << j for j in range(6)]
        paid = sum(z for z in scales if point_weight >= max(z, threshold)
                   and row_weight >= z)
        assert min(point_weight, row_weight) <= paid < 2 * min(point_weight, row_weight)
        examples += 1
    print(f"重格边的二进权重分解通过 {examples} 项。")


def check_exponents():
    """只检查指数恒等式和适用区间，不用小规模计算推断渐近结论。"""
    assert F(3, 5) - F(11, 20) == F(1, 20)
    assert 80 * F(11, 20) == 44
    assert (1 - F(11, 20)) / F(11, 20) == F(9, 11)
    assert F(1, 2) - 32 * F(3, 8) + F(3, 8) + 6 == -F(41, 8)
    assert F(1, 4) + 4 + 6 == F(41, 4)
    assert 2 * (F(3, 8) + 6) < 14
    assert 1 - 32 * F(1, 4) == -7
    for c in range(2, 201):
        assert 1 + 10 * F(c, 3) - F(12 * (c + 1), 3) < 0
    assert F(11, 20) - F(2, 3) == -F(7, 60)
    assert 1 + F(10 * 100, 3) - F(1212, 3) < 0
    assert F(1, 2) - F(3 * 32, 8) + F(3, 8) + 6 < -1
    print("相对密度、聚类阈值和两支费用的指数恒等式通过。")


if __name__ == "__main__":
    if not __debug__:
        raise RuntimeError("有限核验需要保留断言。")
    check_rows()
    check_grids()
    check_common_pair()
    check_weight_counts()
    check_recombined_rows()
    check_exponents()
