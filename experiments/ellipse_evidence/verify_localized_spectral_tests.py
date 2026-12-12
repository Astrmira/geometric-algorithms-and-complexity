"""用分数、有限图与真实近圆椭圆检查笔记 38ih 至 38im 的代数和计数。"""

from collections import deque
from fractions import Fraction as Q
from itertools import combinations, product
from math import comb, isqrt
from random import Random


def linear_solve(matrix, rhs):
    """有理消元，同时返回系数矩阵的行列式。"""
    n = len(matrix)
    rows = [list(map(Q, row)) + [Q(z)] for row, z in zip(matrix, rhs)]
    det = Q(1)
    for i in range(n):
        pivot = next((j for j in range(i, n) if rows[j][i]), None)
        if pivot is None:
            return Q(0), None
        if i != pivot:
            rows[i], rows[pivot] = rows[pivot], rows[i]
            det = -det
        c = rows[i][i]
        det *= c
        rows[i] = [v / c for v in rows[i]]
        for j in range(n):
            if i != j and rows[j][i]:
                a = rows[j][i]
                rows[j] = [v - a * u for v, u in zip(rows[j], rows[i])]
    return det, [row[-1] for row in rows]


def energy_kernel(values):
    return [[4 * a * b / (a + b) ** 2 for b in values] for a in values]


def check_gram():
    rng = Random(381)
    count = 0
    for n in range(2, 9):
        for _ in range(15):
            values = [Q(a, 29) for a in rng.sample(range(1, 401), n)]
            g = energy_kernel(values)
            for size in range(1, n + 1):
                det, _ = linear_solve([row[:size] for row in g[:size]], [0] * size)
                assert det > 0
            for i, j in combinations(range(n), 2):
                a, b = values[i], values[j]
                assert 1 - g[i][j] == ((a - b) / (a + b)) ** 2
                count += 1
    return count


def circle(t):
    return 2 * t / (1 + t * t), (1 - t * t) / (1 + t * t)


def check_ellipse_jets():
    """在两个轴侧做三点插值，仅核查同一目标的读数和分离。"""
    count = 0
    for sign in [-1, 1]:
        t0 = Q(sign, 3)
        x, y = circle(t0)
        kappa = 1 / (2 * y**3)
        data = []
        for i in range(20):
            u = Q(1, 64 ** (22 - i))
            pts = [circle(t0 + s) for s in (u, 2 * u, Q(1, 50))]
            _, (a, b, c) = linear_solve([[p * p, p, 1] for p, _ in pts],
                                        [q for _, q in pts])
            lam = Q(sign, 10**7)
            gamma, bx, cy, const = 1 - lam * a, -lam * b, lam, -1 - lam * c
            assert abs(gamma - 1) < Q(1, 1000) and const < 0
            for p, q in pts:
                assert q * q + gamma * p * p + bx * p + cy * q + const == 0
                assert 2 * q + cy > 0
            h = y * y + gamma * x * x + bx * x + cy * y + const
            v = -(2 * (gamma - 1) * x + bx - cy * x / y)
            amp = gamma - 1 - kappa * cy
            assert min(h, v, amp) > 0
            t1, t2 = pts[0][0] - x, pts[1][0] - x
            assert Q(1, 4) < h / (amp * t1 * t2) < 4
            assert Q(1, 4) < v / (amp * t2) < 4
            if data:
                h0, v0, a0 = data[-1]
                assert h / v > 9 * h0 / v0 and v / amp > 9 * v0 / a0
            data.append((h, v, amp))
        # 加入不参加指定位置的读数，检查统一的盒子定位。
        extra = [tuple(k * z for z in p) for p in data for k in (Q(3, 4), 2, -1)]
        for p in data + extra:
            hits = [i for i, center in enumerate(data)
                    if all(Q(1, 2) < a / b < Q(3, 2) for a, b in zip(p, center))]
            assert len(hits) <= 1
            if p in data:
                assert hits == [data.index(p)]
            count += 1
    return count



def check_common_probes():
    """用目标圆和参考弧之差的有理界读取共同矩阵，两个方向分别取样。"""
    checks = 0
    for sign, ascending in product((-1, 1), (True, False)):
        base = Q(sign, 3)
        left, y0 = circle(base)
        data = []
        for i in range(13):
            u = Q(1, 256 ** (15 - i))
            pts = [circle(base + z) for z in (u, 2 * u, Q(1, 50))]
            _, (a, b, c) = linear_solve([[p * p, p, 1] for p, _ in pts],
                                        [q for _, q in pts])
            lam = Q(sign, 10**7)
            if not ascending:
                lam /= 256 ** (2 * i)
            xi = (-lam * a, -lam * b, lam, -lam * c)
            point = circle(base + Q(3, 2) * u)
            h = lam * (y0 - a * left**2 - b * left - c)
            v = lam * (2 * a * left + b + left / y0)
            amp = -lam * (a + 1 / (2 * y0**3))
            assert min(v, h, amp) > 0
            if data:
                assert (v > data[-1][3]) == ascending
                assert point[0] - left > 100 * (data[-1][1][0] - left)
            # 基准圆的上弧在两个外侧采样点位于这枚参考外部，中央位于内部。
            for offset, expected in [(u / 2, 1), (Q(3, 2) * u, -1), (3 * u, 1)]:
                p, q = circle(base + offset)
                value = xi[0] * p**2 + xi[1] * p + xi[2] * q + xi[3]
                assert expected * value > 0
            data.append((xi, point, h, v, amp))

        def read(i, j):
            # 准确值等于两个扰动项之差再加纵向系数差乘上弧升高量。
            # 目标圆纵坐标大于四分之三，故升高量以本列负扰动的绝对值为上界。
            p, q = data[i][1]
            assert q > Q(3, 4)
            def value(t):
                a, b, c, d = data[t][0]
                return a * p**2 + b * p + c * q + d
            own, other = value(i), value(j)
            assert own < 0 < other
            error = abs(data[j][0][2] - data[i][0][2]) * (-own)
            return other - own - error, other - own + error

        for w in range(12):
            previous = Q(0)
            for v in range(w + 1, 13):
                if ascending:
                    low, high = read(w, v)
                    target = data[v][2]
                else:
                    low, high = read(v, w)
                    target = data[w][4] * (data[v][1][0] - left)**2
                assert 9 * target / 10 <= low <= high <= 11 * target / 10
                assert low > 100 * previous
                previous = high
                checks += 1
    return checks


def check_partial_entry():
    """让最后一个位置越过边界，核对仅一名进入时的高阶平方衰减。"""
    count = 0
    for d, m in product(range(5), range(4, 12)):
        step = Q(1, 2**m)
        coeff = [(-1)**i * comb(d + 1, i) for i in range(d + 2)]
        grid = [Q(1, 2) + (i - d) * step for i in range(d + 2)]
        scores = [max(0, 1 - 4 * (z - 1)**2)**(d + 1) for z in grid]
        assert sum(q > 0 for q in scores) == 1
        for power in range(d + 1):
            assert sum(w * z**power for w, z in zip(coeff, grid)) == 0
        amount = sum(w * q for w, q in zip(coeff, scores))
        assert 0 < amount**2 <= (4 * step)**(2 * d + 2)
        count += 1
    return count


def check_delayed_third_root():
    """只保留首标时，核查第三根越过全部位置以及两种矩阵读取。"""
    x0, y0 = Q(3, 5), Q(4, 5)
    sigma, omega = Q(1, 8), 64
    b0, b = Q(1, 8192), Q(1, 10)
    coords = [Q(1, 2 ** (16 + 8 * i)) for i in reversed(range(10))]

    def taylor(z):
        return y0 - x0 / y0 * z - z**2 / (2 * y0**3)

    def sign_at(z, pos):
        threshold = taylor(z) - ((z - pos)**2 - (sigma * pos)**2) / omega
        assert threshold > 0
        q = 1 - (x0 + z)**2 - threshold**2
        return (q > 0) - (q < 0)

    def height_interval(pos, scale):
        # 解上弧的一元二次式。对判别式平方根作整数向下、向上夹逼。
        c = scale * omega
        rhs = 1 - (x0 + pos)**2 + scale * ((sigma * pos)**2 + omega * taylor(pos))
        disc = c**2 + 4 * rhs
        grid = 1 << 512
        h = isqrt((disc * grid**2).numerator // (disc * grid**2).denominator)
        low, high = (Q(h, grid) - c) / 2, (Q(h + 1, grid) - c) / 2
        assert low**2 + c * low <= rhs <= high**2 + c * high
        return low, high

    count = 0
    for rising in (True, False):
        scales = [Q(1, 2**23) * (1 if rising else (coords[0] / z)**2) for z in coords]
        for i, z in enumerate(coords):
            assert [sign_at(t, z) for t in (z / 2, z, 2 * z, b0, b)] == [1, -1, 1, 1, -1]
            assert all(sign_at(w, z) == 1 for w in coords if w != z)
            assert all(sign_at(4 * w, z) == 1 for w in coords)
            for j in range(i + 1, len(coords)):
                # 在较晚名字之后取一标记，较早上弧已经低于基准圆。
                # 利用隐式式相减，直接判定这一标记破坏真正的右端回返。
                right = 4 * coords[j]
                assert sign_at(right, z) > 0 and scales[j] <= scales[i]
                early = (right - z)**2 - (sigma * z)**2
                late = (right - coords[j])**2 - (sigma * coords[j])**2
                assert late < early
                u, v = (i, j) if rising else (j, i)
                pu, pv = coords[u], coords[v]
                a, c = scales[u], scales[v]
                low, high = height_interval(pu, a)
                target = (1 - sigma**2) * c * pv**2 if rising else c * pu**2
                for height in [low, high]:
                    entry = c * ((pu - pv)**2 - (sigma * pv)**2) + a * (sigma * pu)**2
                    entry += (c - a) * omega * (height - taylor(pu))
                    assert Q(49, 50) < entry / target < Q(51, 50)
                count += 1
    return count


def check_moments():
    """同一条参数直线上的有限差分消去低阶项，再核算平方余项。"""
    cases = 0
    for d in range(5):
        a = [(-1)**i * comb(d + 1, i) for i in range(d + 2)]
        for power in range(d + 1):
            assert sum(w * i**power for i, w in enumerate(a)) == 0
        # 展开 (1 - 4(1/8 + t)^2) 的幂，独立计算余项。
        coeff = [Q(1)]
        for _ in range(d + 1):
            poly = [Q(0)] * (len(coeff) + 2)
            for i, q in enumerate(coeff):
                for h, c in enumerate([Q(15, 16), -1, -4]):
                    poly[i + h] += c * q
            coeff = poly
        for m in range(6, 15):
            step = Q(1, 2**m)
            z = [i * step for i in range(d + 2)]
            actual = sum(w * (1 - 4 * (Q(1, 8) + t) ** 2) ** (d + 1)
                         for w, t in zip(a, z))
            tail = sum(w * c * t**i for w, t in zip(a, z)
                       for i, c in enumerate(coeff) if i > d)
            assert actual == tail
            bound = sum(map(abs, a)) * sum(map(abs, coeff[d + 1:]))
            assert actual**2 <= bound**2 * max(z)**(2 * d + 2)
            cases += 1
    return cases


def squared_distance(p, q):
    return sum((x - y) ** 2 for x, y in zip(p, q))


def subdivided_graph(edges, steps):
    """把每条原边细分，原点放在目标侧。"""
    graph = {v: set() for edge in edges for v in edge}
    targets = set(graph)
    for a, b in edges:
        nodes = [a] + list(range(len(graph), len(graph) + 2 * steps - 1)) + [b]
        targets.update(nodes[2:-1:2])
        for u, v in zip(nodes, nodes[1:]):
            graph.setdefault(u, set()).add(v)
            graph.setdefault(v, set()).add(u)
    return graph, targets


def shortest_dag(graph, root):
    dist = {root: 0}
    queue = deque([root])
    while queue:
        u = queue.popleft()
        for v in sorted(graph[u]):
            if v not in dist:
                dist[v] = dist[u] + 1
                queue.append(v)
    return dist, {u: [v for v in graph[u] if dist[v] + 1 == dist[u]] for u in graph}


def check_transport():
    total, active = 0, 0
    for edges, base_girth in [(list(combinations(range(4), 2)), 3),
                              (list(product(range(3), range(3, 6))), 4),
                              ([(i, (i + 1) % 5) for i in range(5)], 5)]:
        for steps in [1, 2, 3]:
            graph, targets = subdivided_graph(edges, steps)
            girth = 2 * steps * base_girth
            for root in targets:
                dist, parents = shortest_dag(graph, root)
                labels = sorted(graph[root])
                prob, paths, budget = {}, {root: [(root,)]}, {}
                for u in sorted(dist, key=dist.get):
                    if u == root:
                        continue
                    paths[u] = [p + (u,) for v in parents[u] for p in paths[v]]
                    if dist[u] == 1:
                        prob[u] = [Q(v == u) for v in labels]
                        budget[u] = Q(0)
                    else:
                        prev = parents[u]
                        prob[u] = [sum(prob[v][i] for v in prev) / len(prev)
                                   for i in range(len(labels))]
                        budget[u] = sum(budget[v] + squared_distance(prob[u], prob[v])
                                        for v in prev) / len(prev)
                    assert sum(prob[u]) == 1
                    assert budget[u] == 1 - sum(x**2 for x in prob[u])
                for i in targets - {root}:
                    total += 1
                    neighbors = sorted(graph[i])
                    k = len(neighbors)
                    mean = [sum(prob[v][h] for v in neighbors) / k for h in range(len(labels))]
                    value = sum(squared_distance(mean, prob[v]) for v in neighbors) / (k - 1)
                    assert value <= 2
                    assert value <= sum(squared_distance(prob[i], prob[v])
                                        for v in neighbors) / (k - 1)
                    if not value:
                        continue
                    active += 1
                    assert 2 * dist[i] + 2 >= girth
                    # 在实际最短路列表中找带指定首边和相邻边的两条路。
                    for h, first in enumerate(labels):
                        for v in neighbors:
                            if prob[v][h] == prob[i][h]:
                                continue
                            end = max((i, v), key=dist.get)
                            assert any(set(p[1:-1]).isdisjoint(q[1:-1])
                                       and first in (p[1], q[1])
                                       and (p[-2] in (i, v) or q[-2] in (i, v))
                                       for p, q in combinations(paths[end], 2))
    assert 0 < active < total
    return total, active


def forest_rank(edges):
    comp = {v: v for edge in edges for v in edge}
    rank = 0
    for a, b in edges:
        left, right = comp[a], comp[b]
        if left != right:
            rank += 1
            comp = {k: left if v == right else v for k, v in comp.items()}
    return rank


def nonempty_subsets(items):
    for k in range(1, len(items) + 1):
        yield from combinations(items, k)


def density(edges):
    return max(Q(len(a), forest_rank(a)) for a in nonempty_subsets(edges))


def harmonic_potential(edges, weights, a, b):
    vertices = {v for e in edges for v in e}
    fixed = {a: Q(0), b: Q(1)}
    # 对不含边界点的分量固定一个任意根。
    seen = set()
    for start in vertices:
        if start in seen:
            continue
        group = {start}
        for _ in vertices:
            group.update(w for e in edges if group.intersection(e) for w in e)
        if not group.intersection(fixed):
            fixed[start] = Q(0)
        seen.update(group)
    free = sorted(vertices - set(fixed))
    mat = [[Q(0) for _ in free] for _ in free]
    rhs = [Q(0)] * len(free)
    for m, v in enumerate(free):
        for e, weight in zip(edges, weights):
            if v not in e:
                continue
            u = e[0] + e[1] - v
            mat[m][m] += weight
            if u in fixed:
                rhs[m] += weight * fixed[u]
            else:
                mat[m][free.index(u)] -= weight
    _, values = linear_solve(mat, rhs)
    z = {**fixed, **dict(zip(free, values))}
    assert all(0 <= q <= 1 for q in z.values())
    return z


def check_exact_optimum():
    count = 0
    for edges in nonempty_subsets(list(combinations(range(4), 2))):
        d = density(edges)
        # 四点缺一边图的共用弦取较大权，令全图各边的杠杆值相等。
        deg = [sum(i in e for e in edges) for i in range(4)]
        weights = [Q(3, 2) if len(edges) == 5 and deg[a] == deg[b] == 3 else Q(1)
                   for a, b in edges]
        matrix = []
        leverage = Q(0)
        for y, (a, b) in enumerate(edges):
            z = harmonic_potential(edges, weights, a, b)
            row = [(z[i] - z[j]) ** 2 for i, j in edges]
            energy = sum(w * q for w, q in zip(weights, row))
            leverage += weights[y] / energy
            assert energy <= d * weights[y] and row[y] == 1
            matrix.append([Q(i == y) * d - q for i, q in enumerate(row)])
        assert leverage == forest_rank(edges)
        # 上一行和界给出谱上界，精确特征根给出相反方向。
        assert linear_solve(matrix, [0] * len(edges))[0] == 0
        count += 1
    return count


def check_candidate_rounding():
    rng = Random(382)
    all_edges = list(combinations(range(5), 2))
    count = 0
    for n in range(2, 7):
        for _ in range(20):
            families = [rng.sample(all_edges, rng.choice([1, 2])) for _ in range(n)]
            least = min(density(choice) for choice in product(*families))
            bound = max(Q(len(group), forest_rank(set().union(*group)))
                        for group in nonempty_subsets(families))
            assert max(1, bound) <= least <= -(-bound // 1)
            count += 1
    return count


if __name__ == "__main__":
    print("平方核的有理比较通过，共", check_gram(), "对")
    print("真实近圆椭圆的锚点读取和盒子定位通过，共", check_ellipse_jets(), "次")
    print("有限差分消去和平方余项通过，共", check_moments(), "组")
    total, active = check_transport()
    print("最短路传送通过，共", total, "对不同目标，其中", active, "对有正能量")
    print("四点简单图的精确最优值通过，共", check_exact_optimum(), "张非空图")
    print("候选配对的取整界通过，共", check_candidate_rounding(), "组")
    print("共同独占点的双向矩阵读取通过，共", check_common_probes(), "对")
    print("仅一名进入窗口的平方余项通过，共", check_partial_entry(), "组")
    print("第三根越界、右端回返失败与首标矩阵估计通过，共", check_delayed_third_root(), "对")
