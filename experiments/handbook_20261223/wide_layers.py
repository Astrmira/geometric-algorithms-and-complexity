"""用有理数屋面和完整子集枚举复核 1080–1087 的局部几何与抽样公式。"""

from fractions import Fraction as F
from itertools import combinations, product


def retention():
    """从真实保留的蓝单位反查每个正宽块，不依赖墙序。"""
    count = 0
    for w in range(1, 11):
        for rate in (F(1, 8), F(1, 3), F(1, 2), F(5, 6), F(1)):
            observed = {}
            total = F(0)
            for flags in product((0, 1), repeat=w):
                marks = [j+1 for j, flag in enumerate(flags) if flag]
                p = rate**len(marks)*(1-rate)**(w-len(marks))
                total += p*max(0, len(marks)-1)
                for left, right in zip(marks, marks[1:]):
                    key = left, right
                    observed[key] = observed.get(key, F(0))+p
                count += 1
            assert total == w*rate-1+(1-rate)**w
            for left, right in combinations(range(1, w+1), 2):
                assert observed[left, right] == rate**2*(1-rate)**(right-left-1)
    return count


def transversals():
    """一条直线从蓝侧或红侧出发，独立计算横穿数。"""
    cases = 0
    for n in range(2, 17):
        side = [(0, n), (2*n, n)]+[(x, y) for y in (0, 2*n) for x in range(1, 2*n, 2)]
        for a, b in combinations(side, 2):
            if a[1] == b[1] and a[1] in (0, 2*n):
                continue
            cuts = sum((a[0]-x)*(b[0]-x) < 0 for x in range(2, 2*n, 2))
            if {a[0], b[0]} == {0, 2*n}:
                assert cuts == n-1
            for start, end in ((a, b), (b, a)):
                if start[1] not in (0, 2*n):
                    continue
                left = start[0]//2
                right = n-1-left
                if cuts < min(left, right):
                    assert start[1]+end[1] == 2*n
                    assert abs(left-end[0]//2) == cuts
            cases += 1
    return cases


def roof_family(left, right):
    """由两岸的指定折点生成严格折叠的仿射片。"""
    planes = [(0, 0, 0)]
    for a, b in zip(left, right):
        u, v, w = planes[-1]
        planes.append((u+b-a, v-1, w+a))
    return planes


def height(f, x, y):
    return f[0]*x+f[1]*y+f[2]


def root(a, b, ha, hb):
    assert ha*hb < 0
    return a+(b-a)*ha/(ha-hb)


def sections():
    # 投影为 [0,1] 乘 [0,12]。上界取多个平面的最小值，下界来自四角。
    counts = [0, 0, 0]
    pairs = crossings = fake = 0
    for left, right in [((2, 5, 9), (1, 6, 8)), ((1, 3, 8), (2, 7, 9)),
                        ((2, 4, 7, 11), (3, 6, 8, 10))]:
        planes = roof_family(left, right)

        def upper(x, y):
            return min(height(f, x, y) for f in planes)

        h0 = upper(F(0), F(12))
        h1 = upper(F(1), F(12))

        def lower(x, y):
            # 角 (1,12) 的权重可在该可行区间中任取，两端选较大高度。
            z = y/12
            low, high = max(F(0), x+z-1), min(x, z)
            return max((z-w)*h0+w*h1 for w in (low, high))

        xs = tuple(F(j, 6) for j in range(7))
        grids = {x: (F(0),)+tuple((1-x)*a+x*b for a, b in zip(left, right))+(F(12),)
                 for x in xs}
        roofs = {x: tuple(upper(x, v) for v in grids[x]) for x in xs}
        diagonal = {x: (x if h1 >= h0 else 1-x)*12 for x in xs}
        stored = {}
        for a, b, c in product(range(-3, 4), range(-5, 2), range(-12, 7)):
            f = (F(a), F(b)+F(1, 3), F(c)+F(1, 5))
            diffs = {x: [h-height(f, x, y) for y, h in zip(grids[x], roofs[x])] for x in xs}
            if any(u*v <= 0 for u, v in zip(diffs[0], diffs[1])):
                continue
            sig = [u > 0 for u in diffs[0]]
            rows = [i for i in range(len(sig)-1) if sig[i] != sig[i+1]]
            assert len(rows) <= 2
            if not rows:
                continue
            counts[len(rows)] += 1
            traces = {}
            for x in xs:
                grid, d = grids[x], diffs[x]
                zz = [root(grid[i], grid[i+1], d[i], d[i+1]) for i in rows]
                traces[x] = zz
                assert all(upper(x, z) == height(f, x, z) for z in zz)
                pts = sorted(set([*grid, diagonal[x]]))
                if len(rows) == 2:
                    assert all(lower(x, z) < height(f, x, z) for z in pts)
                    # 若实际弦只取一根，沿红侧走到另一根也不离层，缺失必有原端。
                    if x in (0, 1):
                        for z in [*zz]+[v for v in pts if zz[0] < v < zz[-1]]:
                            assert lower(x, z) < height(f, x, z) <= upper(x, z)
                        fake += 2
                    ends = zz
                else:
                    lowdiff = [lower(x, v)-height(f, x, v) for v in pts]
                    roots = {v for v, h in zip(pts, lowdiff) if h == 0}
                    roots.update(root(pts[i], pts[i+1], u, v) for i, (u, v) in
                                 enumerate(zip(lowdiff, lowdiff[1:])) if u*v < 0)
                    assert len(roots) == 1
                    ends = sorted(zz+list(roots))
                checks = sorted(set([*pts, *ends]))
                checks += [(a+b)/2 for a, b in zip(checks, checks[1:])]
                for y in checks:
                    valid = lower(x, y) <= height(f, x, y) <= upper(x, y)
                    assert valid == (ends[0] <= y <= ends[1])
                counts[0] += 1
            stored[f] = traces

        # 只取两弦与另一弦次序不变、顶图完全分离的两张片。
        for first, second in combinations(stored, 2):
            if len(stored[first][0]) == 1:
                first, second = second, first
            if len(stored[first][0]) < 2 or first[1] == second[1]:
                continue
            top = stored[first]
            other = stored[second]
            if any((u-v)*(uu-vv) <= 0 for u, uu in zip(top[0], top[1])
                   for v, vv in zip(other[0], other[1])):
                continue
            a, b = top[0]
            expect = sum(a < z < b for z in other[0]) == 1
            for x in xs:
                y = ((second[0]-first[0])*x+second[2]-first[2])/(first[1]-second[1])
                z = height(first, x, y)
                interior = 0 < y < 12 and lower(x, y) < z < upper(x, y)
                assert interior == expect
            pairs += 1
            crossings += expect
    assert min(*counts, fake, crossings, pairs-crossings) > 0
    return counts, pairs, crossings, fake


def dyadic():
    # 按整数宽度逐一求和，再与二进档上界比较。
    for d in range(1, 11):
        rate = F(1, 2**d)
        mass = F(0)
        for j in range(10):
            start = 2**j
            prob = rate*((1-rate)**(start-1)-(1-rate)**(2*start-1))
            assert prob <= start*rate**2*(1-rate)**(start-1)
            mass += prob
        assert mass == rate*(1-(1-rate)**(2**10-1))
    return 100


if __name__ == "__main__":
    print("保留掩码及相邻墙宽度分布", retention(), "组")
    print("直截线与分隔位置", transversals(), "组")
    numbers, tests, hit, missing = sections()
    print("有理纵截面", numbers[0], "个，单弦面", numbers[1], "张，双弦面", numbers[2], "张")
    print("两面相交判定", tests, "对，实际贯穿", hit, "对，排除伪单弦", missing, "次")
    print("二进档总质量", dyadic(), "组")
