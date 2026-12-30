"""核对三步路抽样、向后夹交点、相切时的两个方向和小值转换。"""
from collections import Counter
from fractions import Fraction as F
from itertools import product
from math import factorial
from random import Random


def sample_paths():
    """对不同起点有重复末端的图枚举起点组。"""
    n = 7
    paths = [[] for _ in range(n)]
    count = Counter()
    for a, b, c, d in product(range(n), repeat=4):
        if a == b or b == c or c == d:
            continue
        count[a, d] += 1
        if a == c or b == d:
            continue
        left = d - ((41*a + 3*b*c + 29*b + c) % 11)
        paths[d].append((left, a, b, c))
    trials = list(product(range(n), repeat=2))
    missed = 0
    for d, tail in enumerate(paths):
        tail.sort(reverse=True)
        moment = sum(count[a, d] ** 2 for a in range(n))
        seen = set()
        for k, (_, a, _, _) in enumerate(tail, 1):
            seen.add(a)
            assert k*k <= moment * len(seen)
            assert sum(not seen.intersection(p) for p in trials) == (n-len(seen))**2
        for p in trials:
            witness = max(left for left, a, _, _ in tail if a in p)
            for left, a, b, c in tail:
                if left <= witness:
                    assert left <= witness <= d <= d + (b+c) % 9
                else:
                    missed += 1
    return sum(map(len, paths)), missed


def value(line, x):
    return line[0]*x + line[1]


def cross(line, other):
    assert line[0] != other[0]
    return (other[1]-line[1])/(line[0]-other[0])


def offset(line, constant):
    return (line[0], line[1]+constant)


def distance(x, interval):
    return max(0, interval[0]-x, x-interval[1])


def one_tree(seed):
    """正向记区间，反向只从孩子和给定函数求交。坐标用局部原点。"""
    rng = Random(seed)
    m = rng.choice([23, 67, 379])
    eps = F(1, 10**rng.choice([5, 14, 37, 80]))
    delta = F(1, 100*m)
    radius = 8*m*eps
    nodes = range(2, 16)
    t = {1:F(-1, 3)}
    u = {1:F(2, 7)}
    forward, reverse, intervals, curves, returned = {}, {}, {}, {}, {}
    far = 0
    for j in nodes:
        parent = j//2
        relative = (1 if j % 2 else -1)*F(rng.randint(1, 8), m)
        t[j] = (t[parent//2] if parent > 1 else F(1, 4)) + relative
        u[j] = t[parent]*t[j]-u[parent]
        assert abs(t[j]) <= 2
        # 父点的纵坐标增量等于孩子方向乘横增量，再加第二个变量的扰动。
        k = rng.choice([0, -1, 1, 1, -1])*delta/F(rng.choice([1, 2, 13, 10**60]))
        err = rng.randint(-9, 9)*eps/10
        bend = rng.choice([-1, 1]) if j >= 8 else 1
        forward[j] = (t[j], k, err, bend)
        # 反向选择另一组扰动，两个方向仅在真值上靠拢。
        reverse[j] = (t[parent], rng.choice([-delta, delta, delta/3]), rng.choice([-eps, eps, eps/5]))
        lo, hi = -4-t[j], 4-t[j]
        if parent == 1:
            if k:
                x0, x1 = sorted([(-eps-err)/k, (eps-err)/k])
                lo, hi = max(lo, x0), min(hi, x1)
            curves[j] = (reverse[j][0], reverse[j][2])
        else:
            slope, intercept = curves[parent]
            denom = slope - t[j]
            rate, center = k/denom, (err-intercept)/denom
            assert abs(rate) <= 2*m*delta and abs(center) <= 6*m*eps
            l, r = intervals[parent]
            if k:
                x0, x1 = sorted([(l-radius-center)/rate, (r+radius-center)/rate])
                assert x0 <= 0 <= x1
                if bend == -1:
                    # 叶边使用绝对值，正反两个半轴各有一个端点。
                    x0 = -x1
                lo, hi = max(lo, x0), min(hi, x1)
            a, b, c = reverse[j]
            if j < 8:
                curves[j] = (a+b*rate, b*center+c)
                assert abs(curves[j][0]-t[parent]) <= 2*delta
                assert abs(curves[j][1]) <= 2*eps
            for x in (lo, hi):
                assert distance(center+rate*(abs(x) if bend == -1 else x), (l, r)) <= radius
        assert lo <= 0 <= hi
        intervals[j] = (lo, hi)
        if j >= 8:
            returned[j] = rng.choice([lo, hi])
            far += int(abs(returned[j]) > 1)
    for j in range(7, 0, -1):
        pair = []
        for w in (2*j, 2*j+1):
            slope, k, err, bend = forward[w]
            b = returned[w]
            pair.append((slope, err + k*(abs(b) if bend == -1 else b)))
        x = cross(*pair)
        returned[j] = x
        if j > 1:
            # 这一步只查交点，未参与决定读数。
            low, high = sorted(cross(line, curves[j]) for line in pair)
            assert low <= x <= high
            assert distance(x, intervals[j]) <= 2*radius
        else:
            assert abs(x) <= 8*m*eps
            assert abs(value(pair[0], x)) <= 32*m*eps
    return far


def directions():
    """取很小的非零导数，检查两种倾斜变换和定向解。"""
    count = Counter()
    for m in [37, 203]:
        threshold = F(1, 10**5*m)
        for x, s, c, diff, b in product([F(1, 3), F(-3, 2)], [F(11, 7), F(-2)], [threshold/3, -threshold/4, F(1)], [threshold/9, -threshold/2, F(8)], [F(1), F(-1)]):
            a = diff-s*b
            norm2 = a*a+b*b+c*c
            if c*c >= threshold**2*norm2:
                assert max(abs(a/c), abs(b/c)) <= 1/threshold
                count[0] += 1
            elif diff*diff >= threshold**2*norm2:
                assert max(abs((x*b+c)/diff), abs(b/diff)) <= 4/threshold
                count[1] += 1
            else:
                assert 25*b*b >= norm2
                shift = F(1, 2000*m)
                assert max(abs(-a/b-(s+shift)), abs(c/b), abs(x+c/b-(x-shift)), abs(s+a/b)) <= F(1, 200*m)
                count[2] += 1
    assert min(count.values()) and len(count) == 3
    return tuple(count[i] for i in range(3))


def grid_bound():
    for d in range(1, 13):
        total = F()
        for j in range(d+1):
            numerator, denominator = F(1), F(1)
            for i in range(d+1):
                if i != j:
                    numerator *= 1+F(i, d)
                    denominator *= abs(F(j-i, d))
            term = numerator/denominator
            assert term <= F(2**d*d**d, factorial(j)*factorial(d-j))
            total += term
        assert total <= 12**d
    # 两方向若在同一侧，交点可以跑到两个参照交点之外。
    assert cross((1, 0), (2, -2)) == 2


if __name__ == "__main__":
    print("不折返路数与枚举起点对的漏数", sample_paths())
    far = sum(one_tree(i) for i in range(320))
    assert far > 200
    print("三百二十棵树上误差超过一的叶读数个数", far)
    print("两个定向读数与双相切分支个数", directions())
    grid_bound()
    print("区间覆盖、双侧反求交点与三元插值系数界核验通过。")
