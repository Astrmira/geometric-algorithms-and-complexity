"""用整数行列式、二进位数和有限格点核验凹行两段的共同读数与重数。"""

from collections import Counter, defaultdict
from fractions import Fraction as Q
from itertools import combinations, permutations, product


def det(p, u, v):
    return (u[0]-p[0])*(v[1]-p[1])-(u[1]-p[1])*(v[0]-p[0])


def turn_tests():
    count = reverse = hits = middle = 0
    # 横纵坐标同时除以跨度，故斜率不变，面积乘数为跨度的负二次幂。
    m, width = 64, 11
    for drops in product((1, 257), repeat=14):
        omega = [0, *drops, 0]
        points = [(0, 0)]
        slope = 0
        for i in range(15):
            slope -= omega[i]
            dx = 1 + (omega[i]+i) % 3
            x, y = points[-1]
            points.append((x+dx, y+slope*dx))
        span = points[-1][0]
        assert 0 < span < m
        if sum(omega[3:8]) < sum(omega[8:12]):
            reverse += 1
            points = [(-x, y) for x, y in reversed(points)]
            omega.reverse()
        assert sum(omega[3:8]) >= sum(omega[8:12])
        # 两段的两组读数各出现两次，允许分母为负幂。
        logs = [(-3*width+1 if i < 2 else
                 129*width-1 if i < 10 else -227*width+3) for i in range(16)]
        bins = [e//width for e in logs]
        chart = (-(span*span-1).bit_length())//width
        for p in range(2):
            sigma = sum(omega[p+1:8])
            base = (sigma.bit_length()-1)//width
            seen = set()
            for k in range(8, 12):
                for j in range(p+1, k):
                    raw = abs(det(points[p], points[j], points[k]))
                    assert raw*m*m >= span*span*sigma
                    assert raw <= 2*span*span*sigma
                    value = (raw.bit_length()-1+logs[j]+logs[k])//width
                    slot = value+chart-2*bins[p]
                    target = base+bins[j]+bins[k]-2*bins[p]
                    assert abs(target-slot) <= 8
                    seen.update(range(slot-8, slot+9))
                    count += 1
            y, z = bins[8]-bins[p], bins[10]-bins[p]
            assert abs(y-z) > 100
            assert {base+2*y, base+y+z, base+2*z} <= seen
            if not p:
                assert {base+y, base+z} <= seen
            hits += 1
            for j, k in combinations(range(p+1, 8), 2):
                assert abs(det(points[p], points[j], points[k])) <= span*span*sigma
                middle += 1
    print("凹行总数", 2**14, "反向数", reverse, "中段上界", middle,
          "两段行列式", count, "三项等差读数", hits)


def collision_tests():
    # 逐点用有向格心对计算平方和，再反过来按同差四元组统计交带内的起点。
    total = triples = 0
    for size in (3, 4, 5, 6):
        grid = list(product(range(size), repeat=2))
        for mode in range(3):
            labels = [(i, i % (size+1), (i*i+3*i) % (2*size+1))[mode]
                      for i in range(len(grid))]
            by_diff = defaultdict(list)
            by_point = defaultdict(Counter)
            for i, j in permutations(range(len(grid)), 2):
                x, y = grid[i], grid[j]
                norm = sum((a-b)**2 for a, b in zip(x, y))
                if 4*norm < (size-1)**2:
                    continue
                diff = labels[i]-labels[j]
                anchors = {p for p in grid if 4*det(p, x, y)**2 <= norm}
                by_diff[diff].append(anchors)
                for p in anchors:
                    by_point[p][diff] += 1
            first = sum(n*n for v in by_point.values() for n in v.values())
            second = sum(len(x & y) for v in by_diff.values() for x in v for y in v)
            assert first == second
            total += first
            for p in grid:
                values = Counter()
                for a in range(4):
                    allowed = set()
                    for i, j in permutations(range(len(grid)), 2):
                        if labels[i] == labels[j]:
                            continue
                        x, y = grid[i], grid[j]
                        norm = sum((u-v)**2 for u, v in zip(x, y))
                        if 4*norm < (size-1)**2 or 4*det(p, x, y)**2 > norm:
                            continue
                        if (a+i+2*j) % 5 == 0:
                            continue
                        allowed.add((labels[i], labels[j]))
                    for z, y in allowed:
                        values[a+2*y, z-y] += 1
                for (j, d), multiplicity in values.items():
                    assert multiplicity <= by_point[p][d]
                # 逐个公差计算首项的数量上界。
                m = {j+k*d for j, d in values for k in range(3)}
                cnt = sum(values.values())
                assert cnt**2 <= len(values)*len(m)*sum(n*n for n in by_point[p].values())
                triples += cnt
    print("同差双格心对和共同起点", total, "有重数的等差数列", triples)


def exponents():
    def gain(x):
        return min(x, (x+Q(1, 3))/2, (x+3)/8, (x+Q(79, 17))/12, Q(31, 68))
    assert 2+12*Q(31, 68)-Q(79, 17) == Q(48, 17)
    assert 1/(4+2*gain(Q(0))) == Q(1, 4)
    assert 1/(4+2*gain(Q(1, 2))) == Q(6, 29)
    assert 1/(4+2*gain(Q(14, 17))) == Q(34, 167)
    count = 0
    for b in range(1, 69):
        for t in range((b+1)//2, b+1):
            for w in range(b-t+1):
                if 34*w+17*t > 2*68+22*b:
                    continue
                h = max(w+2*t-b, b+4*w-4*t)
                assert w <= 68*gain(Q(h, 68))
                count += 1
    print("分数指数换算与可行格点", count)


if __name__ == "__main__":
    turn_tests()
    collision_tests()
    exponents()
