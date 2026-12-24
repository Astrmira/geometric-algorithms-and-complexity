"""笔记 1198–1206。用有理矩曲线对偶排列核验局部截格的面偶和顶点对提前。"""
from collections import defaultdict
from fractions import Fraction
from functools import lru_cache
from itertools import combinations, product
from math import prod


def selections(values):
    values = tuple(sorted(values))
    for r in range(len(values)+1):
        for seq in combinations(values, r):
            yield frozenset(seq)


def sign(value):
    return int(value > 0)-int(value < 0)


def local_test(d, n):
    # 每张平面要求首一 d 次多项式在相应整数上取零。
    frame = tuple(range(0, 2*d+1, 2))
    points = tuple(2*i+1 for i in range(n))
    if n > d:
        frame = tuple(range(0, 2*n*(d+1), 2*n))
        points = tuple(2*i+1+2*n*(i % d) for i in range(n))
    labels = frozenset(points)
    all_sets = tuple(selections(points))
    normal = {t: sign(prod(t-u for u in frame if t != u)) for t in frame}
    vals = {}
    for rows in combinations(frame+points, d):
        row = {t: prod(t-u for u in rows) for t in frame+points}
        if all(normal[t]*row[t] >= 0 for t in frame):
            vals[frozenset(rows)] = row

    @lru_cache(None)
    def cells(chosen):
        walls = chosen.union(frame)
        answer = defaultdict(set)
        for v, row in vals.items():
            if not v <= walls:
                continue
            zeros = v & chosen
            base = frozenset(i for i in chosen if row[i] > 0)
            for part in selections(zeros):
                answer[base | part].add(v)
        for vs in answer.values():
            assert len(vs) >= d+1
        return {s: frozenset(vs) for s, vs in answer.items()}

    @lru_cache(None)
    def faces(vs):
        return frozenset(frozenset(f) for v in vs for f in combinations(v, d//2))

    @lru_cache(None)
    def moment(chosen):
        return sum(len(faces(vs))**2 for vs in cells(chosen).values())


    assert len(cells(frozenset())) == 1
    assert all(len(cells(frozenset((i,)))) == 2 for i in points)
    count, two_sided, cuts = 0, 0, 0
    for chosen in all_sets:
        for i in labels-chosen:
            bigger = chosen | {i}
            for signs, vs in cells(chosen).items():
                original = faces(vs)
                assert len(vs) <= 2*len(original)
                sides = [cells(bigger).get(ss, frozenset())
                         for ss in (signs, signs | {i})]
                not_on = [{f for f in faces(u) if i not in f} for u in sides]
                assert (not_on[0] | not_on[1]) <= original
                mult = not_on[0] & not_on[1]
                shared = sides[0] & sides[1]
                assert shared == frozenset(v for v in sides[0] if i in v)
                traces = {frozenset(f) for v in shared
                          for f in combinations(v-{i}, d//2)}
                assert traces == mult
                assert sum(len(old)**2 for old in not_on) <= len(original)**2+len(traces)**2
                assert len(traces) <= (1 << d)*len(shared)
                count += 1
                two_sided += len(traces)**2
                cuts += bool(shared)

    # 有限样本空间直接微分，同时验证按标号恢复的导数。
    for t in [Fraction(1, 7), Fraction(1, 3), Fraction(4, 5)]:
        derivative = diff = y = lower = 0
        for chosen in all_sets:
            k = len(chosen)
            prob = t**k*(1-t)**(n-k)
            y += prob*moment(chosen)
            derivative += prob*(k/t-(n-k)/(1-t))*moment(chosen)
            for i in chosen:
                diff += prob*(moment(chosen)-moment(chosen-{i}))
                lower += prob*sum(sum(i in v for v in vs)**2
                                  for vs in cells(chosen).values())/2
        assert derivative*t == diff
        assert diff <= 2*(d//2)*y + (4**d)*lower

    # 每个原片只覆盖对应平面上一只小邻域。由此可按开格对激活作精确判定。
    sample = {}
    for i in points:
        data = set()
        for s, vs in cells(labels).items():
            cut = [v for v in vs if i in v]
            if len(cut) >= d:
                # 面的顶点均值在相对内部。相邻开格只在 i 的符号上不同。
                key = frozenset(t for t in points if sum(vals[v][t] for v in cut) > 0)
                assert key == s-{i}
                data.add(key)
        sample[i] = min(data, key=lambda ss: (len(ss), sorted(ss)))

    total_pairs = 0
    saved = 0
    local_splits = 0
    for first in all_sets:
        for signs, vs in cells(first).items():
            allowed = frozenset(i for i in labels-first if (sample[i] & first) == signs)
            for extra in selections(allowed):
                after = first | extra
                part = {s: w for s, w in cells(after).items() if (s & first) == signs}
                local_splits += len(part) > 1
                for s, vertices in part.items():
                    for x, y in product(vertices, repeat=2):
                        ids = (x | y) & labels
                        forced = first | ids
                        target = s & forced
                        moved = cells(forced)[target]
                        assert x in moved and y in moved
                        source = first-ids
                        before = s & source
                        assert before in cells(source)
                        # 由强制后的一对顶点和所在格恢复原资料，不保留整张顶点对表。
                        recovered = (x | y) & labels
                        assert forced-recovered == source and target-recovered == before
                        total_pairs += 1
                        saved += bool((ids-first) and len(ids) > 1)
    assert saved and two_sided and cuts and local_splits
    print("维数、旧格检验、实切、重复面偶、局部切分、顶点对、跨轮多标号",
          d, count, cuts, two_sided, local_splits, total_pairs, saved)


def missing():
    # 两只共底四面体合成凸双锥。第一片边界的支撑交点只在右侧，第二片全在左侧。
    # 缩放后底三角形的下沿为 -6，上顶点为 6，两侧顶点横坐标为正负 6。
    def inside(p):
        x, y, z = p
        return abs(x) < 6 and -6+abs(x) < z < 6-abs(x)-2*abs(y)

    checks = 0
    for a, b, c in product(range(1, 5), range(1, 5), range(-1, 2)):
        x = Fraction(a, 2)
        u = Fraction(-b, 2)
        y = Fraction(c, 4)
        t1 = ((x, -1, 0), (x, 1, 0), (x+1, 0, 0))
        t2 = ((u, y, -1), (u, y, 1), (u-1, y, 0))
        meet = x, y, 0
        assert all(inside(p) for p in t1+t2+(meet,))
        assert all(p[0] < 0 for p in t2)
        assert all(p[1] == y for p in t2)
        assert -1 < y < 1 and meet[0] > 0
        # 沿第二片的支撑从内部的重心走向交点，必先到达第二片的一条边。
        centroid = (u-Fraction(1, 3), y, 0)
        fraction = (u-centroid[0])/(x-centroid[0])
        assert 0 < fraction < 1
        assert centroid[0]+fraction*(x-centroid[0]) == u
        checks += 1
    print("合并导致漏记时的两张真实边界面", checks)


def exponents():
    checked = 0
    for d in range(6, 20):
        a = d//2
        for h in range(1, 30):
            k = Fraction(h, 120*a)
            e = k/200
            g = (a-1)*k+e
            assert 0 < k < Fraction(1, 4*a)
            assert g < Fraction(1, 2)
            for j in range(1, d-2):
                for i in range(j, d-2):
                    assert i+e/2+1+k+g-(d-1) < 0
                assert (d-2)+e/2+1+k+g-(d-1) < k+g+e
                assert -k+e+k+g+e > 0
                checked += 1
    print("跨级费用指数与尚未吸收的乘积", checked)


def main():
    if not __debug__:
        raise RuntimeError("请保留断言")
    for d in range(2, 7):
        local_test(d, 5)
    missing()
    exponents()
    print("通过。有限复算不替代一般证明。")


if __name__ == "__main__":
    main()
