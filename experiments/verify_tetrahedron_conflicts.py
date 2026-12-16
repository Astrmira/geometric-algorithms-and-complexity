"""核验笔记 236–239 的等权抽样、四面体、三角形和多尺度地址。"""

from collections import Counter
from itertools import combinations, product
from math import comb, factorial, gcd

from verify_paired_scales import bits, block, local_labels, xy


def require(ok, message):
    if not ok:
        raise ArithmeticError(message)


def check_sampling():
    """用整数左右互乘核对双样本条件概率及重复标签的交点费用。"""
    tests = 0
    for size in range(2, 34):
        for first in range(2, size):
            for trace in range(2, size + 1):
                for k in range(2, min(first, trace) + 1):
                    feasible = range(max(k, trace - (4 * k + 2), first + trace - size),
                                     min(first, trace) + 1)
                    success = sum(comb(trace, a) * comb(size - trace, first - a)
                                  for a in feasible)
                    count = max(k, (trace + 5) // 6)
                    require(success * size ** count <=
                            comb(size, first) * comb(trace, count) * first ** count,
                            "两批样本的条件概率过大")
                    tests += 1
    for n in range(1, 8):
        for d in range(2, 6):
            for stored in (set(), set(combinations(range(n), d)),
                           {a for a in combinations(range(n), d) if sum(a) % 3 == 0}):
                upper = comb(d, 2) * n ** (d - 1)
                repeats = common = 0
                for row in product(range(n), repeat=d):
                    repeats += len(set(row)) < d
                    common += tuple(sorted(row)) in stored
                require(repeats <= upper, "重复标签概率超界")
                require(common == len(stored) * factorial(d), "相交元组系数错误")
                tests += 1
    return tests


def faces(x, y, j, base, top):
    """以整数给出四个向内的面方程，纵读数为 y/base。"""
    return [(sign * 2, 0, 8 ** (2 * j), -sign * 2 * x) for sign in (-1, 1)] + [
        (0, sign * 2 * 8 ** j * base * top,
         -base - sign * 2 * 8 ** j * y * top, base * top) for sign in (-1, 1)]


def values(matrix, point):
    x, y, z, scale = point
    return [a * x + b * y + c * z + d * scale for a, b, c, d in matrix]


def check_model(k, m):
    """同时核验读数、四个顶点、子盒余量和位于平行平面上的实际三角形。"""
    level = max(k * 4, k + m)
    a, b = k + 2 * m, k + m
    base, top = 8 ** b, 8 ** (level + 1)
    labels = list(local_labels(k, m))
    points = []
    for i, u, w in labels:
        x, y = xy(u, w)
        z = 8 ** i
        points.append((x * base, int(y * base) * z, z * base, base))
    require(len(points) == len(set(points)) == k * 2 ** a, "标签点重复")
    new_x = sorted(x * 8 ** (9 * level) + y * 8 ** (4 * level) + z
                   for x, y, z, _ in points)
    require(all(v - u >= base for u, v in zip(new_x, new_x[1:])), "剪切未分开第一坐标")
    count = vertex_count = row_count = 0
    radius = 8 ** (12 * level)
    for j in range(m + 1):
        for s, t in product(bits(1, a), bits(1, b)):
            x, yt = xy(s, t)
            y = int(yt * base)
            matrix = faces(x, y, j, base, top)
            corners = [(x * 2 * 8 ** j, sign, 0, 2 * 8 ** j) for sign in (-1, 1)]
            corners += [((2 * x + sign * 8 ** (2 * j) * top) * base,
                         2 * y * top, 2 * base * top, 2 * base) for sign in (-1, 1)]
            missing = set()
            for v in corners:
                h = values(matrix, v)
                require(h.count(0) == 3 and max(h) > 0, "顶点未落在相应三个面上")
                missing.add(h.index(max(h)))
                vertex_count += 1
            require(len(missing) == 4, "四个顶点没有分别对应四个面")
            costs = [base * 2 * sum(abs(c) for c in row[:3]) for row in matrix]
            for pt, (i, u, w) in zip(points, labels, strict=True):
                hit = block(i, j, u, w) == block(i, j, s, t)
                row = values(matrix, pt)
                lower = [v * radius - cost for v, cost in zip(row, costs, strict=True)]
                upper = [v * radius + cost for v, cost in zip(row, costs, strict=True)]
                require(min(lower) > 0 if hit else min(upper) < 0, "剪切后子盒越过判定面")
                for dy, dz in ((1, 0), (0, 1), (-1, -1)):
                    margin = min(r * radius + b0 * dy + c0 * dz
                                 for r, (_, b0, c0, _) in zip(row, matrix, strict=True))
                    require((margin > 0) == hit and margin != 0, "微小三角形顶点误判")
                count += 1
            row_count += 1
    return row_count, vertex_count, count


def check_sequence():
    """直接读编号的低位，核对丢失、剩余类、覆盖门槛和每轮块计数。"""
    rounds = []
    p = [0] * 5
    level = 4
    for step in range(160):
        tree = step % 5
        k = 1 << (level.bit_length() - 3)
        m = level - p[tree] - k
        require(2 * p[tree] <= level and 4 * m >= level, "树深归纳不成立")
        if p[tree]:
            require(level <= 16 * p[tree], "读取位数不足以控制坐标长度")
        else:
            require(level <= 64, "首次读取过深")
        rounds.append((level, level + m, tree, p[tree], k))
        p[tree] = level + m + k.bit_length() - 1
        level += m
    tests = 0
    for start, n, step in product((0, 1, 17, 673, 10**15 + 12),
                                  (384, 719, 768, 1491, 3401, 16384, 67121),
                                  (1, 3, 7, 9, 11, 87, 10001)):
        require(gcd(step, 10) == 1, "步长不合格")
        for z in range(4, (n // 24).bit_length()):
            _, _, tree, read, k = next(info for info in rounds if info[0] <= z <= info[1])
            modulus = k * 2 ** z
            quotients = [i // 5 for i in range(start, start + n * step, step)
                         if i % 5 == tree]
            ns = len(quotients)
            require(ns >= n // 5 and 6 * ns >= n, "树负载不平衡")
            counts = Counter(q % modulus for q in quotients if q >= 2 ** read)
            stopped = ns - sum(counts.values())
            require(stopped <= 2 ** read and 24 * stopped <= n, "末端盒超额")
            cap = (ns + modulus - 1) // modulus
            require(max(counts.values()) <= cap, "读数块余量不足")
            require(24 * 2 ** z <= n and 24 * stopped + n <= 12 * ns, "门槛或损失超额")
            require(ns * 2 >= cap * min(ns, modulus), "向上取整损失过大")
            tests += 1
    return tests


if __name__ == "__main__":
    print(f"抽样与重复计数通过 {check_sampling():,} 项")
    models = [check_model(k, m) for k, m in ((1, 1), (2, 1), (3, 1), (1, 2), (2, 2))]
    rows, vertices, total = map(sum, zip(*models, strict=True))
    print(f"核对 {rows:,} 只开四面体、{vertices:,} 个顶点和 {total:,} 次子盒与标签判定")
    print(f"固定序列核对 160 轮和 {check_sequence():,} 个等差段与门槛组合")
