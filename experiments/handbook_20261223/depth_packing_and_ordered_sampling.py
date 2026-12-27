"""有限核验闭半平面深度、极点清单、逐行删除与双重抽样中的截断。"""
from functools import lru_cache
from itertools import combinations, combinations_with_replacement
from math import gcd


def cross(a, b):
    return a[0] * b[1] - a[1] * b[0]


def dot(a, b):
    return a[0] * b[0] + a[1] * b[1]


def vector(p, z):
    return p[0] * z[2] - z[0], p[1] * z[2] - z[1]


def line(p, q):
    return p[1] - q[1], q[0] - p[0], cross(p, q)


def vertices(points):
    """齐次坐标末项为正，交点只用整数运算。"""
    answer = {(x, y, 1) for x, y in points}
    lines = {line(p, q) for p, q in combinations(points, 2) if p != q}
    for (a, b, c), (d, e, f) in combinations(lines, 2):
        w = a * e - b * d
        if w:
            x, y = b * f - c * e, c * d - a * f
            g = gcd(x, y, w) * (1 if w > 0 else -1)
            answer.add((x // g, y // g, w // g))
    return sorted(answer)


def depth(row, z):
    """扫过每个非零方向，取开半圆下端刚越过该方向时的计数。"""
    delta = [vector(p, z) for p in row]
    same = delta.count((0, 0))
    others = [v for v in delta if v != (0, 0)]
    return same + min((sum(cross(u, v) > 0 or
                           (cross(u, v) == 0 and dot(u, v) < 0)
                           for v in others) for u in others), default=0)


def contains(row, z):
    """独立地用一点、两点和非退化三角形判断凸包包含。"""
    delta = [vector(p, z) for p in row]
    if (0, 0) in delta:
        return True
    if any(cross(a, b) == 0 and dot(a, b) < 0
           for a, b in combinations(delta, 2)):
        return True
    for a, b, c in combinations(delta, 3):
        s = cross(a, b), cross(b, c), cross(c, a)
        if min(s) > 0 or max(s) < 0:
            return True
    return False


def check(points):
    sites = vertices(points)
    probes = sorted(set(sites) | {(x, y, 3) for x in range(-5, 13, 2)
                                  for y in range(-6, 14, 2)})
    masks = list(range(1 << len(points)))
    rows = [[p for i, p in enumerate(points) if mask >> i & 1] for mask in masks]
    profiles = {}
    for z in probes:
        values = [depth(row, z) for row in rows]
        deletion = [0] * len(rows)
        for mask in masks[1:]:
            if contains(rows[mask], z):
                deletion[mask] = 1 + min(deletion[mask ^ (1 << i)]
                                         for i in range(len(points)) if mask >> i & 1)
        assert values == deletion
        profiles[z] = values
    for z in probes:
        assert any(all(x <= y for x, y in zip(profiles[z], profiles[v]))
                   for v in sites)

    @lru_cache(None)
    def exact_stabbing(required):
        """按一条未命中行分支，穷尽所有候选刺点。"""
        if not required:
            return 0
        bit = required & -required
        return 1 + min(exact_stabbing(required & ~hit)
                       for hit in hits if hit & bit)

    cases = 0
    for k in range(1, len(points) + 1):
        half = (k + 1) // 2
        small = [i for i in masks if i.bit_count() == half]
        hits = {sum(1 << j for j, mask in enumerate(small) if profiles[z][mask])
                for z in sites}
        exact_stabbing.cache_clear()
        tau = exact_stabbing((1 << len(small)) - 1)
        large = [i for i in masks if i.bit_count() == k]
        for family in (large, large[::2], large[::3]):
            weight = [1 + i % 5 for i in family]
            bound = max(sum(w * profiles[z][i] for w, i in zip(weight, family))
                        for z in sites)
            assert tau * bound >= (k - half + 1) * sum(weight)
            cases += 1
    return len(sites), len(probes) * len(masks), cases


def sample_check():
    """重复抽行与抽点。只在样本度数达标时才以截断和控制深度。"""
    p = [(0, 0), (1, 3), (2, 4), (3, 3), (4, 0),
         (-1, -1), (5, -1), (5, 5), (-1, 5)]
    families = [(0, 1, 3), (0, 2, 4), (1, 2, 3), (0, 3, 4)]
    checked = 0
    truncated = 0
    for chosen in combinations_with_replacement(range(len(families)), 3):
        rows = [families[i] for i in chosen]
        degrees = [sum(j in row for row in rows) for j in range(len(p))]
        for sample in combinations_with_replacement(range(len(p)), 4):
            cap = max(degrees[j] for j in sample)
            for z in vertices([p[j] for j in sample]):
                counts = [0] * len(p)
                total = 0
                for row in rows:
                    # 在原行取最小半平面，边界向两侧的小偏转用整数方向实现。
                    directions = [vector(p[j], z) for j in row]
                    halves = [[j for j, v in zip(row, directions)
                               if cross(u, v) > 0 or
                               (cross(u, v) == 0 and dot(u, v) <= 0)]
                              for u in directions if u != (0, 0)]
                    selected = min(halves, key=len, default=row)
                    for j in selected:
                        counts[j] += 1
                    total += depth([p[j] for j in sample if j in row], z)
                estimate = sum(min(counts[j], cap) for j in sample)
                assert total <= estimate == sum(counts[j] for j in sample)
                truncated += int(max(counts) > cap)
                checked += 1
    assert truncated > 0
    return checked, truncated


if __name__ == "__main__":
    tables = [[(0, 0), (1, 3), (2, 4), (3, 3), (4, 0), (2, -1), (2, 1)],
              [(0, 0), (0, 0), (1, 0), (3, 0), (1, 1), (1, -1), (1, 2)],
              [(0, 0), (1, 0), (1, 0), (2, 0), (3, 0)]]
    results = [check(points) for points in tables]
    print("三张表的极点清单大小", [r[0] for r in results])
    print("深度与最少删除逐项相等", sum(r[1] for r in results), "项，装填下界",
          sum(r[2] for r in results), "组通过")
    count, actual = sample_check()
    print("重复抽行和标号后的截断估计", count, "组通过，未抽中标号发生截断", actual, "组")
