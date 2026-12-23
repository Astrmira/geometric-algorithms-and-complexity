"""在二至四维的整盒分割及有理截面上独立核对 955–957 的扫描和失配计数。"""
from collections import Counter, defaultdict
from fractions import Fraction
from functools import lru_cache
from itertools import combinations, product

from section_gluing import enumerate_boxes, grid


def det(mat):
    if not mat:
        return 1
    return sum((-1)**i*a*det(tuple(row[:i]+row[i+1:] for row in mat[1:]))
               for i, a in enumerate(mat[0]) if a)


def point(planes):
    a = tuple(h[:-1] for h in planes)
    t = det(a)
    if not t:
        return None
    return tuple(Fraction(det(tuple(h[:j]+(h[-1],)+h[j+1:-1] for h in planes)), t)
                 for j in range(len(a)))


def subsets(seq, top):
    for j in range(min(top, len(seq))+1):
        yield from combinations(seq, j)


def value(coeff, v):
    return sum(x*y for x, y in zip(coeff, v))-coeff[-1]


def inside(v, box):
    return all(a <= x <= b for x, (a, b) in zip(v, box))


def all_boxes(sizes, axes, limit):
    dots, steps, _ = grid(sizes)
    for i, mask in enumerate(enumerate_boxes(sizes, dots, steps)):
        if i >= limit:
            break
        ids = list(range(len(dots)))
        for (a, _), (b, t) in steps.items():
            if mask & t:
                old = ids[b]
                ids = [ids[a] if w == old else w for w in ids]
        yield tuple(tuple((axes[k][min(t)], axes[k][max(t)+1])
                          for k, t in enumerate(zip(*(dots[j] for j, h in enumerate(ids) if h == w))))
                    for w in sorted(set(ids)))


def audit(sizes, limit, counts):
    d = len(sizes)
    axes = tuple(tuple([-4]+list(range(n-1))+[5]) for n in sizes)
    dims = tuple(range(d))
    # 这些实际标记用支撑上的一个半空间裁成。整盒之间的内墙均不作标记。
    raw = [(41, -23, 7, 19, 12), (31, 59, -23, -29, 17), (17, -43, 73, 11, -31)]
    true = tuple(t[:d]+t[-1:] for t in raw)
    extra = tuple(range(len(true)))
    code = tuple(tuple(int(i == j) for i in dims) for j in dims)
    world = tuple((v[0], v[-1]) for v in axes)
    by_point = {}
    outer = set()
    for j in subsets(extra, d):
        for slots in combinations(dims, d-len(j)):
            for at in product(*(axes[k] for k in slots)):
                eq = tuple(true[u] for u in j)+tuple(code[k]+(c,) for k, c in zip(slots, at))
                v = point(eq)
                assert v is not None
                if not inside(v, world):
                    continue
                assert v not in by_point
                by_point[v] = j, slots
                if any(x in world[k] for k, x in enumerate(v)):
                    outer.add(v)
    # 在所有顶点上先把每个线性式排成严格全序。
    ranks = {}
    for j in range(-d, len(true)):
        a = tuple((121+2*j)**i for i in dims)+(7*j+11,)
        f = {v: value(a, v) for v in by_point}
        assert len(set(f.values())) == len(f)
        ranks[j] = f

    @lru_cache(None)
    def data(box):
        section = defaultdict(set)
        touch = set()
        corners = {}
        for v, (j, slots) in by_point.items():
            if not inside(v, box):
                continue
            fixed = tuple(k for k in slots if v[k] in box[k])
            corners[v] = fixed
            if fixed == slots:
                section[j].add(v)
                for k in fixed:
                    section[(j, k, v[k])].add(v)
                if len(j) == 1 and ranks[j[0]][v] <= 0:
                    touch.add(j[0])
        return corners, {h: frozenset(s) for h, s in section.items()}, frozenset(touch)

    @lru_cache(None)
    def first(box, j, k, c):
        return min(data(box)[1][j, k, c], key=ranks[-1-k].get)

    @lru_cache(None)
    def mismatch(box, other, j, k, c):
        a = data(box)[1][j, k, c]
        b = data(other)[1][j, k, c]
        if a == b:
            return None
        # 在共同部分找一方的顶点，而非仅看叠图。
        candidates = {w for w in a-b if inside(w, other)} | {w for w in b-a if inside(w, box)}
        assert candidates
        return min(candidates)

    for it, tiling in enumerate(all_boxes(sizes, axes, limit)):
        counts[f'{d}维分割'] += 1
        seen = defaultdict(list)
        active = {}
        for idx, box in enumerate(tiling):
            corners, section, touch = data(box)
            active[box] = touch | {k for k in extra if (k,) in section and (k+idx+it) % 4 == 1}
            for v, fixed in corners.items():
                seen[v].append((box, fixed))
        changes = set()
        pure = []
        for v, entries in seen.items():
            j, slots = by_point[v]
            live = [box for box, fixed in entries if fixed == slots and
                    all(u in active[box] for u in j)]
            if not live:
                continue
            if v in outer or len(live) != len(entries):
                changes.add(v)
                continue
            assert len(live) == 2**len(slots)
            pure.append((v, live))
        for v, live in pure:
            j, slots = by_point[v]
            counts['完整角'] += 1
            missing = [u for u in j if ranks[u][v] > 0]
            if missing:
                u = missing[0]
                good = [box for box in live if min(data(box)[1][j], key=ranks[u].get) == v]
                assert len(good) == 1
                assert all(ranks[u][w] > 0 for w in data(good[0])[1][j])
                counts['访客缺交'] += 1
                continue
            if not slots:
                counts['实际交点'] += 1
                continue
            # 每个候选虚墙都单独试一次。两边在扫描角上的方向应相同。
            for k in slots:
                c = v[k]
                a, b = [box for box in live if first(box, j, k, c) == v]
                w = mismatch(a, b, j, k, c)
                if w is None:
                    counts['匹配截面'] += 1
                    if j and data(a)[1][(), k, c] != data(b)[1][(), k, c]:
                        counts['切前不同切后相同'] += 1
                else:
                    assert w in changes and by_point[w][0] == j
                    counts['失配转移'] += 1
                    counts['带访客失配'] += int(bool(j))
                    counts['内部失配'] += int(w not in outer)


def shift_check():
    """正交截面穿过分割墙的重合位置时，核对旧的满维开截面仍被计入。"""
    sizes = (3, 2, 2)
    axes = ((-4, 0, 1, 5), (-4, 0, 5), (-4, 0, 5))
    total = old = 0
    for boxes in all_boxes(sizes, axes, 4000):
        for fixed in [(0,), (1,), (1, 2), (0, 1)]:
            others = sorted(set(range(3))-set(fixed))
            for delta in product((-1, 1), repeat=len(fixed)):
                change = dict(zip(fixed, delta))
                for box in boxes:
                    if any(not (box[k][0] < 0 < box[k][1]) for k in fixed):
                        continue
                    # 沿未固定坐标把窗取在框内，某些端点恰在旧侧面上。
                    a = [max(box[k][0], -2) for k in others]
                    b = [min(box[k][1], 1) for k in others]
                    if any(x >= y for x, y in zip(a, b)):
                        continue
                    old += 1
                    assert all(16*box[k][0] < change[k] < 16*box[k][1] for k in fixed)
                    assert all(max(16*box[k][0], -33) < min(16*box[k][1], 17)
                               for k in others)
                total += 1
    return total, old


def main():
    counts = Counter()
    for dims, limit in [((3, 3), 2000), ((3, 2, 2), 4000), ((2, 2, 2, 2), 1200)]:
        audit(dims, limit, counts)
    assert counts['3维分割'] == 3408
    for name in ('失配转移', '切前不同切后相同', '内部失配', '带访客失配',
                 '访客缺交', '实际交点'):
        assert counts[name] > 0
    print('角点与相邻侧面逐项通过', dict(sorted(counts.items())))
    trials, old = shift_check()
    print(f'平移与微扩窗通过 {trials} 组侧别，保留 {old} 份原开截面')


if __name__ == '__main__':
    main()
