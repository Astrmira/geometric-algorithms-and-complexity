"""有理数检查作证三列、共用形状的椭圆提升和参考森林的计数。"""

from fractions import Fraction as Q
from itertools import combinations, groupby, product
from math import isqrt
from random import Random

X0, Y0 = Q(3, 5), Q(4, 5)
KAPPA, M = 1 / (2 * Y0**3), X0 / (2 * Y0**5)


def blocks(word, a, b):
    rows = ((c, x) for c, x in word if c in (a, b))
    return [(c, [x for _, x in it]) for c, it in groupby(rows, key=lambda p: p[0])]


def expand(word):
    # 首末标各额外占一个位置，不与原行共用横标。
    seq = []
    for n, c in enumerate(word):
        if c not in word[:n]:
            seq.append(c)
        seq.append(c)
        if c not in word[n + 1:]:
            seq.append(c)
    return [(c, 16**n) for n, c in enumerate(seq, 1)]


def high(last):
    return -Q(1, last**2), -Q(1, last)


def increments(word, last, a, b, near_right):
    parts = blocks(word, a, b)
    assert [c for c, _ in parts] == [a, b, a, b]
    r = Q(parts[0][1][-1] + parts[1][1][0], 2)
    x, y = parts[1][1][-1], parts[2][1][0]
    # 第二根必须落在原横序紧靠指定端点的空隙内。
    prev_y = max(t for _, t in word if t < y)
    next_x = min(t for _, t in word if t > x)
    s = Q(y + prev_y, 2) if near_right else Q(x + next_x, 2)
    u, v = last[a], last[b]
    t = Q(3 * u * v, u + v) - r - s
    assert 0 < r < s < u and 2 * u < t < 3 * u
    delta = high(v)[0] - high(u)[0]
    return delta * (r * s + s * t + r * t), -delta * r * s * t


def cubic(coeffs, x):
    u, v, c, e = coeffs
    return ((u * x - 3 * v) * x + c) * x + e


def lift(coeffs, x, precision):
    # 直接包围真实椭圆上弧以及负一阶、正二阶导数，不用三次近似代替比较。
    u, v, c, e = coeffs
    tau = Q(1, 1 << precision)
    lam = tau**5
    shift = tau * x
    X = X0 + shift
    q = u * (Y0 - X0 / Y0 * shift - KAPPA * shift**2)
    q += M * tau**3 * ((c - 3 * v * x) * x + e)
    dq = u * (-X0 / Y0 - 2 * KAPPA * shift) + M * tau**2 * (c - 6 * v * x)
    gamma = 1 + lam * (KAPPA * u + 3 * M * tau * v)
    assert 0 < gamma < 1 and X0 < X < Q(2, 3)
    mid = -lam * u / 2
    rad = 1 - X**2 + lam * q + mid**2
    d = X - lam * dq / 2
    assert rad > 0 and d > 0
    denominator = 1 << (10 * precision)
    z = isqrt((rad.numerator * denominator**2) // rad.denominator)
    lo, hi = Q(z, denominator), Q(z + 1, denominator)
    assert lo**2 <= rad < hi**2
    curvature = gamma + d**2 / rad
    return ((mid + lo, mid + hi), (d / hi, d / lo),
            (-curvature / lo, -curvature / hi))


def check_word(word, triples, real=False):
    rows = expand(word)
    last = dict(rows)
    # 本批测试的所有三列共用同一个中列，直接在这棵星上给各叶定值。
    center = triples[0][1]
    coeffs = {center: high(last[center]) + (0, 0)}
    for i, j, l in triples:
        assert j == center and i not in coeffs and l not in coeffs
        a, b = increments(rows, last, i, j, True)
        coeffs[i] = high(last[i]) + (-a, -b)
        coeffs[l] = high(last[l]) + increments(rows, last, j, l, False)
    count = actual = 0
    precision = 6 * rows[-1][1].bit_length() + 16
    cache = {}

    def jet(c, x):
        if (c, x) not in cache:
            cache[c, x] = lift(coeffs[c], x, precision)
        return cache[c, x]

    for triple in triples:
        for c, x in rows:
            if c not in triple:
                continue
            for other in triple:
                if c == other:
                    continue
                assert cubic(coeffs[c], x) > cubic(coeffs[other], x), (word, c, x, other)
                count += 1
                if real:
                    assert jet(c, x)[0][0] > jet(other, x)[0][1]
                    actual += 1
    # 在同一处逐项核实两枚晚参考的差距，取倍率二。
    pairs = 0
    if real and len(triples) > 1:
        x = next(x for c, x in rows if c == center)
        gaps = []
        for _, _, l in triples:
            g = [(a - d, b - c) for (a, b), (c, d) in zip(jet(center, x), jet(l, x))]
            assert all(a > 0 for a, _ in g)
            gaps.append(g)
        for a, b in combinations(gaps, 2):
            for h in (0, 1):
                assert b[h][0] * a[h + 1][0] > 4 * a[h][1] * b[h + 1][1]
            assert sum(x[0] > 2 * y[1] or y[0] > 2 * x[1] for x, y in zip(a, b)) >= 2
            pairs += 1
    return count, actual, pairs


def check_triples():
    # 枚举三名字的短压缩词，再独立过滤中段两个原弦端的先后。
    marks = []
    for n in range(6, 10):
        for seq in product("ijl", repeat=n):
            if any(x == y for x, y in zip(seq, seq[1:])):
                continue
            rows = list(zip(seq, range(n)))
            if any([c for c, _ in blocks(rows, a, b)] != [a, b, a, b]
                   for a, b in combinations("ijl", 2)):
                continue
            p = blocks(rows, "j", "l")[1][1][-1]
            q = blocks(rows, "i", "j")[2][1][0]
            if p < q:
                marks.append("".join(seq))
    assert marks == ["ijlijl", "ijljijl"]
    cases = []
    for pattern in marks:
        for repeats in product((1, 2), repeat=len(pattern)):
            word = "".join(a * b for a, b in zip(pattern, repeats))
            cases.append(check_word(word, ["ijl"], max(repeats) == 1))
    for size in range(2, 6):
        left, right = "abcde"[:size], "vwxyz"[:size]
        triples = [(a, "j", b) for a, b in zip(left, right)]
        word = left + "j" + "".join(b + a + "j" for a, _, b in triples) + right
        cases.append(check_word(word, triples, size <= 3))
    counts = [sum(a) for a in zip(*cases)]
    print(f"共检查 {len(cases)} 份局部赋值，三次符号 {counts[0]} 项，"
          f"真实椭圆严格比较 {counts[1]} 项，三项差距 {counts[2]} 对。")


def build_forests(stars, s, q):
    selected = set()
    forests = []
    for _ in range(q):
        component = list(range(s))
        graph = [[] for _ in range(s + len(stars))]
        used = set()
        for j, star in enumerate(stars):
            if j in selected:
                continue
            reps = {component[l]: l for l in star}
            if len(reps) < 2:
                continue
            used.add(j)
            for l in reps.values():
                graph[l].append(j + s)
                graph[j + s].append(l)
            component = [min(reps) if c in reps else c for c in component]
        assert len(used) <= max(0, s - 1) and used.isdisjoint(selected)
        selected.update(used)
        forests.append(graph)
    return selected, forests


def find_paths(graph, s, root):
    # 用独立的遍历复核连通性、无圈性和路径所用的目标。
    todo = [(root, -1)]
    paths = {root: set()}
    while todo:
        v, p = todo.pop()
        for u in graph[v]:
            if u == p:
                continue
            assert u not in paths
            paths[u] = paths[v] | ({u - s} if u >= s else set())
            todo.append((u, v))
    return paths


def check_forests():
    rng = Random(3814)
    pair_count = 0
    for s in (1, 3, 4, 7, 13, 21):
        for q in (1, 2, 4):
            for _ in range(6):
                stars = [rng.sample(range(s), rng.randrange(min(7, s) + 1))
                         for _ in range(8 * s)]
                selected, forest = build_forests(stars, s, q)
                paths = [[find_paths(g, s, r) for r in range(s)] for g in forest]
                for j, star in enumerate(stars):
                    if j in selected:
                        continue
                    for r, t in combinations(star, 2):
                        used = set()
                        for table in paths:
                            route = table[r][t]
                            assert route and max(route) < j and used.isdisjoint(route)
                            used.update(route)
                        pair_count += 1
    print(f"共检查 108 组参考图，{pair_count} 对参考的多批旧路均合格。")


def check_tail():
    # 对数坐标各为整数，检查几何尾和及两种首项上界的交接。
    cases = 0
    for h in range(1, 13):
        t = 2 ** (7 * h)
        for j in (4, 7 * h, 8 * h, 20 * h):
            u = 2**j
            first = max(t * u, u**8)
            later = [first * t**a for a in range(8)]
            costs = [Q((1 << ((a.bit_length() - 1) // 8)) ** 2, a) for a in later]
            assert u**2 * sum(costs) < Q(2, 2 ** (4 * h))
            cases += 1
    print(f"共检查 {cases} 组尾和界。")


def check_metric_mass():
    # 随机加权坐标距离允许重复点、全零行及零权边。
    rng = Random(3815)
    cases = 0
    for s in (2, 3, 7, 12):
        for z in range(26):
            if z == 0:
                rows = [[int(i > r) for i in range(s)] for r in range(s - 1)]
            else:
                rows = [[rng.randrange(2 + z) for _ in range(s)] for _ in range(19)]
                rows.append([0] * s)
                if z % 2:
                    for row in rows:
                        row[0] = row[-1]
            pairs = list(combinations(range(s), 2))
            weights = {p: sum(abs(row[p[0]] - row[p[1]]) for row in rows) for p in pairs}
            part = list(range(s))
            tree = []
            for i, j in sorted(pairs, key=weights.get):
                a, b = part[i], part[j]
                if a != b:
                    part = [a if c == b else c for c in part]
                    tree.append((i, j))
            total = Q(0)
            for row in rows:
                scores = {p: Q(abs(row[p[0]] - row[p[1]]), weights[p]) if weights[p] else Q(0)
                          for p in pairs}
                b = max(scores.values())
                assert b <= sum(scores[e] for e in tree)
                total += b
            assert total <= sum(weights[e] > 0 for e in tree)
            if not z:
                assert total == s - 1
            cases += 1
    print(f"共检查 {cases} 组伪度量总量界，含树割等号情形。")


def circle(t):
    return 2 * t / (1 + t**2), (1 - t**2) / (1 + t**2)


def check_shared_reference():
    # 直接让三枚有理交点落在同一真实参考圆上，横中心和轴比随目标变化。
    cases = 0
    for sign in (-1, 1):
        for offset in (2, 20, 60):
            origin = Q(sign, 1 << offset)
            step = Q(1, 1 << (offset + 120))
            base = 128
            _, y0 = circle(origin)
            kappa = 1 / (2 * y0**3)
            targets = []
            probes = []
            for j in range(4):
                roots = [circle(origin + step * a)
                         for a in (-1, base**(3 * j + 1), base**(3 * j + 3))]
                (x, y), (u, v), (p, q) = roots
                slope = (v - y) / (u - x)
                alpha = ((q - v) / (p - u) - slope) / (p - x)
                beta = slope - alpha * (x + u)
                const = y - x * (beta + alpha * x)
                change = Q(sign, 1 << (16 + (3 * j) % 7))
                amp = change * (-alpha - kappa)
                assert amp > 0 and 1 + change * alpha > 0
                assert all((alpha * a + beta) * a + const == b for a, b in roots)
                targets.append((alpha, beta, const, change, amp))
                probes.append(circle(origin + step * base**(3 * j + 2)))
            for j, (x, y) in enumerate(probes):
                gaps = []
                for a, b, c, dc, amp in targets:
                    parabola = (a * x + b) * x + c
                    rad = 1 - x**2 - dc * parabola + dc**2 / 4
                    den = 1 << 1100
                    num = isqrt((rad.numerator * den**2) // rad.denominator)
                    lo = dc / 2 + Q(num, den)
                    hi = lo + Q(1, den)
                    gaps.append(((lo - y) / amp, (hi - y) / amp))
                assert gaps[j][0] > 0
                for k in range(4):
                    if k != j:
                        assert -gaps[k][1] > 8 * gaps[j][1]
                        cases += 1
    print(f"左右两侧共检查 {cases} 项共用参考圆的交叉高度界，含靠近水平切线的样本。")


def check_mixed_pairs():
    # 每行两个不同中心，围成环的参考之外再各有独有参考，辅助目标跟随参考。
    rng = Random(3817)
    count = 0
    for n in range(3, 15):
        live = [{(x - 1) % n, x, n + x, 2 * n + x} for x in range(n)]
        power = []
        choices = []
        for x in range(n):
            p = [rng.randrange(-10, 11) for _ in range(9 * n)]
            left, right = [(x - 1) % n, n + x], [x, 2 * n + x]
            for a in live[x]:
                for k in (a + 3 * n, a + 6 * n):
                    p[k] = p[a] + rng.randrange(5, 13)
            power.append(p)
            pairs = set()
            for u, v in product(left, right):
                a, b = sorted((u, v), key=lambda i: p[i])
                for k in (b + 3 * n, b + 6 * n):
                    assert [y for y in range(n) if {a, b} <= live[y]] == [x]
                    assert p[k] - p[a] > 4
                    pairs.add((a, k))
            assert len(pairs) == 8
            choices.append(pairs)
            count += len(pairs)
        for _ in range(6):
            weights = [rng.randrange(1, 20) for _ in range(n)]
            mass = 0
            for x, pairs in enumerate(choices):
                minimum = min(sum(w * min(4, abs(p[a] - p[k])) for p, w in zip(power, weights))
                              for a, k in pairs)
                mass += Q(4 * weights[x], minimum)
            assert mass <= 9 * n - 1

    # 独立检验行数超过距离空间点数的情形，等质量分布精确支付全部割。
    for s in range(3, 10):
        masks = range(1, (1 << s) - 1)
        n = len(masks)
        for u, v in combinations(range(s), 2):
            crossings = sum(((x >> u) ^ (x >> v)) & 1 for x in masks)
            assert crossings >= Q(n, s - 1)
            assert Q(1, n) <= Q(s - 1, n)
    print(f"共检查 {count} 对交叉配对的唯一共同出场，另检查七组二值割的分布界。")


def feasible_three_rows(options, t):
    # 将概率单纯形写成三个坐标之和为一，用任意两条活跃约束枚举极点。
    constraints = [(1, 0, 0), (0, 1, 0), (0, 0, 1)]
    for i, rows in enumerate(options):
        for r in rows:
            constraints.append(tuple(-t if j == i else r[j] for j in range(3)))
    for (a, b, c), (d, e, f) in combinations(constraints, 2):
        v = (b * f - c * e, c * d - a * f, a * e - b * d)
        if sum(v) < 0:
            v = tuple(-z for z in v)
        if sum(v) > 0 and all(sum(i * j for i, j in zip(u, v)) >= 0 for u in constraints):
            return True
    return False


def check_minimax():
    rng = Random(3819)
    cases = feasible = 0
    for n in range(80):
        options = [[tuple(0 if i == j else rng.randrange(1 + n % 6) for j in range(3))
                    for _ in range(2)] for i in range(3)]
        # 三阶非负零对角阵的特征多项式为 z³-pz-q，p、q 非负。
        # 对正阈值，值非正等价于谱半径至少为该阈值。
        for t in (Q(1, 2), 1, 2, Q(7, 2), 6):
            above = True
            for (_, a, b), (c, _, d), (e, f, _) in product(*options):
                p = a * c + b * e + d * f
                q = a * d * e + b * c * f
                above &= t**3 <= p * t + q
            assert above == feasible_three_rows(options, t)
            feasible += above
            cases += 1
    assert 0 < feasible < cases
    print(f"共检查 {cases} 组三行谱半径与线性可行性对照，含 {feasible} 组可行样本。")


if __name__ == "__main__":
    check_triples()
    check_forests()
    check_tail()
    check_metric_mass()
    check_shared_reference()
    check_mixed_pairs()
    check_minimax()
