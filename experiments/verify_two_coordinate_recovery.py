"""用整数和有理数核对笔记 396–405 中的有限断言。"""

from collections import Counter
from fractions import Fraction as Q
from itertools import combinations, product
from random import Random


def directions():
    """遍历极端组的划分，核对任意跨度下的方向准则。"""
    p = 1 << 15
    base = [
        -p**5, -p - 1, -p, -1, Q(-1, p**3),
        Q(1, p**2), 1, 2, p, p + 1, p**4, p**4 + 1,
    ]
    good = bad = 0
    for h in (1, 2):
        for size in range(4*h, len(base)+1):
            for selected in combinations(base, size):
                a, c = selected[h-1], selected[-h]
                q = max(abs(a), abs(c))
                if (c-a)*p >= q:
                    assert all(
                        (k-j)*p >= max(abs(j), abs(k))
                        for j in selected[:h] for k in selected[-h:]
                    )
                    good += 1
                else:
                    d = sorted(map(abs, selected))[4*h-1]
                    assert a*c > 0 and (p-1)*q <= p*d
                    assert all((p-1)*q <= p*abs(x) for x in selected[h-1:size-h+1])
                    bad += 1
    # 人为放大同侧极窄方向簇，检查失败时的中心和数量。
    for h in range(1, 10):
        selected = [p**3+i for i in range(6*h)]
        a, c = selected[h-1], selected[-h]
        assert (c-a)*p < c and c*(p-1) <= p*selected[4*h-1]
        assert len(selected[h-1:len(selected)-h+1]) >= 4*h-2*h+2
        bad += 1
    return good, bad


def tree_savings():
    """按满子树状态作极小化，覆盖每个指定叶位数和全部叶位子集。"""
    # 键依次记录已指定叶数、根是否满、根是否有满孩子。
    states = {(0, False, False): 0, (1, True, False): 0}
    count = 0
    for depth in range(1, 6):
        for is_row in (True, False):
            out = {}
            for (a, f, g), cost in states.items():
                for (b, h, j), extra in states.items():
                    key = a+b, f and h, f or h
                    save = int(is_row and (f or h or g or j))
                    total = cost+extra+save
                    out[key] = min(out.get(key, total), total)
            states = out
        leaves = 4**depth
        assert {k for k, _, _ in states} == set(range(leaves+1))
        for (k, _, _), cost in states.items():
            assert 3*cost >= 2*(k-int(2*k >= leaves))
            count += 1
    return count


def join_and_meet():
    """用相差多档的横距、方向和高度核对两步精度。"""
    rng = Random(296403)
    checked = 0
    error_factor = 7
    separation = 1 << 75
    for _ in range(900):
        xs = sorted({0} | {
            sign*Q(2)**rng.randrange(-130, 131)
            for sign in (-1, 1) for _ in range(9)
        })
        k = rng.randrange(1, 4)
        if min(xs.index(0), len(xs)-1-xs.index(0)) < 2*k:
            continue
        radii = {x: sorted(abs(y-x) for y in xs if x != y)[k-1] for x in xs}
        near = sorted((x for x in xs if x), key=abs)[:k]
        side = 1 if sum(x > 0 for x in near)*2 >= k else -1
        v = rng.choice([x for x in near if x*side > 0])
        z = rng.choice([x for x in xs if x*side < 0 and abs(x) >= radii[0]])
        assert radii[v] <= 2*radii[0] and radii[z] <= 2*abs(z)
        height = Q(2)**rng.randrange(-100, 101)
        true_slope = Q(rng.randrange(-30, 31), 17)
        points = []
        for x in (v, z):
            dx = rng.choice((-1, 1))*error_factor*radii[x]/separation
            shear = 10*height*abs(x)+rng.choice((-1, 1))*error_factor*height*radii[x]
            points.append((x+dx, true_slope*(x+dx)+shear))
        (x0, y0), (x1, y1) = points
        slope = (y1-y0)/(x1-x0)
        intercept = y0-slope*x0
        assert abs(slope-true_slope) <= 100*error_factor*height
        assert abs(intercept) <= 300*error_factor*height*radii[0]

        p = 1 << 12
        h2 = height*Q(2)**rng.randrange(-30, 31)
        gap = 2*separation*max(height, h2)
        slope2 = true_slope+gap
        target = true_slope+p*gap
        h3 = Q(p-1)*gap/(2*separation)
        scale = height*radii[0]
        s2 = slope2+rng.choice((-1, 1))*100*error_factor*h2
        b2 = rng.choice((-1, 1))*300*error_factor*scale
        x = (b2-intercept)/(slope-s2)
        y = slope*x+intercept
        assert abs(y-target*x) <= 10000*p*error_factor*scale
        assert abs(x)*separation*h3 <= 10000*p*error_factor*scale
        checked += 1
    return checked


def intervals():
    """按所有二分子集复核局部半径超过全行半径的计数。"""
    xs = [-100000, -100, -3, -2, 0, 1, 3, 8, 1000, 1001, 1000000]
    n = len(xs)
    full = {x: sorted(abs(x-y) for y in xs if y != x) for x in xs}
    checked = 0
    for length in range(2, n+1):
        for subset in combinations(xs, length):
            local = {x: sorted(abs(x-y) for y in subset if y != x) for x in subset}
            for k in range(1, length):
                for cap in range(1, n):
                    total = sum(local[x][k-1] > full[x][cap-1] for x in subset)
                    assert total*cap <= 2*n*k
                    checked += 1
    return checked


def time_classes():
    """把全部短出现序列分类，检查拥挤块删除和移位后的先前位置。"""
    checked = 0
    length = 14
    for flags in product((False, True), repeat=length):
        uses = [j for j, bit in enumerate(flags) if bit]
        for t in (1, 2):
            g = 6*t
            classes = Counter()
            for index in range(t, len(uses)):
                i = uses[index]
                gap = i-uses[index-t]
                w = 1 << (gap.bit_length()-1)
                b = i//w
                classes[w, b] += 1
                assert classes[w, b] <= t
                first = max(0, (b-2)*w)
                assert uses[index-t] >= first
                total = sum(first <= x < (b+1)*w for x in uses)
                if index >= g and 2*total <= g:
                    assert uses[index-(g-2*t)] < first
                checked += 1
    return checked


def exponents():
    """有序块对的方差余量、抽样总成本和两个倒数阈值。"""
    first, pair = Q(1, 2), Q(1, 4)
    sampling = Q(11, 8)
    assert first+1-3+sampling == -Q(1, 8)
    assert pair-3+2*sampling == 0
    assert Q(2, 3)*(Q(5, 2)+2) == 3
    cost = 2-sampling+1-Q(2, 3)
    assert cost == Q(23, 24) and cost/2 == Q(23, 48)
    assert cost*(1+Q(1, 23)) == 1
    return cost


if __name__ == "__main__":
    print("方向比较通过，分离组与集中组", directions())
    print("交替树最小节省状态通过", tree_savings())
    print("连线与求交有理数核对通过", join_and_meet())
    print("横距覆盖项通过", intervals())
    print("先前位置与时间块核对通过", time_classes())
    print("方差、种子和阈值指数通过，总成本指数", exponents())
