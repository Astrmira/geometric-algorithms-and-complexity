"""笔记 1060–1074 的有限核验。坐标、次数和次序概率均用整数或有理数。"""
from collections import Counter
from fractions import Fraction as Q
from itertools import combinations, permutations, product
from math import factorial
from random import Random

from red_priorities import blocks, contact_table


def corner_checks(count):
    """在四角的两种对角线下检查红侧直通与蓝端的符号。"""
    for signs in product((-1, 1), repeat=4):
        # 第一、三条是红侧。另核对穿过四个尖端的连通树。
        if min(signs) != max(signs):
            assert any(signs[x] != signs[y] for x, y in ((0, 1), (0, 3), (2, 3)))
        for center in (0, 1):
            adj = set()
            for side in (1, -1):
                tri = [center, (center+side)%4, center+2, center]
                cuts = [tuple(sorted((x, y))) for x, y in zip(tri, tri[1:]) if signs[x] != signs[y]]
                if cuts:
                    assert len(cuts) == 2
                    adj.add(tuple(sorted(cuts)))
            part = {(0, 1)}
            for _ in range(2):
                for x, y in adj:
                    if x in part or y in part:
                        part.update([x, y])
            if (2, 3) in part:
                assert signs[0] == signs[3] == -signs[1] == -signs[2]
                count["红侧贯通"] += 1
            count["角符号"] += 1
    for n in range(1, 15):
        for steps in product((0, 1), repeat=n-1):
            # 保留的内部弦把中间条格再次连成一个带格，首尾允许分别出界。
            walls = [i for i, keep in enumerate(steps, 1) if keep]
            groups = [0, *walls, n]
            spans = list(zip(groups, groups[1:]))
            images = {0 if lo == 0 else 2 if hi == n else 1 for lo, hi in spans}
            assert len(images) <= 3
            count["删弦"] += 1
        allowed = {1, 2, n-2, n-1} & set(range(1, n))
        for j in range(len(allowed)+1):
            for mask in combinations(sorted(allowed), j):
                assert len(mask)+1 <= 5
                count["端部开口"] += 1


def plane(p, q, r):
    """返回以高度系数为负的整系数平面，非负侧在图下。"""
    x, y, z = p
    a, b, c = (q[i]-p[i] for i in range(3))
    u, v, w = (r[i]-p[i] for i in range(3))
    h, k, l = b*w-c*v, c*u-a*w, a*v-b*u
    assert l
    s = 1 if l < 0 else -1
    return s*h, s*k, s*l, -s*(h*x+k*y+l*z)


def value(g, p):
    return g[0]*p[0]+g[1]*p[1]+g[2]*p[2]+g[3]


def clip(forms, p, q):
    """求线段同时落在所有非负闭半空间中的参数区间。"""
    lo, hi = Q(0), Q(1)
    for g in forms:
        u, v = value(g, p), value(g, q)
        if max(u, v) < 0:
            return None
        if u < 0:
            lo = max(lo, Q(-u, v-u))
        if v < 0:
            hi = min(hi, Q(u, u-v))
        if lo > hi:
            return None
    return lo, hi


def events(forms, roof, p, q):
    """只用真上沿和外侧，独立重建顶点、侧面横穿与真面事件。"""
    window = clip(forms, p, q)
    out = set()
    if window is None:
        return out
    lo, hi = window
    if lo == 0 or hi == 1:
        out.add("顶点")
    for g in (*roof, *forms[:2]):
        u, v = value(g, p), value(g, q)
        if u == v:
            if u == 0:
                assert g in roof
                out.add("屋面")
        elif lo <= Q(u, u-v) <= hi:
            out.add("屋面" if g in roof else "外红墙")
    return out


def rim_walks(count):
    """在非平行折线构成的凹屋面上比较两个未知蓝端的所有组合。"""
    rng = Random(1071)
    for slope in ((0, 1, -1, 2, 0, -1, 0), (0, -2, 1, 0, 2, -1, 0), (0,)*7):
        folds = [(-s, 4, 0, -16*j) for j, s in enumerate(slope)]
        roof = [(2, 10, -1, 200)]
        for g in folds[1:-1]:
            roof.append(tuple(a-b for a, b in zip(roof[-1], g)))

        def height(x, y):
            return min(value(g, (x, y, 0)) for g in roof)

        def point():
            x, y = rng.randint(-3, 7), rng.randint(-4, 29)
            return x, y, height(x, y)+rng.randint(-85, 35)

        probes = []
        while len(probes) < 420:
            p, q = point(), point()
            if p[0] != q[0] and min(p[2], q[2]) > 0:
                probes.append((p, q))

        hits, lists = {}, {}
        for a, b in combinations(range(7), 2):
            pts = []
            for j, x in product((a, b), (0, 4)):
                y = 4*j+slope[j]*x//4
                pts.append((x, y, height(x, y)))
            lower = [plane(*tri) for tri in combinations(pts, 3)]
            lower = [g for g in lower if all(value(g, v) >= 0 for v in pts)]
            assert len(lower) in (2, 4)
            frame = ((1, 0, 0, 0), (-1, 0, 0, 4), folds[a],
                     tuple(-v for v in folds[b]), *roof)
            hits[a, b], lists[a, b] = set(), set()
            for k, (p, q) in enumerate(probes):
                data = events(frame, roof, p, q)
                if data:
                    lists[a, b].add(k)
                # 角图是最小的支撑上平面，只要高于其中之一即进入层。
                if any(clip((*frame, tuple(-v for v in g)), p, q) is not None for g in lower):
                    hits[a, b].add(k)
                    assert data
                    if len(data) == 1:
                        count["仅"+next(iter(data))] += 1
                count["闭层检验"] += 1
        for v in range(1, 6):
            left = [lists[a, v] for a in reversed(range(v))]
            right = [lists[v, b] for b in range(v+1, 7)]
            for seq in (left, right):
                assert all(x <= y for x, y in zip(seq, seq[1:]))
            for a, b in product(range(v), range(v+1, 7)):
                assert hits[a, b] <= lists[a, v] | lists[v, b]
                assert lists[a, b] == lists[a, v] | lists[v, b]
                count["内部线"] += 1
            if v == 3:
                assert not hits[0, 4] <= hits[2, 6] and not hits[2, 6] <= hits[0, 4]
                count["不可比较下图"] += 1
                idx = sorted(set.union(*left, *right))
                chosen = set(rng.sample(idx, 10))
                # 穷举补回结果。大名单存在时，两边的首次过阈值名单至少有一份空缺。
                for mask in product((0, 1), repeat=10):
                    restored = {k for k, ok in zip(sorted(chosen), mask) if ok}
                    for limit in range(1, 11):
                        eligible = any(len(hits[a, b] & chosen) >= limit and not restored & lists[a, b]
                                       for a, b in product(range(v), range(v+1, 7)))
                        if eligible:
                            first = [next((s for s in seq if 2*len(s & chosen) >= limit), None)
                                     for seq in (left, right)]
                            assert any(s is not None and not s & restored for s in first)
                            count["首次过界"] += 1
                        count["补回"] += 1
    assert all(count["仅"+key] > 0 for key in ("顶点", "外红墙", "屋面"))


def wide_records(count):
    """按全排列核对一个真实登记在原横穿上的必要秩和总宽度尾。"""
    layouts = (
        [(0, 5)]*7,
        [(0, 4), (0, 3), (1, 5), (0, 5), (0, 2), (0, 4), (1, 5)],
        [(2, 5), (1, 5), (0, 6), (0, 5), (1, 6), (0, 5), (2, 6), (2, 5)],
    )
    for intervals in layouts:
        cells = {(x, y) for x, (lo, hi) in enumerate(intervals) for y in range(lo, hi)}
        red, blue = contact_table(cells)
        contacts = sorted(set(red.values()))
        cross = {(x, y) for y, x in blue if (y, x-1) in blue}
        cache = {}
        total = Counter()
        for order in permutations(contacts):
            early = frozenset()
            for wall in order:
                later = early | {wall}
                for prefix in (early, later):
                    if prefix not in cache:
                        cache[prefix] = blocks(cells, red, prefix)
                old, new = cache[early], cache[later]
                x, lo, hi = wall
                seen = set()

                def charge(y, w, kind):
                    assert (x, y) in cross and (kind, y) not in seen
                    seen.add((kind, y))
                    _, p, q = blue[y, x]
                    reach = []
                    for ray in (range(x-1, p, -1), range(x+1, q)):
                        size = 0
                        for j in ray:
                            if red[j, y] in early:
                                break
                            size += 1
                        reach.append(size)
                    assert 2*max(reach) >= w-2
                    for i in range(1, w.bit_length()):
                        total[i] += 1
                    count[kind] += 1

                for l, r, a, b in {old[x, y] for y in range(lo, hi)}:
                    if b-a >= 2:
                        charge(a+1, r-l, "旧块")
                for l, r, a, b in {new[j, y] for j in (x-1, x) for y in range(lo, hi)}:
                    u = x if x == l else x-1
                    removed = [y for y in range(a+1, b) if old[u, y-1] != old[u, y]]
                    if not removed:
                        continue
                    widths = []
                    for y in removed:
                        _, p, q = blue[y, x]
                        d = x-p if x == l else q-x
                        w = r-l+d
                        assert d > 0 and w <= q-p
                        charge(y, w, "撤线")
                        widths.append(w)
                    assert len(widths)+1 <= 2*len(widths)
                    count["跨档批次"] += len({v.bit_length() for v in widths}) > 1
                    count["整批"] += 1
                early = later
            count["次序"] += 1
        for i, n in total.items():
            assert (1 << i)*n <= 8*factorial(len(contacts))*len(cross)
            count["次数尾"] += 1
    assert count["跨档批次"] > 0 and count["旧块"] > 0


def main():
    if not __debug__:
        raise RuntimeError("请保留断言")
    count = Counter()
    corner_checks(count)
    rim_walks(count)
    wide_records(count)
    print("几何与次序核验通过。")
    print("，".join(f"{name} {val}" for name, val in count.items()))


if __name__ == "__main__":
    main()
