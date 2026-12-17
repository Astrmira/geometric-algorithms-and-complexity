"""用有理数重建截段包络、抽样深度和没有三重交时的切缝算例。"""

from collections import Counter
from fractions import Fraction as F
from itertools import combinations
from random import Random


def height(seg, x):
    return seg[2] * x + seg[3]


def crossing(a, b):
    return F(b[3] - a[3], a[2] - b[2]) if a[2] != b[2] else None


def sample_table(rng):
    """支撑线穿过抛物线上的两个已知点，保留长短不同的原定义域。"""
    ans = []
    while len(ans) < 7:
        l, r = sorted(rng.sample(range(1, 120), 2))
        u = l + rng.choice([-12, -3, 3, 8])
        v = r + rng.choice([-9, -2, 3, 10])
        # 在正高度区间里使用两条开带，避免三交和端点退化。
        seg = (u, v, l + r, 30000 - l * r, l, r)
        if u >= v or any(x in (a[0], a[1]) for x in (u, v) for a in ans):
            continue
        if any(a[2:4] == seg[2:4] for a in ans):
            continue
        big = ans + [seg]
        ends = {x for a in big for x in a[:2]}
        events = [crossing(a, b) for a, b in combinations(big, 2)]
        if None in events or len(set(events)) < len(events) or ends.intersection(events):
            continue
        assert height(seg, u) > 0
        ans.append(seg)
    return ans


def check_table(table, cuts, counts):
    n = len(table)
    pair_at = {}
    depth = {}
    for i, j in combinations(range(n), 2):
        a, b = table[i], table[j]
        x = crossing(a, b)
        if not (a[0] < x < a[1] and b[0] < x < b[1]):
            continue
        pair_at[x] = (i, j)
        depth[x] = sum(t[0] < x < t[1] and height(t, x) < height(a, x) for t in table)
    # 在所有事件间取中点，独立重建每个子样本的获胜次序。
    xs = sorted(set(pair_at).union(x for a in table for x in a[:2]))
    orders = []
    for p, q in zip(xs, xs[1:]):
        x = F(p + q, 2)
        orders.append(sorted(
            (i for i, a in enumerate(table) if a[0] < x < a[1]),
            key=lambda i: height(table[i], x),
        ))
    hist = Counter()
    for mask in range(1 << n):
        winners = [next((i for i in order if (mask >> i) & 1), None) for order in orders]
        for x, i, j in zip(xs[1:], winners, winners[1:]):
            if i == j or x not in pair_at:
                continue
            assert {i, j} == set(pair_at[x])
            hist[x, mask.bit_count()] += 1
        counts["样本"] += 1
    for x, (i, j) in pair_at.items():
        for prob in (F(1, 5), F(2, 3), F(1)):
            exact = sum(hist[x, k] * prob**k * (1 - prob)**(n - k) for k in range(n + 1))
            assert exact == prob**2 * (1 - prob)**depth[x]
            counts["概率"] += 1
        if depth[x]:
            continue
        a, b = table[i], table[j]
        if any(t[0] < s < t[1] for s in cuts for t in (a, b)):
            counts["跨列"] += 1
            continue
        if height(a, x) == x*x + 30000:
            counts["零集"] += 1
            continue
        above = height(a, x) > x*x + 30000
        inside = []
        for t in (a, b):
            br = sorted({t[0], t[1]}.union(z for z in t[4:] if t[0] < z < t[1]))
            p, q = next((p, q) for p, q in zip(br, br[1:]) if p < x < q)
            if any(y in cuts for y in (p, q)) or (not above and (p in t[4:] or q in t[4:])):
                inside.append("上界或列端")
            elif p in t[4:] and q in t[4:]:
                assert above
                inside.append("弦")
            else:
                assert any(y in t[:2] and y not in t[4:] for y in (p, q))
                inside.append("带内原端点")
        case = next(c for c in ("上界或列端", "弦", "带内原端点") if c in inside)
        if case == "带内原端点":
            assert inside[0] == inside[1]
        counts[case] += 1


def slab():
    """求八张支撑平面的全部三交，检查最小厚度和奇异三元组。"""
    planes = [(2*F(t, 9), (-1)**(t-1)*F(3*t, 10), -F(t, 9)**2) for t in range(1, 9)]
    ys = []
    for (a, b, c), (d, e, f), (g, h, j) in combinations(planes, 3):
        num = (c - f)*(a - g) - (a - d)*(c - j)
        den = (a - d)*(b - h) - (a - g)*(b - e)
        if den:
            ys.append(abs(num/den))
        else:
            assert num != 0
    assert min(ys) == F(5, 1701) and len(ys) == 48
    for a, b in combinations(planes, 2):
        assert 0 < crossing((0, 1, a[0], a[2]), (0, 1, b[0], b[2])) < 1
    return min(ys)


def check_slits(k, counts):
    """按原式计算交弦、两岸所属平面片及每个切口子集的连通性。"""
    for j in range(1, k + 1):
        for i in range(1, k + 1):
            t = F(i, k + 1)
            x = 3*j+t
            assert 3*j < x < 3*j+1 and -2 < t-1 < 1-t < 2
    for above in (0, 1):
        # 前 k 片为带裂缝的大三角形，余下为各小三角形切出的 k+1 片。
        pieces = k + k*(k+1)
        edges = [(i, k+j*(k+1)+i+above) for i in range(k) for j in range(k)]
        for mask in range(1 << len(edges)):
            ids = list(range(pieces))
            chi = k*(1-k) + k*(k+1)
            for r, (a, b) in enumerate(edges):
                if (mask >> r) & 1:
                    x, y = ids[a], ids[b]
                    ids = [x if v == y else v for v in ids]
                    chi -= 1
            assert len(set(ids)) - chi == k*k
            if mask == (1 << len(edges)) - 1:
                assert len(set(ids)) == 2*k
            counts["切口"] += 1


def main():
    rng = Random(391)
    counts = Counter()
    for t in range(96):
        check_table(sample_table(rng), [30, 70] if t % 2 else [], counts)
    for k in (1, 2, 3):
        check_slits(k, counts)
    assert all(counts[z] for z in ("跨列", "上界或列端", "弦", "带内原端点"))
    print("直接换面与切口计数核验通过", dict(counts))
    print("八平面三交的最小绝对纵坐标", slab())


if __name__ == "__main__":
    main()
