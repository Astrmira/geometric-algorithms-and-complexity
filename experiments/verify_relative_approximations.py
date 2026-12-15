"""笔记 139–142 的有限域、删行逆定理与相对误差曲线对照。只用精确算术。"""

from fractions import Fraction as Q
from itertools import combinations, product
from math import comb
from random import Random


def check(ok, reason):
    if not ok:
        raise ArithmeticError(reason)


def add(q, x, y):
    return x ^ y if q in (4, 8) else (x + y) % q


def mul(q, x, y):
    if q not in (4, 8):
        return (x * y) % q
    # 用二进制系数表示四元域和八元域，模多项式为 X²+X+1 和 X³+X+1。
    poly = 7 if q == 4 else 11
    z = 0
    while y:
        if y & 1:
            z ^= x
        y >>= 1
        x <<= 1
        if x & q:
            x ^= poly
    return z


def field_dot(q, a, x):
    y = 0
    for ai, xi in zip(a, x):
        y = add(q, y, mul(q, ai, xi))
    return y


def planes(q, d):
    check(q in {2, 3, 4, 5, 7, 8}, "未配置该有限域")
    points = list(product(range(q), repeat=d))
    normals = [v for v in points if next((x for x in v if x), 0) == 1]
    rows = []
    for v in normals:
        layer = [0] * q
        for i, x in enumerate(points):
            layer[field_dot(q, v, x)] |= 1 << i
        rows.extend(layer)
    n = len(points)
    r = len(normals)
    check(r * (q - 1) == n - 1, "射影方向数不符")
    check(all(h.bit_count() * q == n for h in rows), "超平面大小不符")
    check(len(set(rows)) == q * r, "仿射超平面有重复")
    columns = [sum(1 << j for j, h in enumerate(rows) if (h >> i) & 1) for i in range(n)]
    check(all(c.bit_count() == r for c in columns), "度数不符")
    check(all((x & y).bit_count() == (n // q - 1) // (q - 1)
              for x, y in combinations(columns, 2)), "共度不符")
    if d == 3:
        # 检验竖直纤维命中、块内和块间的 Gram 矩阵。
        mask = sum(((1 << q) - 1) << (i * q) for i, v in enumerate(normals) if v[-1])
        cols = [c & mask for c in columns]
        check(mask.bit_count() == n and all(c.bit_count() == q * q for c in cols), "图形平面度数不符")
        check(all((cols[i] & cols[j]).bit_count() == (0 if i // q == j // q else q)
                  for i, j in combinations(range(n), 2)), "图形平面共度不符")
        fiber = (1 << q) - 1
        check(all((rows[i] & fiber).bit_count() == 1 for i in range(len(rows)) if mask >> i & 1),
              "竖直纤维没有精确复现")
    return rows


def check_sample(q, d, rows, sample):
    n = q ** d
    s = sample.bit_count()
    err = [q * (sample & h).bit_count() - s for h in rows]
    # err 是 e_H 乘 q s。此处逐坐标重建，没有近似求特征值。
    check(sum(e * e for e in err) == q * s * (n - s), "总能量恒等式不符")
    got = [0] * n
    for h, e in zip(rows, err):
        while h:
            b = h & -h
            got[b.bit_length() - 1] += e
            h ^= b
    check(all(x == n * ((sample >> i) & 1) - s for i, x in enumerate(got)), "逐坐标恢复不符")
    return err


def all_subsets(mask):
    sub = mask
    while True:
        yield sub
        if not sub:
            return
        sub = (sub - 1) & mask


def small_exhaustive(q, d):
    n = q ** d
    rows = planes(q, d)
    r = len(rows) // q
    full = (1 << len(rows)) - 1
    checked = equal = classes = 0
    for sample in range(1, 1 << n):
        s = sample.bit_count()
        err = check_sample(q, d, rows, sample)
        distinct = {h & sample for h in rows}
        check(len(distinct) <= sum(comb(s, i) for i in range(d + 1)), "仿射包计数失败")
        span = (1 << n) - 1
        bundle = 0
        for i, h in enumerate(rows):
            if sample & h == sample:
                span &= h
                bundle |= ((1 << q) - 1) << (i // q * q)
        # 当误差参数在 [0,1/(4q)] 时，逐类核对允许的所有删法。
        for start in range(0, len(rows), q):
            block = err[start:start + q]
            optional = sum(1 << i for i, e in enumerate(block) if 4 * q * abs(e) <= s)
            for keep in all_subsets(optional):
                count = q - keep.bit_count()
                energy = sum(e * e for i, e in enumerate(block) if not keep >> i & 1)
                check(2 * ((q - 1) * count * s * s - energy) >= count * (q - count) * s * s,
                      "逐类损失下界失败")
                classes += 1
        for relative in (0, 1):
            # 以 4q 为分母，分别检验零误差和允许的最大误差。
            optional = sum(1 << i for i, e in enumerate(err) if 4 * q * abs(e) <= relative * s)
            for keep in all_subsets(optional):
                deleted = full ^ keep
                t = deleted.bit_count()
                check(16 * q * q * (n - s) <= (16 * q * (q - 1) * t + relative * r) * s,
                      "任意删行不等式失败")
                if relative == 0:
                    sharp = q * (n - s) == (q - 1) * t * s
                    check(sharp == (span == sample and deleted == bundle), "精确等号的两个方向未同时成立")
                    equal += int(sharp)
                checked += 1
    return checked, equal, classes


def full_system_minimum(q):
    # 只在能由能量界缩到少量补集的规模穷尽，不推广到更大的域。
    n = q ** 3
    rows = planes(q, 3)
    r = len(rows) // q
    lower = (16 * q * q * n + (16 * q * q + r) - 1) // (16 * q * q + r)
    check(lower * 9 > 8 * n, "反例常数有误")
    tried = 0
    for s in range(lower, n + 1):
        for missing in combinations(range(n), n - s):
            deleted = sum(1 << i for i in missing)
            tried += 1
            if all(4 * q * abs(n - q * (h & deleted).bit_count() - s) <= s for h in rows):
                return s, tried
    raise ArithmeticError("全体点本应满足要求")


def comparison_examples():
    # 确认所有方向的联合能量、真实子空间和去掉一个平行类后的差别。
    rng = Random(139140)
    total = 0
    for q, d in [(2, 4), (3, 3), (4, 3), (5, 3), (7, 3)]:
        n = q ** d
        rows = planes(q, d)
        for _ in range(12):
            check_sample(q, d, rows, rng.getrandbits(n) or 1)
            total += 1
        for h in range(1, d + 1):
            sample = (1 << (q ** (d - h))) - 1
            errors = check_sample(q, d, rows, sample)
            t = sum(e != 0 for e in errors)
            check(t == q * (q ** h - 1) // (q - 1), "子空间的必要删行数不符")
            check(n == sample.bit_count() * (1 + (q - 1) * t // q), "子空间未取等")
            total += 1
    return total


def quantitative_stability():
    # F 是坐标子空间，样本删去其原点，另多撤一条法向在张成空间外的平面。
    # 用已知的均匀纤维大小检查非零误差、小扰动下的恢复，避免枚举指数多的标签。
    total = 0
    for q in (2, 3, 4, 5):
        for h, dimension in ((16, 20), (20, 25), (25, 30)):
            d = h + dimension
            n, f = q ** d, q ** dimension
            s = f - 1
            r, r_h = (n - 1) // (q - 1), (q ** h - 1) // (q - 1)
            delta = Q(q - 1, s)
            t = q * r_h + 1
            loose = abs(Q(n, s) - 1 - Q(q - 1, q) * t)
            eps = (loose + r * delta**2) / t
            check(0 < eps <= Q(1, 1000 * d) and delta <= Q(1, 4 * q), "非零扰动超出小误差假设")
            for drop in (0, 1):
                err = abs(Q(f // q - drop, s) - Q(1, q))
                check(err <= delta / q, "纤维计数与误差参数不符")
                wrong = Q(q - 1, q * q) - err**2
                check(wrong > 4 * eps / q, "额外删行被误认成好方向")
            check(1 <= 25 * d * eps * t and 1 <= 50 * d * eps * f, "定量恢复常数失效")
            total += 1
    return total


def envelope(targets, x):
    return min(delta * max(p, x) for p, delta in targets)


def bands(targets):
    floor = envelope(targets, Q(0))
    t = Q(1)
    answer = []
    while True:
        value = envelope(targets, t)
        answer.append((t, value))
        if value <= 2 * floor:
            check(t >= floor, "末带宽度过小")
            return answer
        # 最右端满足 g(x) = value/2 的点，由各个折线的下水平集求并。
        child = max(value / (2 * delta) for p, delta in targets if 2 * delta * p <= value)
        check(0 < child <= t / 2 and 2 * envelope(targets, child) == value, "分带端点错误")
        t = child


def profile_test():
    rng = Random(141)
    total = 0
    for _ in range(80):
        targets = [(Q(rng.randrange(1, 1000), 1000), Q(rng.randrange(1, 400), 400))
                   for _ in range(rng.randrange(1, 12))]
        current = bands(targets)
        check(bands(targets + targets + [(Q(1), Q(1))]) == current, "重复或被支配的条件改变了曲线")
        check(bands([(p, v / 4) for p, v in targets]) == [(t, v / 4) for t, v in current],
              "统一收紧精度改变了分带")
        for a, b in ((2, 0), (2, 1), (2, 2), (3, 4), (4, 1)):
            d = a + b
            z = sum(t ** b / e ** (2 * d) for t, e in current)
            individual = [1 / (p ** (d + a) * delta ** (2 * d)) for p, delta in targets]
            check(max(individual) <= 2 ** (2 * d) * z and z <= 3 * sum(individual), "共同预算比较失败")
            weights = [t ** b / e ** (2 * d) / z for t, e in current]
            check(sum(weights) == 1, "权重之和不为一")
            for (t, e), weight in zip(current, weights):
                check(t ** b / weight == z * e ** (2 * d), "打包尺度恒等式失败")
            total += 1
    return total


def exponents():
    total = 0
    for i, j in product(range(1, 13), range(13)):
        a, b = 1 + Q(i, 5), Q(j, 4)
        d = a + b
        u, v, theta, decay = (a - 1) / (2 * d), b / (2 * d), (b + 1) / (2 * d), (d + 1) / (2 * d)
        check(u > 0 and theta < 1 and u + v + decay == 1, "着色求和条件错误")
        check(decay * (d + a) / (d + 1) == 1 - v and decay * 2 * d / (d + 1) == 1, "对半抽取指数错误")
        check(b + 1 == 2 * d * theta and d - a == b, "分带指数不符")
        total += 1
    for d in range(2, 25):
        lift = d + 1
        choices = [Q(lift - lift // 2)] if d > 2 else [Q(3, 2), Q(19, 10), Q(199, 100)]
        for b in choices:
            shallow = 2 / (b * lift)
            result = (2 * lift - b * shallow) / (lift + 1)
            check(lift - b > 1 and result == Q(2 * d, d + 1), "球与补集的误差指数不符")
            total += 1
    return total


def graph_restrictions(q):
    # 对应笔记 142 第 5 节，按图形方程直接造行，不复用射影法向量的计数。
    n, m = q**3, q**3 // 2
    heights = set(range(q // 2))
    graph = [[(x * q + y) * q + add(q, field_dot(q, (a, b), (x, y)), c)
              for x, y in product(range(q), repeat=2)]
             for a, b, c in product(range(q), repeat=3)]
    rows = planes(q, 3)
    graphs = {sum(1 << i for i in h) for h in graph}
    expected = {h for h in rows if (h & ((1 << q) - 1)).bit_count() == 1}
    check(len(graphs) == n and graphs == expected, "图形平面两种构造不符")
    keep = [int(i % q in heights) for i in range(n)]
    sizes = [sum(keep[i] for i in h) for h in graph]
    check(sizes.count(m // q) == n - q and sizes.count(0) == q // 2
          and sizes.count(q**2) == q // 2, "截层后的行频率不符")
    norm = sum(max(Q(1, q), Q(k, m))**2 for k in sizes)
    check(norm == q + Q(3, 2*q), "截层后的总误差预算不符")
    tolerance = Q(1, 4*q)**2 * norm
    check(Q(n, 4) - m*m*tolerance/q**2 == n * (Q(15, 64) - Q(3, 128*q*q)),
          "允许原地集全部标签的支撑下界不符")
    check(Q(2*m, q**2) * tolerance == (1 + Q(3, 2*q*q)) / 16, "限于子集的支撑下界不符")
    rng = Random(142 + q)
    total = 0
    for step in range(24):
        vector = [rng.randrange(-3, 4) if rng.randrange(4) == 0 else 0 for _ in range(n)]
        if step % 2:
            vector = [x * b for x, b in zip(vector, keep)]
        v = [x - b for x, b in zip(vector, keep)]
        energy = sum(sum(v[i] for i in h)**2 for h in graph)
        removed = sum(sum(v[i:i+q])**2 for i in range(0, n, q))
        residual = sum(x*x for x in v) - Q(removed, q)
        check(energy == q*q*residual + q*sum(v)**2, "纤维正交投影恒等式不符")
        if step % 2:
            check(2*residual >= sum(x*x for x in v), "层内支撑的残差下界失效")
        check(residual >= Q(n, 4) - sum(x != 0 for x in vector), "层外支撑的残差下界失效")
        total += 1
    return total


def reverse_pivots():
    # 精确正交投影，残差向量不归一化，以平方长度取代根式。
    def dot(a, b):
        return sum(x*y for x, y in zip(a, b))

    def orthogonal(v, basis):
        for b in basis:
            ratio = Q(dot(v, b), dot(b, b))
            v = [x - ratio*y for x, y in zip(v, b)]
        return v

    rng = Random(142)
    total = 0
    for n in range(2, 10):
        for h in range(1, n+1):
            basis = []
            while len(basis) < h:
                v = orthogonal([rng.choice((-1, 0, 1)) for _ in range(n)], basis)
                if any(v):
                    basis.append(v)
            columns = []
            for i in range(n):
                e = [int(i == j) for j in range(n)]
                columns.append([x-y for x, y in zip(e, orthogonal(e, basis))])
            pivots, chosen = [], []
            for j in range((h+1)//2):
                candidates = [orthogonal(v, pivots) for v in columns]
                lengths = [dot(v, v) for v in candidates]
                i = lengths.index(max(lengths))
                check(sum(lengths) == h-j and 2*n*lengths[i] >= h, "剩余投影的迹或主元下界错误")
                check(i not in chosen and all(dot(candidates[i], columns[l]) == 0 for l in chosen),
                      "反序揭示仍依赖未揭示变量")
                check(dot(candidates[i], columns[i]) == lengths[i], "主元系数与残差平方不符")
                pivots.append(candidates[i])
                chosen.append(i)
                total += 1
    return total


def main():
    for q, d in ((2, 2), (2, 3), (3, 2)):
        checked, equal, classes = small_exhaustive(q, d)
        print(f"{q} 元域、{d} 维穷尽 {checked} 个合法样本与删行组合，精确等号 {equal} 个，逐类比较 {classes} 项。")
    for q, wanted in ((2, 8), (3, 26), (4, 63)):
        best, tried = full_system_minimum(q)
        check(best == wanted, "三维全系统的极小值不符")
        print(f"{q} 元域三维全平面最小样本为 {best}/{q**3}，能量筛选后检查了 {tried} 个补集。")
    print(f"另核对 {comparison_examples()} 组关联与恢复、{quantitative_stability()} 组非零扰动。")
    print(f"核对 {profile_test()} 组多门槛曲线及 {exponents()} 组有理指数。")
    print(f"核对 {sum(graph_restrictions(q) for q in (2, 4, 8))} 组截层实权和 {reverse_pivots()} 步投影主元。")
    print("有限检查全部通过。一般定理另见书面推导。")


if __name__ == "__main__":
    main()
