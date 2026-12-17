"""用整数及有理数核对笔记 454、456、457、459 的计数。"""

from collections import Counter, defaultdict
from fractions import Fraction as Q
from itertools import combinations, product
from math import gcd, prod
from random import Random


def check_dual_sweep():
    """穷举严格凹链表内的对偶干扰及抽样后的共同竖直间隙。"""
    points = [(x, 800 * y - x * x) for x in range(4) for y in range(8)]
    rows = []
    for slope in range(-2, 3):
        for intercept in range(8):
            portion = [8 * x + slope * x + intercept for x in range(4)]
            if all(0 <= slope * x + intercept < 8 for x in range(4)):
                rows.append(portion)

    def slope_between(u, v):
        x, y = points[u]
        a, b = points[v]
        return Q(y - b, x - a) if x != a else None

    charges = Counter()
    data = []
    labels = range(len(points))
    for row in rows:
        slopes = [slope_between(u, v) for u, v in combinations(row, 2)]
        lo, hi = min(slopes) - Q(1, 4), max(slopes) + Q(1, 4)
        theta = lo + Q(1, 7)
        hits = {}
        for u in row:
            other = {v for v in labels if (a := slope_between(u, v)) is not None and lo <= a <= hi}
            charges.update((u, v) for v in other)
            hits[u] = other | {u}
        values = [y - theta * x for x, y in points]
        data.append((row, values, hits))
    assert max(charges.values()) == 1
    assert sum(charges.values()) <= len(points) * (len(points) - 1)
    trials = 0
    for sample in combinations(labels, 3):
        for row, values, hits in data:
            active = [u for u in row if hits[u].isdisjoint(sample)]
            gap = set()
            for u in active:
                below = tuple(v for v in sample if values[v] < values[u])
                gap.add(below)
            assert len(gap) <= 1
            trials += 1
    return len(charges), trials


def affine_options():
    """九个标号只检验树的不重对规则，不要求平面实现。"""
    labels = list(product(range(3), repeat=2))
    directions = [(1, 0), (1, 1), (1, 2), (0, 1)]
    children = {}
    for u, (x, y) in enumerate(labels):
        for i, (a, b) in enumerate(directions):
            children[u, i] = tuple(labels.index(((x + z * a) % 3, (y + z * b) % 3)) for z in (1, 2))
    return children


def check_holder(rng):
    """深度二时 p=8/5，将权重取五次幂后作整数比较。"""
    children = affine_options()
    assert Q(2, 3) * (1 - Q(1, 4**2)) == Q(5, 8)
    trials = 0
    for _ in range(120):
        bases = [[rng.randrange(5) for _ in range(9)] for _ in range(16)]
        choices = {}
        for path in product(range(4), repeat=1):
            for side in range(2):
                ids = list(range(4))
                rng.shuffle(ids)
                choices[path, side] = ids

        def evaluate(u, start, size, path=()):
            if size == 1:
                return bases[start][u] ** 5
            step = size // 4
            both = 1
            for side in range(2):
                branch = 0
                ids = choices[path, u % 2] if path else list(range(4))
                for i in ids[2 * side : 2 * side + 2]:
                    x, y = children[u, i]
                    offset = start + 2 * side * step
                    branch += evaluate(x, offset, step, path + (i,)) * evaluate(
                        y, offset + step, step, path + (i,)
                    )
                both *= branch
            return both

        # 条件分布分母是 2 的十次方，约掉定理右侧同一分母。
        answer = evaluate(rng.randrange(9), 0, 16)
        bound = prod(sum(b**8 for b in f) ** 5 for f in bases)
        # 已给两个子点时，三元行中父点只有一个可能。
        assert answer**8 <= bound
        trials += 1
    return trials


def check_collisions():
    """分别用位置子集展开和直接乘积求第二矩。"""
    children = affine_options()
    trees = [children[0, i] + children[0, j] for i in (0, 1) for j in (2, 3)]
    supports = defaultdict(list)
    for key in sorted({tuple(sorted((u,) + pair)) for (u, _), pair in children.items()}):
        for u in key:
            supports[u].append(key)
    assert len({t for a in supports.values() for t in a}) == 12
    for u, v in product(range(9), repeat=2):
        count = len(set(supports[u]) & set(supports[v]))
        assert count == (4 if u == v else 1)
    totals = Counter()
    for a, b in product(trees, repeat=2):
        factors = []
        for u, v in zip(a, b):
            for j in range(2):
                left = supports[u][2 * j : 2 * j + 2]
                right = supports[v][2 * j : 2 * j + 2]
                factors.append(Q(len(set(left) & set(right)), 4))
        for mask in range(256):
            totals[mask] += prod(f for i, f in enumerate(factors) if mask >> i & 1)
        for p in (Q(1, 7), Q(2, 3), Q(1)):
            totals["直接", p] += prod(1 + (1 / p - 1) * f for f in factors)
    for p in (Q(1, 7), Q(2, 3), Q(1)):
        value = sum(totals[mask] * (1 / p - 1) ** mask.bit_count() for mask in range(256))
        assert value == totals["直接", p] and value >= len(trees) ** 2
    return 256

def primitive(triple):
    g = gcd(*triple)
    assert g
    return tuple(v // g for v in triple)


def cross(u, v):
    return primitive(tuple(u[i - 2] * v[i - 1] - u[i - 1] * v[i - 2] for i in range(3)))


def dot(u, v):
    return sum(x * y for x, y in zip(u, v))


def normalize(point, p):
    t = pow(next(a for a in point if a % p), -1, p)
    return tuple(a * t % p for a in point)


def check_projective():
    """枚举射影线，含点重合、分母整除以及退到无穷远的情形。"""
    points = [
        primitive((2 * x + y, x + 3 * y, 1 + 7 * x + 5 * y))
        for x in range(5)
        for y in range(13)
    ]
    rows = []
    for a in range(-3, 4):
        for b in range(13):
            if 0 <= 4 * a + b < 13:
                rows.append([13 * x + a * x + b for x in range(5)])
    chosen = []
    primes = (2, 3, 5, 7, 11, 13)
    pairs = collapsed = sampled = 0
    for p in primes:
        images = [normalize(u, p) for u in points]
        lines = {normalize(w, p) for w in product(range(p), repeat=3) if any(w)}
        assert len(lines) == p * p + p + 1
        through = defaultdict(set)
        covers = {}
        for line in lines:
            covers[line] = {i for i, point in enumerate(images) if dot(line, point) % p == 0}
            for i in covers[line]:
                through[i].add(line)
        assert all(len(through[i]) == p + 1 for i in range(len(points)))
        for i, j in combinations(range(len(points)), 2):
            same = images[i] == images[j]
            assert len(through[i] & through[j]) == (p + 1 if same else 1)
            minors = [points[i][r] * points[j][s] - points[i][s] * points[j][r]
                      for r, s in combinations(range(3), 2)]
            assert any(minors) and same == all(a % p == 0 for a in minors)
            pairs += 1
            collapsed += int(same)
        for row in rows:
            true_line = cross(points[row[0]], points[row[1]])
            assert all(dot(true_line, points[u]) == 0 for u in row)
            line = normalize(true_line, p)
            assert set(row) <= covers[line]
            assert covers[line] == {u for u, v in enumerate(points) if dot(true_line, v) % p == 0}
            chosen.append((p, line, row))
            sampled += 1
    assert collapsed and sampled == len(primes) * len(rows)
    return pairs, collapsed, len(chosen)


def check_exponents():
    """用有理数检查重叠界、树深损失和逐级费用。"""
    for depth in range(1, 16):
        a = Q(2, 3) * (1 - Q(1, 4**depth))
        assert 4**depth * a == sum(2 * 4**j for j in range(depth))
        assert Q(1, 3) - a / 2 == Q(1, 3 * 4**depth)
        assert sum(Q(2, 3) ** j for j in range(depth)) < 3
    for i in range(1, 120):
        b = Q(i, 120)
        e = max(Q(0), 3 * b - 2)
        price = 1 - b - (1 - e) / 3
        assert price >= 0
        assert price + b / 3 == (2 - 2 * b + e) / 3
        assert price + b / 3 >= Q(2, 9)
        assert (price + b / 3 == Q(2, 9)) == (b == Q(2, 3))


if __name__ == "__main__":
    charges, trials = check_dual_sweep()
    print(f"对偶扫描通过。共 {charges} 个有序点对和 {trials} 次行与样本检查。")
    print(f"带权树的整数比较通过，共 {check_holder(Random(456))} 组。")
    print(f"两种二阶矩计算吻合，共 {check_collisions()} 种位置子集。")
    tests, merged, covered = check_projective()
    print(f"射影抽样通过。共 {tests} 次点对检查，含 {merged} 次同像和 {covered} 次整行覆盖。")
    check_exponents()
    print("树深及逐层费用的有理数恒等式核对通过。")
