"""用逐份样本的整数计数核对 958–959 的合并、撤面和补入价格。"""
from collections import Counter
from itertools import combinations, product
from random import Random

from section_defects import point


def generic(d, n):
    """取固定种子的整数支撑。每个候选都从左室穿过共同面进入右室。"""
    rng = Random(4865+d)
    while True:
        coord = tuple(tuple(int(i == j) for j in range(d)) for i in range(d))
        hinges = tuple((coord[i]+(c,), -1) for i in range(d) for c in (-3, 3))
        walls = tuple(tuple(rng.randint(-61, 61) for _ in range(d))+(rng.randint(-23, 23),)
                      for _ in range(n))
        if any(abs(h[-1]) >= 3*sum(map(abs, h[1:-1])) for h in walls):
            continue
        planes = hinges+((coord[0]+(0,), n),)+tuple((h, i) for i, h in enumerate(walls))
        vertices = {}
        for picked in combinations(planes, d):
            v = point(tuple(h for h, _ in picked))
            if v is None or any(abs(x) > 3 for x in v):
                continue
            if v in vertices:
                break
            vertices[v] = sum(1 << i for h, i in picked if i >= 0)
        else:
            # 在共同面两侧都取到一个完整开片。
            for j in range(n):
                assert any(m >> j & 1 and v[0] > 0 for v, m in vertices.items())
                assert any(m >> j & 1 and v[0] < 0 for v, m in vertices.items())
            return vertices


def audit(d, n, counts):
    vertices = generic(d, n)
    allmask = (1 << n)-1
    both = range(allmask+1)
    left = [0]*(allmask+1)
    right = [0]*(allmask+1)
    merged = [0]*(allmask+1)
    cross = [0]*(allmask+1)
    room = [[[0]*(allmask+1) for _ in range(n)] for side in range(2)]
    bound = [[0]*(allmask+1) for _ in range(n)]
    for v, raw in vertices.items():
        mask = raw & allmask
        k = mask.bit_count()
        for active in both:
            if mask & ~active == 0:
                if v[0] <= 0:
                    left[active] += 1 << k
                if v[0] >= 0:
                    right[active] += 1 << k
                if v[0] == 0:
                    cross[active] += 1 << k
                else:
                    merged[active] += 1 << k
            for j in range(n):
                if mask >> j & 1 and not (active >> j & 1) and mask & ~(active | (1 << j)) == 0:
                    if v[0] <= 0:
                        room[0][j][active] += 1 << (k-1)
                    if v[0] >= 0:
                        room[1][j][active] += 1 << (k-1)
                    if v[0] == 0:
                        bound[j][active] += 1 << (k-1)
    for active in both:
        assert left[active]+right[active] == merged[active]+2*cross[active]
        if d == 3:
            t = active.bit_count()
            u = sum(1 for v, raw in vertices.items() if v[0] == 0 and
                    (raw & allmask).bit_count() == 2 and not ((raw & allmask) & ~active))
            assert cross[active] == 4+4*t+4*u
            for side, arr in enumerate((left, right)):
                m2 = sum(1 for v, raw in vertices.items() if (v[0] <= 0 if not side else v[0] >= 0)
                         and (raw & allmask).bit_count() == 2 and not ((raw & allmask) & ~active))
                m3 = sum(1 for v, raw in vertices.items() if (v[0] <= 0 if not side else v[0] >= 0)
                         and (raw & allmask).bit_count() == 3 and not ((raw & allmask) & ~active))
                assert m2 % 2 == 0
                assert arr[active] == 8+2*sum(room[side][j][0] for j in range(n)
                                                if active >> j & 1)+4*m2+8*m3
            counts['三维显式系数'] += 1

    for b, den in [(1, 2), (1, 7), (3, 11)]:
        weights = [b**j.bit_count()*(den-b)**(n-j.bit_count()) for j in both]
        base = den**n

        def expected(table, selected):
            # 按原始样本枚举。这里保留共同分母。
            return sum(weight*table[selected & s] for s, weight in enumerate(weights))

        for l, r in product(both, repeat=2):
            # 用原片取全、只取一侧或在框内避开这两室，实现四种入室状态。
            u = l | r
            shared = l & r
            common = expected(cross, shared)
            z = (expected(left, l), expected(right, r))
            assert min(z) >= common
            full = expected(cross, u)
            growth = singles = jump = 0
            for side, old in enumerate((l, r)):
                new = u & ~old
                now = old
                for j in range(n):
                    if not (new >> j & 1):
                        continue
                    growth += expected(room[side][j], now)
                    singles += expected(room[side][j], old)
                    jump += expected(bound[j], (r if not side else l) & ~(1 << j))
                    now |= 1 << j
                assert now == u
            for has in (0, 1):
                # 共同面自身的独立标签若入样，合并后保留一道完整切面。
                actual = den*(expected(merged, u)-sum(z))+has*b*2*full
                exact = 2*(b*growth-(den-has*b)*full)
                assert actual == exact
                counts[f'{d}维合并'] += 1
                if actual >= 0:
                    counts['不能降价'] += 1
                    assert singles > 0 and jump > 0
                    assert 2**(d+1)*b*singles >= den*base
                    assert 2**(d+1)*b*((r & ~l).bit_count()*z[0]+(l & ~r).bit_count()*z[1]) >= den*common
                else:
                    counts['严格降价'] += 1


if __name__ == '__main__':
    tally = Counter()
    for d in range(2, 5):
        audit(d, 5, tally)
    assert tally['不能降价'] and tally['严格降价']
    print('合并差价与两种计数一致', dict(sorted(tally.items())))
