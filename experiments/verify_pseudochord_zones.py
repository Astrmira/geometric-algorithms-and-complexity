"""用圆周端点序、抛物线弦和内部三角面翻转核对笔记 179 的各项收费。"""

from collections import Counter, defaultdict
from fractions import Fraction
from itertools import combinations
from math import comb
from random import Random

from verify_local_cuttings import check


def matchings(points):
    if not points:
        yield []
        return
    a = points[0]
    for i, b in enumerate(points[1:], 1):
        for rest in matchings(points[1:i] + points[i+1:]):
            yield [(a, b), *rest]


def masks(pairs):
    # 间隙编号表示刚走过相应的端点。弦所夹开弧取一，另一侧取零。
    return [sum(1 << i for i, (a, b) in enumerate(pairs) if a <= k < b)
            for k in range(2 * len(pairs))]


def geometry(pairs, rng):
    # 端点 (x,x²) 之间的弦方程为 y=(a+b)x-ab。只用整数计算交点侧别。
    n = len(pairs)
    while True:
        xs = sorted(rng.sample(range(1, 1_000_000), 2*n))
        lines = [(xs[i]+xs[j], -xs[i]*xs[j]) for i, j in pairs]
        crossings = {}
        for i, j in combinations(range(n), 2):
            a, b = pairs[i]
            c, d = pairs[j]
            if (a < c < b) == (a < d < b):
                continue
            u, v = lines[i]
            w, z = lines[j]
            x, y, scale = z-v, u*z-v*w, u-w
            values = [(m*x+b*scale-y)*scale for m, b in lines]
            if scale == 0 or values.count(0) != 2:
                break
            crossings[i, j] = sum(1 << k for k, t in enumerate(values) if t > 0)
        else:
            return crossings


def faces(crossings, subset):
    ans = defaultdict(list)
    for (i, j), v in crossings.items():
        a, b = 1 << i, 1 << j
        if a & subset and b & subset:
            for sector in (0, a, b, a | b):
                ans[(v | sector) & subset].append((i, j))
    return ans


def flip(crossings, gaps, full, rng, counts):
    # 内部三角面无其他交点。把一边越过对顶点，三处交点各改一次第三条弦的侧别。
    candidates = [corners for state, corners in faces(crossings, full).items()
                  if state not in gaps and len(corners) == 3]
    if candidates:
        before = len(crossings)
        corners = rng.choice(candidates)
        triple = set().union(*corners)
        check(len(triple) == 3, "内部三角面所用的弧不是三条")
        for ij in corners:
            k, = triple.difference(ij)
            crossings[ij] ^= 1 << k
        check(len(crossings) == before, "面翻转改变了横穿数")
        counts["三角面翻转"] += 1


def one_end(pairs, crossings, gaps, start, length, counts):
    # 将观察弧转到最前面。端点号秩用于独立核对左右两侧的首次收费。
    n = len(pairs)
    pos = [(start+i) % (2*n) for i in range(length)]
    roots = {e: i for i, chord in enumerate(pairs) for e in chord}
    labels = [roots[p] for p in pos]
    byroot = [i for i in labels if labels.count(i) == 1]
    rank = {i: k for k, i in enumerate(byroot)}
    subset = sum(1 << i for i in byroot)
    corners = faces(crossings, subset)
    chosen = [gaps[(start-1) % (2*n)] & subset]
    for p in pos:
        q = gaps[p] & subset
        if chosen[-1] != q:
            chosen.append(q)
    check(len(set(chosen)) == len(byroot)+1, "观察弧的某个间隙合并")
    order = {}
    for i in byroot:
        contacts = []
        for ij, state in crossings.items():
            if i not in ij:
                continue
            j = ij[0] + ij[1] - i
            if j in rank:
                prev = (state ^ chosen[rank[i]]) & subset & ~(1 << i) & ~(1 << j)
                contacts.append((prev.bit_count(), j))
        contacts.sort()
        check([p for p, _ in contacts] == list(range(len(contacts))), "沿弧横穿顺序不一致")
        order[i] = [j for _, j in contacts]
    for k, state in enumerate(chosen):
        between = 0
        for ij in corners[state]:
            a, b = sorted(ij, key=rank.get)
            if rank[b] < k:
                check(a == next(i for i in order[b] if rank[i] < rank[b]),
                      "右间隙未按首次较小编号收费")
            elif rank[a] >= k:
                check(b == next(i for i in order[a] if rank[i] > rank[a]),
                      "左间隙未按首次较大编号收费")
            else:
                between += 1
            counts["单端点横穿"] += 1
        check(between <= 1, "中间间隙被两组横穿重复收费")
        counts["间隙"] += 1


def groups(pairs, crossings, gaps, m, rng, counts):
    n = len(pairs)
    step = rng.randrange(2*n)

    def group(t):
        return ((t-step) % (2*n)) * m // (2*n)

    ids = [tuple(sorted(map(group, ij))) for ij in pairs]
    short = {i for i, ab in enumerate(ids) if ab[0] == ab[1]}
    full = (1 << n)-1
    long = full ^ sum(1 << i for i in short)
    outer = set()
    all_faces = faces(crossings, full)
    for state in gaps:
        outer.update(all_faces[state])
    mixed = sum((i in short) != (j in short) for i, j in outer)
    check(mixed <= 12*n, "混合横穿总数超界")
    sub = faces(crossings, long)
    slots = list(range(2*n))
    rng.shuffle(slots)
    rep = {}
    for slot in slots:
        rep.setdefault(gaps[slot] & long, slot)
    # 不只核对计数，还核对同一组面向同一侧时不同归类段绝不反序。
    chains = defaultdict(set)
    for state, slot in rep.items():
        k = group(slot)
        for i, j in sub[state]:
            for r in (i, j):
                a, b = ids[r]
                if k in (a, b):
                    continue
                inside = a < k < b
                chains[a, b, inside].add((r, k))
    for (a, b, inside), incidences in chains.items():
        labels = [i for i, x in enumerate(ids) if x == (a, b)]
        check(len(incidences) <= len(labels)+m, "同组接触与归类段数超界")
        # 同一侧，各弦按其位于起点段的端点顺序排列。
        def pos(item):
            r, k = item
            root = next(q for q in pairs[r] if group(q) == a)
            return ((root-step) % (2*n), (k-a) % m)

        oriented = sorted(map(pos, incidences))
        increasing = decreasing = False
        for (r1, k1), (r2, k2) in combinations(oriented, 2):
            if r1 < r2:
                increasing |= k1 < k2
                decreasing |= k1 > k2
        check(not (increasing and decreasing), "同组边界接触的次序发生交错")
        counts["端点分组"] += len(incidences)
    counts["混合横穿"] += mixed
    counts["分段"] += 1


def exact(n, crossings, gaps, counts):
    profile = Counter()
    for subset in range(1 << n):
        regions = faces(crossings, subset)
        visible = {ij for state in gaps for ij in regions[state & subset]}
        profile[subset.bit_count()] += len(visible)
        counts["子样本"] += 1
    # 积分 ∫ t^(s-2)(1-t)^(n-s) dt 在单位区间内恰为 1/((n-1) C(n-2,s-2))。
    integral = sum(Fraction(profile[k], (n-1)*comb(n-2, k-2)) for k in range(2, n+1))
    subtotal = 0
    last = 0
    for i in range(7):
        p = Fraction(1, 2**i)
        ev = sum(profile[k] * p**k * (1-p)**(n-k) for k in range(2, n+1))
        check(ev / p**2 >= last, "删样时暴露真交点的条件概率下降")
        last = ev / p**2
        subtotal += ev / p
    check(subtotal <= 2*integral, "离散层次的调和求和超过积分上界")
    counts["精确积分"] += 1


def main():
    rng, counts = Random(179), Counter()
    for n in range(2, 6):
        for pairs in matchings(list(range(2*n))):
            gaps = masks(pairs)
            crossings = geometry(pairs, rng)
            for start in range(2*n):
                for width in range(1, 2*n):
                    one_end(pairs, crossings, gaps, start, width, counts)
            for m in range(2, 2*n + 1):
                groups(pairs, crossings, gaps, m, rng, counts)
            exact(n, crossings, gaps, counts)
            counts["端点配对"] += 1
    for n in (7, 9, 15, 24):
        for _ in range(25):
            points = list(range(2*n))
            rng.shuffle(points)
            pairs = [tuple(sorted(points[i:i+2])) for i in range(0, 2*n, 2)]
            gaps = masks(pairs)
            crossings = geometry(pairs, rng)
            for _ in range(15):
                flip(crossings, gaps, (1 << n)-1, rng, counts)
                one_end(pairs, crossings, gaps, rng.randrange(2*n), n, counts)
                groups(pairs, crossings, gaps, rng.randrange(2, n+1), rng, counts)
            if n <= 9:
                exact(n, crossings, gaps, counts)
    print("伪弦外侧面的整数与有理数核验通过")
    for item, value in counts.items():
        print(f"{item} {value}")


if __name__ == "__main__":
    main()
