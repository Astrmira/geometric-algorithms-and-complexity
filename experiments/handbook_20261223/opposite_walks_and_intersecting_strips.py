"""有限核对反向链的熵下界、带夹角的格点计数与最终指数。"""

from collections import Counter, defaultdict
from fractions import Fraction as Q
from itertools import product
from math import gcd, lcm, prod


def entropy_power(weights):
    # 总权 D 为整数，返回 2 的 D 倍二进熵次幂。
    d = sum(weights.values())
    return Q(d**d, prod(w**w for w in weights.values()))


def verify_walk(edges):
    # 边均匀。给定 C 后从同一列独立重抽。
    columns = defaultdict(list)
    for b, c in edges:
        columns[c].append(b)
    step = lcm(*(len(v) for v in columns.values()))
    d = step*len(edges)
    joint, rows, shifts, labels, disp, end, both = [Counter() for _ in range(7)]
    for b, c in edges:
        for b2 in columns[c]:
            w = step//len(columns[c])
            a, a2 = 2*b-c, 2*b2-c
            x, y = c-b2, c-b
            assert a2-a == 2*(y-x)
            assert c-x-y == b-x == b2-y
            joint[a, a2, y] += w
            rows[a, a2] += w
            shifts[x, y] += w
            labels[a] += w
            disp[y-x] += w
            end[b2] += w
            both[y-x, b2] += w
    assert sum(joint.values()) == d
    m = max(len({b for b, c in edges}), len(columns))**d
    el = len({c-b for b, c in edges})**d
    gap = Q(m*el, len(edges)**d)
    u = entropy_power(shifts)
    z = entropy_power(joint)/entropy_power(rows)
    a = entropy_power(labels)
    h = entropy_power(disp)
    e = h*entropy_power(end)/entropy_power(both)
    assert z*h*gap**4 >= el**2
    assert u*gap**2 >= el**2*e
    assert h*a**4 <= m**5*gap**32*e**2
    assert z*u**2*m**5*gap**40 >= el**6*a**4


def check_grids(n):
    # 缩放前为单位方框。每个起点只看横距至少三分之一的中心。
    grid = list(product(range(n), repeat=2))
    r = Q(1, n)
    # 同一方向区间宽 1/n，以有界斜率测试重行和平行的情形。
    totals = Counter()
    weighted = Q(0)
    max_pairs = 0
    equal = 0
    for px, py in grid:
        rays = defaultdict(list)
        for x, y in grid:
            dx, dy = x-px, y-py
            if 3*abs(dx) < n or abs(dy) > abs(dx):
                continue
            slope = (n*dy)//dx
            assert abs(n*dy-slope*dx) < abs(dx)
            rays[slope].append(x+n*y)
        per_bin = Counter()
        for i, j in product(rays, repeat=2):
            v = max(1, min(n, abs(i-j)))
            size = 1 << (v.bit_length()-1)
            diff = Counter(y-x for x in rays[i] for y in rays[j])
            cnt = sum(diff.values())
            equal += sum(f*f for f in diff.values())
            weight = sum(diff[y-x] for x in rays[i] for y in rays[j])
            totals[size] += v*weight
            weighted += r*v*weight
            per_bin[size] += cnt
            max_pairs = max(max_pairs, max(diff.values()))
        assert all(f <= 40*n**3*size for size, f in per_bin.items())
    assert weighted == r*sum(totals.values())
    assert weighted <= 200*n**6*(n.bit_length()+1)**3
    assert max_pairs > 1
    return equal


def verify_strips(n):
    # 两个中心对给出的条带。用整系数计算行列式，不用浮点角度。
    vectors = [(i, j) for i in range(1, n+1) for j in range(-i, i+1)
               if gcd(i, abs(j)) == 1]
    anchors = list(product(range(-n, n+1), repeat=2))
    hits = {v: {p for p in anchors if abs(p[0]*v[1]-p[1]*v[0]) <= n}
            for v in vectors}
    cases = 0
    for u, v in product(vectors, repeat=2):
        sine_factor = abs(u[0]*v[1]-u[1]*v[0])
        size = len(hits[u] & hits[v])
        assert size*max(u[0], v[0], sine_factor) <= 25*n*n
        cases += 1
    return cases


def verify_threshold():
    assert Q(23, 113)-Q(44, 217) == Q(19, 24521)
    cases = 0
    for i in range(31):
        b = Q(i, 30)
        for j in range(i, 2*i+1):
            t = Q(j, 60)
            k = (2+33*b-28*t)/46
            gap = b-k-t
            assert 6*b-2+4*k-40*gap == 12*t-b-2*k
            assert k <= Q(21, 46)
            cases += 1
    assert 2+k <= Q(113, 46)
    assert 2+Q(21, 46) == Q(113, 46)
    return cases


if __name__ == "__main__":
    grid = list(product([0, 1, 3], [0, 1, 2, 5]))
    for i in range(1, 1 << len(grid)):
        verify_walk([e for j, e in enumerate(grid) if i >> j & 1])
    print("反向两步链的四个熵式逐项核对通过，非空图数", (1 << len(grid))-1)
    print("同差配对及方向分档核对通过，四元组总数", sum(check_grids(n) for n in [5, 8, 11]))
    print("平行、近乎平行和横截条带的格点核对通过，方向对数", verify_strips(12))
    print("两侧熵式合并和射影门槛核对通过，参数组数", verify_threshold())
