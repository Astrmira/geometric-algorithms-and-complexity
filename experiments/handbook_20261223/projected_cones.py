"""在整数幂坐标上逐项检验单一缺失行的两侧选择、共同参考锥和插值。"""

from collections import Counter
from itertools import product


def tilings(m, solo):
    """指定单项后分别配对，保留下标次序。"""
    groups = []
    for start, end in ((0, solo), (solo + 1, m)):
        if start:
            groups.append([solo])
        for j in range(start, end, 2):
            groups.append(list(range(j, min(j + 2, end))))
    assert sum(groups, []) == list(range(m))
    return groups


def fixture(m, hole, speeds):
    """返回列坐标的二进指数、分块、参考列和两种试用门槛。"""
    assert min(speeds) >= 1 and len(speeds) == m
    assert (100 * (m + 1)) ** 4 < 2**44
    vis = [i for i in range(m + 1) if i != hole]
    coeff = [11 * j - 8 * (j % 3) for j in range(m)]
    slope = [0]
    for v in speeds:
        slope.append(slope[-1] + 46 * v)

    def full(x, i):
        return slope[i] * x + 7 * i

    def ratio(x, j):
        return full(x, vis[j]) - full(x, vis[j - 1]) + coeff[j] - coeff[j - 1]

    if hole == 0:
        side, solo, centers = "首行", 0, [0]
    elif hole == m:
        side, solo, centers = "末行", m - 1, [10 * m + 10]
    else:
        p, q = -11, 11
        low, high = [], []
        key = full(p, hole) - full(p, hole - 1) + full(q, hole + 1) - full(q, hole)
        for x in (-3, 0, 3):
            (low if full(x, hole + 1) - full(x, hole - 1) <= key else high).append(x)
        if len(low) > 1:
            side, solo, centers = "后位", hole - 1, low[:2]
        else:
            side, solo, centers = "前位", hole, high[:2]

    blocks = tilings(m, solo)
    assert len(blocks) <= (m + 1) // 2 + 1
    marks, limits = [], []
    refs = {}
    for i, block in enumerate(blocks):
        j = block[0]
        if hole in (0, m):
            start = 9 * i + 3
        else:
            assert block[-1] < hole or j >= hole
            if j < hole:
                start = (-10 if side == "后位" else -20) - 9 * (hole - 1 - block[-1])
            else:
                start = (13 if side == "后位" else 4) + 9 * (j - hole)
        if len(block) == 2:
            refs[vis[j]], refs[vis[j + 1]] = start, start + 5
            marks.append((start + 2, start + 3))
            limits.append((start, start + 5))
        elif j == solo and side in ("首行", "前位"):
            marks.append((start, start + 1))
            refs[vis[j]] = start + 2
            limits.append((start, start + 2))
        else:
            refs[vis[j]] = start
            marks.append((start + 1, start + 2))
            limits.append((start, start + 2))

    if len(centers) == 2:
        split = [b[0] for b in blocks].index(hole)
        assert limits[split-1][1] < min(centers) < max(centers) < limits[split][0]
    assert all(a[1] < b[0] for a, b in zip(limits, limits[1:]))
    return side, vis, coeff, blocks, marks, limits, centers, refs, full, ratio


def verify(m, hole, speeds, counts):
    """以幂指数表示每个正项，共同平移后作精确整数和，避免小数近似。"""
    side, vis, coeff, blocks, marks, limits, centers, refs, full, ratio = fixture(m, hole, speeds)
    counts[side] += 1
    for labels in product(*marks):
        sums = []
        for x in centers:
            refs[hole] = x
            weights = []
            w = 0
            for i, block in enumerate(blocks):
                j = block[0]
                if i:
                    if j == hole:
                        w += ratio(x, j)
                    else:
                        a = ratio(limits[i - 1][1], j)
                        b = ratio(limits[i][0], j)
                        assert b - a >= 46 and (a + b) % 2 == 0
                        w += (a + b) // 2
                weights.append(w - coeff[j] - full(labels[i], vis[j]))
                if len(block) == 2:
                    w += ratio(labels[i], j + 1)
            sums.append(weights)
            all_terms = [[v + full(z, h) for z, v in zip(labels, weights)] for h in range(m + 1)]
            lower = min(map(min, all_terms))
            total = [sum(1 << (y - lower) for y in terms) for terms in all_terms]
            assert set(refs) == set(range(m + 1))
            for i, r in refs.items():
                for h in range(m + 1):
                    if h == i:
                        continue
                    shift = full(r, i) - full(r, h)
                    assert (total[h] << max(shift, 0)) >= ((4 * (m + 1) * total[i]) << max(-shift, 0))
                    counts["非对角"] += 1
            counts["角点"] += 1
        if len(centers) == 2:
            step = ratio(centers[1], hole) - ratio(centers[0], hole)
            assert step > 0 and step % 2 == 0
            half = 1 << (step // 2)
            for i, block in enumerate(blocks):
                lo, hi = sums[0][i], sums[1][i]
                mid = lo + (step // 2 if block[0] >= hole else 0)
                assert min(mid, hi) >= lo
                assert (half + 1) << (mid - lo) == half + (1 << (hi - lo))
            counts["插值"] += 1


def main():
    if not __debug__:
        raise RuntimeError("请保留断言")
    counts = Counter()
    for m in range(2, 11):
        for hole in range(m + 1):
            for k in (0, 1, 2):
                speeds = [1] * m
                if 0 < hole < m and k:
                    speeds[hole - 2 + k] = 3
                verify(m, hole, speeds, counts)
    for m in range(2, 301):
        cost = max(len(tilings(m, i)) for i in range(m))
        assert cost <= (m + 1) // 2 + 1
        assert (cost < m - 1) == (m >= 6)
    assert min(counts["前位"], counts["后位"]) > 0
    print("预选投影单行缺失，首末、前位与后位各组", *(counts[k] for k in ("首行", "末行", "前位", "后位")))
    print("参考锥角点、逐项非对角不等式、双门槛插值", *(counts[k] for k in ("角点", "非对角", "插值")))
    print("单项分块数及递归主幂严格留量核对至三百行。有限核验不替代一般证明。")


if __name__ == "__main__":
    main()
