"""核验逆定理中可枚举的代数步骤，解析估计和渐近结论另见书面证明。"""

from fractions import Fraction as Q
from itertools import combinations, product
from math import prod


def subsets(n):
    for k in range(n + 1):
        for choice in combinations(range(n), k):
            yield frozenset(choice)


def verify_words():
    """对坐标投影枚举有自由系数、可遗忘坐标的原字和延拓。"""
    checked = 0
    n = 4
    for q in (2, 3, 4):
        words = list(product(range(q), repeat=n))
        for r in range(n + 1):
            for u in range(r + 1):
                forced = frozenset(range(u, r))
                for forgotten in subsets(n):
                    admissible = [
                        word for word in words if all(word[i] == 0 for i in forced - forgotten)
                    ]
                    restricted = {
                        tuple(word[i] for i in range(n) if i not in forgotten)
                        for word in admissible
                    }
                    assert len(restricted) * q ** len(forgotten) == len(admissible)
                    assert len(restricted) <= q ** (n - r + u)
                    if forgotten <= forced:
                        assert len(restricted) == q ** (n - r + u)
                    checked += 1
    return checked


def verify_products():
    """保总量的二坐标舍入，半次幂乘积不等式两次平方前检查符号。"""
    checked = 0
    for p, q in product((Q(i, 5) for i in range(1, 5)), repeat=2):
        lo = max(0, p + q - 1)
        hi = min(1, p + q)
        weight = (hi - p) / (hi - lo)
        assert lo * weight + hi * (1 - weight) == p
        for a, b in product((Q(1, 5), Q(1, 2), Q(1), Q(2), Q(5)), repeat=2):
            def square(x):
                return (1 + x * (a - 1)) * (1 + (p + q - x) * (b - 1))

            left = weight ** 2 * square(lo)
            right = (1 - weight) ** 2 * square(hi)
            gap = square(p) - left - right
            assert gap >= 0 and gap ** 2 >= 4 * left * right
            checked += 1
    return checked


def verify_integer_samples():
    """完整展开四坐标成对舍入树，核对边际、分区、误差与有符号指数矩。"""
    def outcomes(x, cells):
        for cell in cells:
            free = [i for i in cell if 0 < x[i] < 1]
            if not free:
                continue
            assert len(free) >= 2
            i, j = free[:2]
            lo, hi = min(x[i], 1-x[j]), min(1-x[i], x[j])
            for step, prob in ((-lo, hi/(lo+hi)), (hi, lo/(lo+hi))):
                y = list(x)
                y[i] += step
                y[j] -= step
                for z, weight in outcomes(tuple(y), cells):
                    yield z, prob * weight
            return
        yield x, Q(1)

    cases = checks = 0
    for x in product((Q(i, 4) for i in range(5)), repeat=4):
        if sum(x).denominator != 1:
            continue
        for cells in ((range(4),), ((0, 1), (2, 3))):
            if any(sum(x[i] for i in cell).denominator != 1 for cell in cells):
                continue
            law = list(outcomes(x, cells))
            assert sum(w for _, w in law) == 1 and all(w > 0 for _, w in law)
            assert all(sum(w*z[i] for z, w in law) == x[i] for i in range(4))
            for z, _ in law:
                assert set(z) <= {0, 1}
                assert all(sum(z[i]-x[i] for i in cell) == 0 for cell in cells)
            cases += 1
            for f in product((-1, 0, 1), repeat=4):
                # 取 a_i=2 f_i ln 2，半指数矩平方后两边均为有理数。
                lhs = sum(w*Q(2)**int(sum(a*b for a, b in zip(f, z))) for z, w in law)
                assert lhs**2 <= prod(1-p+p*Q(4)**a for p, a in zip(x, f))
                v = sorted(a for p, a in zip(x, f) if 0 < p < 1)
                loss = sum(abs(a-v[len(v)//2]) for a in v)
                assert all(abs(sum(a*(b-p) for a, b, p in zip(f, z, x))) <= loss
                           for z, _ in law)
                checks += 1
    return cases, checks


def verify_clipping():
    """以三分之一为单位，取指数清除相对熵中的对数后比较有理数。"""
    checked = saturated = 0
    for q in product(range(5), repeat=4):
        if not any(q):
            continue
        p = tuple(min(3, a) for a in q)
        for y in product(*(range(4) if 0 < a < 3 else (a,) for a in p)):
            if sum(y) != sum(p):
                continue
            adjusted = tuple(c + a - b for a, b, c in zip(q, p, y))
            assert sum(adjusted) == sum(q)
            assert all(new == 0 for old, new in zip(y, adjusted) if old == 0)
            ratio = prod(Q(c, b) ** c for b, c in zip(p, y) if c)
            complement = prod(
                Q(3 - c, 3 - b) ** (3 - c) for b, c in zip(p, y) if c < 3
            )
            normalized = prod(Q(c, b) ** c for b, c in zip(q, adjusted) if c)
            assert ratio == normalized and complement >= 1 and normalized >= 1
            checked += 1
            saturated += max(q) > 3
    return checked, saturated


def verify_partition():
    """逐格测试统计量的二次下界，并在同一组边上核对端点计费。"""
    count = 0
    for weights in product((0, 1, 2, 4), repeat=4):
        total = sum(weights)
        if total == 0:
            continue
        for row in subsets(4):
            hit = sum(weights[i] for i in row)
            z = Q(hit, 2 * total)
            assert 0 <= z <= Q(1, 2)
            assert hit * z - (total - hit) * z ** 2 >= Q(hit ** 2, 4 * total)
            count += 1
    edges = list(combinations(range(4), 2))
    sites = ((0, 0), (2, 0), (0, 3), (4, 5))

    def distance(i, j):
        return sum((a - b) ** 2 for a, b in zip(sites[i], sites[j]))

    demands = []
    for s, t in product(range(4), repeat=2):
        if s == t:
            continue
        row = {i for i, e in enumerate(edges)
               if s in e and distance(sum(e) - s, t) < distance(s, t)}
        assert row
        demands.append(row)
    families = 0
    for copies in product(range(3), repeat=len(edges)):
        columns = [i for i, m in enumerate(copies) for _ in range(m)]
        traces = {frozenset(j for j, i in enumerate(columns) if i in row)
                  for row in demands}
        if frozenset() in traces:
            continue
        single = min(len(s) for s in subsets(len(edges))
                     if all(copies[i] for i in s) and all(s & r for r in demands))
        repeated = min(len(s) for s in subsets(len(columns)) if all(s & r for r in traces))
        assert single == repeated
        families += 1
    assert families > 0
    return count, families


def verify_shell_faces():
    """用同一整数分母核对双曲临界点的八方向证书。"""
    directions = []
    for sign in (-1, 1):
        directions.extend(((sign*123, 0, 164), (0, sign*123, -164),
                           (0, sign*200, 45), (sign*200, 0, -45)))

    def dot(u, v):
        return sum(x*y for x, y in zip(u, v))

    def difference(a, b):
        return tuple(x-y for x, y in zip(a, b))

    assert all(dot(v, v) == 205**2 for v in directions)
    distances = []
    for a, b, c in combinations(directions, 3):
        u, v = difference(b, a), difference(c, a)
        normal = tuple(u[i-2]*v[i-1] - v[i-2]*u[i-1] for i in range(3))
        margins = [dot(normal, difference(x, a)) for x in directions]
        if min(margins) < 0 < max(margins):
            continue
        assert margins.count(0) == 3 and dot(normal, a) * sum(margins) < 0
        distance = Q(dot(normal, a)**2, dot(normal, normal)*205**2)
        assert distance > Q(3, 7)
        distances.append(distance)
    assert len(distances) == 12
    assert set(distances) == {Q(115600, 264489), Q(25600, 54161)}
    # 三倍角余弦与负阈值比较，两个正量平方后仍保持严格不等号。
    assert Q(100, 343) > Q(1, 4)
    assert (Q(175, 256) - Q(6, 16))**2 > Q(20, 256)
    return len(distances)


def verify_ratio_centers():
    """核对相同面积和相邻轴比至少五倍时的前缀余量。"""
    suffix = Q(82, 100)
    radius = Q(59, 100)
    assert (1 + suffix)**2 < 5 * suffix**2
    assert 2*(suffix/2)**2 < radius**2
    assert 1 - suffix/2 == radius
    count = 0
    # 取 9/4 作每次轴长的变化因子，逐位检查所有正确和错误的前缀。
    for growth in (Q(9, 4), Q(3), Q(5)):
        levels = 6
        weights = [growth**(-i) / radius for i in range(levels)]
        for size in range(1, levels+1):
            step = weights[size-1]
            width = sum(weights[size:])
            assert width < suffix*step
            for bits in product((0, 1), repeat=levels):
                x = sum(d*w for d, w in zip(bits, weights))
                for prefix in product((0, 1), repeat=size):
                    center = sum(d*w for d, w in zip(prefix, weights)) + width/2
                    offset = abs(x-center)/(step*radius)
                    assert (offset < Q(41, 59)) if prefix == bits[:size] else (offset > 1)
                    count += 1
    return count


if __name__ == "__main__":
    if not __debug__:
        raise SystemExit("不能跳过断言。")
    print("双曲球壳八方向支撑面数", verify_shell_faces())
    print("等面积椭圆的前缀检查组数", verify_ratio_centers())
    print("字表与延拓核验组数", verify_words())
    print("乘积势核验组数", verify_products())
    print("定量舍入树数和有符号方向数", verify_integer_samples())
    print("截断和相对熵核验组数、其中严格截断组数", verify_clipping())
    print("分区代价核验组数、共享边可行副本表数", verify_partition())
