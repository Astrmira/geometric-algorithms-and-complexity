"""在有理切片上检验 515、516 的裁剪、闭路径与首末接触区间。"""

from collections import Counter
from fractions import Fraction as Q
from itertools import combinations
from math import prod
from random import Random

from verify_direct_switches_and_fold_cuts import crossing, height, sample_table


def examine(table, rng, stats):
    # 测试零集取一张抛物线、若干条直线，另加人为穿过交点的因子。
    left, right = Q(11), Q(107)
    table = [a for a in table if a[0] < right and a[1] > left]
    entries = []
    for i, j in combinations(range(len(table)), 2):
        a, b = table[i], table[j]
        x = crossing(a, b)
        if max(left, a[0], b[0]) < x < min(right, a[1], b[1]):
            entries.append((i, j, x))
    if not entries:
        return
    stats["切片"] += 1
    v = rng.choice(entries)[2]
    s = rng.choice(table)
    cuts = [Q(rng.randint(12, 106)) for _ in range(rng.randrange(4))]
    if rng.randrange(2):
        cuts.append(v)
    if rng.randrange(2):
        cuts.append(Q(s[0]))
    span = rng.randrange(3) == 0
    clipped = [(max(left, Q(a[0])), min(right, Q(a[1]))) for a in table]

    def f(a, x):
        # 端点 l、r 是支撑与抛物线的两个根，纵坐标取自截段。
        z = height(a, x)
        return (x*x + 30000 - z) * prod(x-c for c in cuts) * (z-height(s, x) if span else 1)

    positive = [abs(f(a, t)) for a, pair in zip(table, clipped) for t in pair if f(a, t)]
    eta = min(positive, default=Q(1)) / 2
    retained = []
    accessible = []
    for a, (lo, hi) in zip(table, clipped):
        roots = set(a[4:]) | set(cuts)
        if span:
            if a == s:
                # 整条支撑都在零集里。
                stats["包含支撑"] += 1
                retained.append((lo, hi))
                accessible.append(lambda x: False)
                continue
            roots.add(crossing(a, s))
        roots = sorted(Q(x) for x in roots if lo <= x <= hi)
        assert all(f(a, x) == 0 for x in roots)

        def reaches(x, roots=roots, lo=lo, hi=hi):
            return ((lo > left and (not roots or x < roots[0]))
                    or (hi < right and (not roots or x > roots[-1])))

        accessible.append(reaches)
        contacts = set(roots)
        for end in (lo, hi):
            if end in (left, right):
                contacts.add(end)
            if not roots or not f(a, end):
                continue
            # 取更靠近第一个零点的内侧点，实际等值接触只会离端点更近。
            r = roots[0] if end == lo else roots[-1]
            tip = (end + r) / 2
            while abs(f(a, tip)) >= eta:
                tip = (tip + r) / 2
            assert abs(f(a, end)) > eta > abs(f(a, tip))
            contacts.add(tip)
        retained.append((min(contacts), max(contacts)) if contacts else (hi, lo))

    for i, j, x in entries:
        # 只保留两个定义标签也能看见该换面，随后枚举所有保留它的样本。
        near = [accessible[k](x) for k in (i, j)]
        marked = [retained[k][0] < x < retained[k][1] for k in (i, j)]
        assert all(ok or seen for ok, seen in zip(near, marked))
        if not f(table[i], x):
            stats["零集交点"] += 1
            assert not any(near) and all(marked)
        stats["真交点"] += 1
        stats["仅一条可达"] += sum(near) == 1
        stats["两条可达"] += all(near)
        stats["仅一条保留"] += sum(marked) == 1
        y = height(table[i], x)
        blockers = [k for k, (a, (lo, hi)) in enumerate(zip(table, clipped))
                    if lo < x < hi and height(a, x) < y]
        for mask in range(1 << len(table)):
            if not (mask >> i & 1 and mask >> j & 1) or any(mask >> k & 1 for k in blockers):
                continue
            stats["可见换面"] += 1
            if all(near):
                continue
            stats["需定位的换面"] += 1
            # 两条都在保留段内时仍直接换线，只有一条时与删去部分混合。
            assert any(marked)
            assert all(height(a, x) >= y for k, a in enumerate(table)
                       if mask >> k & 1 and retained[k][0] < x < retained[k][1])


def main():
    rng = Random(516)
    stats = Counter()
    for _ in range(240):
        examine(sample_table(rng), rng, stats)
    for key in ("零集交点", "包含支撑", "仅一条保留", "两条可达", "仅一条可达", "需定位的换面"):
        assert stats[key] > 0
    print("首末接触与裁剪核对通过", dict(stats))


if __name__ == "__main__":
    main()
