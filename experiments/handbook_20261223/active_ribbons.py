"""复核独立观察、提前分组、同岸重叠和撤线的有限恒等式。"""

from collections import Counter
from fractions import Fraction as F
from itertools import combinations, permutations, product
from math import factorial


def observation():
    """逐位读四次抽签，再按观察集重新条件化。"""
    cases = 0
    for p in (F(1, 100), F(1, 7), F(1, 3), F(2, 3), F(1)):
        totals = Counter()
        for bits in product((0, 1), repeat=5):
            a, second, last, true, extra = bits
            mass = p ** (a + second + last + extra) * (1-p) ** (4-a-second-last-extra) / 2
            real = bool(a or second or (last and true))
            mark = bool(a or second or last)
            totals[(bool(a), real, mark, mark or bool(extra))] += mass
        assert sum(totals.values()) == 1
        seen = sum(v for (*_, h), v in totals.items() if h)
        base = sum(v for (a, *rest), v in totals.items() if a and rest[-1])
        assert seen == 1-(1-p)**4 and base == p and base/seen >= F(1, 4)
        for k in range(1, 5):
            for state in product((False, True), repeat=k):
                joint = F(1)
                for color in state:
                    joint *= sum(v for (a, _, _, h), v in totals.items() if h and a == color)
                assert joint / seen**k == (p/seen)**sum(state) * (1-p/seen)**(k-sum(state))
                cases += 1
        for first, second in product((False, True), repeat=2):
            coefficient = (p+first)*(p+second)
            hit = (1 if first else p)*(1 if second else p)
            assert coefficient <= 4*hit
    return cases


def covers(n):
    """单岸的单位小段可自由留空、接续或开一个新组。"""
    if not n:
        yield ()
        return
    for group in covers(n-1):
        yield group
        yield group+((n-1, n),)
        if group and group[-1][1] == n-1:
            yield group[:-1]+((group[-1][0], n),)


def overlap():
    tables = list(covers(6))
    assert len(tables) == len(set(tables))
    cases = 0
    most = 0
    for left, right in product(tables, repeat=2):
        pairs = [(i, j) for i, (a, b) in enumerate(left)
                 for j, (c, d) in enumerate(right) if max(a, c) < min(b, d)]
        along = []
        for unit in range(6):
            for i, (a, b) in enumerate(left):
                if a <= unit < b:
                    for j, (c, d) in enumerate(right):
                        if c <= unit < d and (not along or along[-1] != (i, j)):
                            along.append((i, j))
        assert pairs == along
        assert len(pairs) <= max(0, len(left)+len(right)-1)
        most = max(most, len(pairs))
        cases += 1
    return cases, most


def cross(a, b, z):
    return (b[0]-a[0])*(z[1]-a[1])-(b[1]-a[1])*(z[0]-a[0])


def extended_ends():
    """在不平行的岸上允许行端斜穿极端连线，按对应岸的端点定价。"""
    def tip(side, rank):
        return (rank, 0 if not side else 10+rank)

    def polygon(start, end):
        return (tip(0, start[0]), tip(0, end[0]), tip(1, end[1]), tip(1, start[1]))

    def contains(quad, z):
        return all(cross(u, v, z) >= 0 for u, v in zip(quad, quad[1:]+quad[:1]))

    cases = skew = 0
    for left, right in product(combinations(range(7), 3), repeat=2):
        lo, mid, hi = zip(left, right)
        master = polygon(lo, hi)
        for x, y in product(range(mid[0]), range(mid[1])):
            for u, v in product(range(mid[0]+1, 7), range(mid[1]+1, 7)):
                row = polygon((x, y), (u, v))
                inside = all(contains(master, z) for z in row)
                exposed = (x < lo[0], y < lo[1], u > hi[0], v > hi[1])
                assert inside == (not any(exposed))
                if any(exposed):
                    vertices = (master[0], master[3], master[1], master[2])
                    assert any(flag and contains(row, point) for flag, point in zip(exposed, vertices))
                    skew += int((x-lo[0])*(y-lo[1]) < 0 or (u-hi[0])*(v-hi[1]) < 0)
                cases += 1
    assert skew
    return cases, skew


def release_law():
    """仅从已插入的最左、最右位置计算新配对，不预设极值的名次。"""
    counts = 0
    for w in range(10):
        widths = Counter()
        for order in permutations(range(1, w+1)):
            first = last = None
            occupied = set()
            for wall in order:
                if first is None:
                    first = last = wall
                    continue
                if wall < first:
                    fresh = set(range(wall, first))
                    charge = first
                    first = wall
                elif wall > last:
                    fresh = set(range(last, wall))
                    charge = w+1-last
                    last = wall
                else:
                    continue
                assert fresh.isdisjoint(occupied)
                occupied.update(fresh)
                widths[charge] += 1
            assert occupied == set(range(1, w))
            counts += 1
        assert set(widths) == set(range(2, w+1))
        for k in range(2, w+1):
            assert k*widths[k] == 2*factorial(w)
    return counts


def interval_ranks():
    """逐个切口子集核对相邻读段给同一横穿的重数。"""
    count = 0
    for n in range(1, 12):
        for pattern in product((0, 1), repeat=n-1):
            events = [0]+[j for j, cut in enumerate(pattern, 1) if cut]+[n]
            for threshold in range(1, n+1):
                owners = Counter()
                stops = 0
                for a, b in zip(events, events[1:]):
                    if b-a < threshold:
                        continue
                    for path in (range(a, b), range(b-1, a-1, -1)):
                        owners.update(path)
                        stops += 1
                assert max(owners.values(), default=0) <= 2
                assert threshold * stops <= 2*n
                count += 1
    return count


if __name__ == "__main__":
    print("独立观察条件概率", observation(), "组")
    tables, largest = overlap()
    print("同岸区间双表", tables, "组，最多", largest, "组正长重叠")
    tests, skew = extended_ends()
    print("非平行岸四边形包含", tests, "组，其中行端斜穿", skew, "组")
    print("逐道恢复配对并核对撤线宽度分布", release_law(), "个排列")
    print("相邻读段及宽度门槛", interval_ranks(), "组")
