"""核验小批合并、最大行列式计数及有理直线的回返估计。"""
from fractions import Fraction as F
from itertools import combinations, product
from math import ceil, floor, gcd
from random import Random


def pack():
    rng = Random(2282)
    count = 0
    for cap in range(4, 93):
        for _ in range(15):
            raw = [rng.randrange(cap // 2 + 1) for _ in range(rng.randrange(1, 190))]
            sizes = [max(s, 1) for s in raw]
            groups = [[]]
            for s in sizes:
                if sum(groups[-1]) + s > cap:
                    groups.append([])
                groups[-1].append(s)
            assert [s for g in groups for s in g] == sizes
            assert all(sum(g) <= cap for g in groups)
            assert all(2 * sum(g) > cap for g in groups[:-1])
            assert (len(groups) - 1) * cap <= 2 * sum(sizes)
            count += 1
    return count


def dot(x, y):
    return sum(i * j for i, j in zip(x, y))


def cross(x, y):
    a, b, c = x
    d, e, f = y
    return b*f-c*e, c*d-a*f, a*e-b*d


def det(x, y):
    return x[0]*y[1] - x[1]*y[0]


def subsets():
    count = 0
    for p, q, u in product(range(-3, 4), range(-3, 4), range(1, 6)):
        # 前两行给单位小行列式，列向量构成饱和格基。
        v = [(1, 0), (0, 1), (p, q), (1, -u)]
        height2 = sum(det(x, y)**2 for x, y in combinations(v, 2))
        t = (1, 2**u)
        rows = []
        for j in range(9):
            r = (2**j if j < u else 0, 2**(j-u) if j >= u else 0, 0, 0)
            rows.append(r)
        rows.extend([(0, 0, 1, 0), (0, 0, 0, 1)])
        transformed = [tuple(dot(r, w) for w in zip(*v)) for r in rows]
        a, b = max(combinations(v + transformed, 2), key=lambda z: abs(det(*z)))
        d = abs(det(a, b))
        assert d*d <= height2 * max(dot(r, r) for r in rows)**2
        chosen = []
        target = 1
        for r in sorted(transformed, key=lambda z: abs(dot(z, t))):
            if abs(dot(r, t)) >= target:
                target = 2 * abs(dot(r, t))
                chosen.append(r)
        k = len(chosen)
        sums = {(0, 0)}
        for x, y in chosen:
            sums |= {(s+x, t+y) for s, t in sums}
        assert len(sums) == 2**k <= d*(2*k+1)**2
        assert all(max(abs(det(z, b)), abs(det(a, z))) <= k*d for z in sums)
        assert len({(det(z, b) % d, det(a, z) % d) for z in sums}) <= d
        count += len(sums)
    return count


def events(y, beta, left, right, radius):
    # 逐坐标求有理时间窗的精确交集，端点保留以便计算回返方向。
    data = [(left, right, ())]
    for speed, center in zip(y, beta):
        extra = []
        for l, h, prefix in data:
            start = ceil(speed*l - center - radius)
            stop = floor(speed*h - center + radius)
            for a in range(start, stop + 1):
                ll = max(l, (a+center-radius)/speed)
                hh = min(h, (a+center+radius)/speed)
                if ll <= hh:
                    extra.append((ll, hh, prefix+(a,)))
        data = extra
    return data


def measure():
    counts = [0]*4
    for speeds, length, scale in product(
        [(1,), (1, F(8, 13)), (1, F(4, 7), F(6, 7)),
         (1, F(16, 17), F(132, 179)), (1, F(2, 39), F(11, 41))],
        [1, 8, 43, 201, 610], [16, 46, 129]
    ):
        n = len(speeds)
        z = F(1, scale)
        y = tuple(map(F, speeds)) + (F(0),)*(3-n)
        zero = (F(0),)*n
        back = events(y[:n], zero, -length, length, 2*z)
        pts = {p+(0,)*(3-n) for _, _, p in back}
        a = next((v for v in pts if any(v)), None)
        b = next((cross(a, v) for v in pts if any(cross(a, v))), None) if a else None
        if a is None:
            r, volume2, dist2 = 0, 1, dot(y, y)
        elif b is None:
            r, volume2 = 1, dot(a, a)//gcd(*a)**2
            dist2 = dot(y, y) - F(dot(y, a)**2, dot(a, a))
        elif all(dot(v, b) == 0 for v in pts):
            r, volume2 = 2, dot(b, b)//gcd(*b)**2
            dist2 = F(dot(y, b)**2, dot(b, b))
        else:
            r, volume2, dist2 = 3, 1, 0
        for centers in [zero, tuple(t/3 for t in y[:n])]:
            hit = events(y[:n], centers, 0, length, z)
            mu = sum(h-l for l, h, _ in hit) / length
            assert 0 < mu <= 1
            radius2 = n*z*z
            assert (length*mu)**2 * dist2 <= 4*radius2
            assert (mu*length)**2*dot(y, y) <= 16*radius2*len(pts)**2
            if r:
                assert mu*mu*volume2 <= (16*(r+1))**(2*r)*radius2**r
                assert len(pts)**2*volume2 <= (
                    (r+1)**(2*r) * 16*length**2*dot(y, y)*(16*radius2)**(r-1))
            counts[r] += 1
    assert all(counts)
    return counts


if __name__ == "__main__":
    print("不等长批的合并核验数", pack())
    print("最大行列式坐标内逐个核对的子集和数", subsets())
    print("按回返维数零到三统计的有理时间窗组数", measure())
