"""用整数和有理数核对笔记 417–422 的有限断言。"""

from bisect import bisect_left
from collections import defaultdict
from fractions import Fraction as Q
from itertools import combinations, product
from random import Random


def pencils():
    """抛物线减去共同弯曲后是直线，连通块用直线坐标中的矩形给出。"""
    rows = list(product(range(-6, 7), range(-16, 17)))
    abscissae = list(range(-5, 6))
    order = defaultdict(list)
    entries = {}
    for s, b in rows:
        entries[s, b] = [(x, s*x+b) for x in abscissae]
        for p in entries[s, b]:
            order[p].append((s, b))
    # 从第二坐标减去 x²/64，各行严格凹且不同行在公共点处仍按 s 排序。
    assert 2*(max(abscissae)-min(abscissae)) < 64
    charged = missing = checked = 0
    for width, height, offset in [(1, 10, 1), (4, 6, 0), (7, 9, 3), (6, 1, 1)]:
        def block(p):
            x, y = p
            return (x+offset)//width, y//height

        def crosses(row, cell):
            s, b = row
            i, j = cell
            left = i*width-offset
            right = left+width-1
            low, high = sorted((s*left+b, s*right+b))
            return low <= (j+1)*height-1 and high >= j*height

        touched = {i: {block(v) for v in entries[i]} for i in rows}
        for h in (1, 2, 3, 5):
            incidences = set()
            failures = 0
            for u, lines in order.items():
                ranks = {i: r for r, i in enumerate(lines)}
                families = defaultdict(set)
                for i in lines:
                    for v in entries[i]:
                        if v != u:
                            families[v[0] > u[0], block(v)].add(ranks[i])
                for i in lines:
                    r = ranks[i]
                    for v in entries[i]:
                        if v == u:
                            continue
                        checked += 1
                        d = block(v)
                        choices = families[v[0] > u[0], d]
                        if len(choices) < 2*h:
                            continue
                        failures += 1
                        direction = 1 if sum(a > r for a in choices) >= h else -1
                        for a in range(1, h+1):
                            z = r+direction*a
                            assert 0 <= z < len(lines)
                            j = lines[z]
                            assert crosses(j, d)
                            assert (j, i, v) not in incidences
                            incidences.add((j, i, v))
                            missing += d not in touched[j]
            assert len(incidences) == h*failures
            charged += len(incidences)
    assert charged > missing > 0
    return checked, charged, missing


def chord():
    """用极小横距测试两个端点的独立误差以及整行外推。"""
    count = 0
    factor = 1 << 35
    for k, size, s, m in product((1, 65, 600, 4096), (0, 25, 400),
                                  (0, 11, -(1 << 200)), (1, 5, 4096)):
        d, height = Q(1, 1 << k), Q(1, 1 << size)
        x = Q(1, 4)

        def true(t):
            return 1+s*t-5*height*t*t

        for a, b, c, e in product((-1, 1), repeat=4):
            dx = a*m*d/factor
            dz = b*m*d/factor
            x1, y1 = x+dx, true(x)+s*dx+c*m*height*d
            x2, y2 = x+d+dz, true(x+d)+s*dz+e*m*height*d
            assert x2-x1 >= d/2
            slope = (y2-y1)/(x2-x1)
            assert abs(slope-s) <= 100*m*height
            for u in (0, Q(1, 5), 1):
                assert abs(y1+slope*(u-x1)-true(u)) <= 500*m*height
                count += 1
    return count


def lag_walks():
    """枚举长窗口全部允许的失败位置，另以随机时间序列同时核验各档。"""
    tests = 0
    for g in (16, 24, 32, 40):
        for t in range(1, g//8+1):
            for k in range(g//8+1):
                for bad in combinations(range(1, g//2+1), k):
                    p = g//2
                    successes = 0
                    while p > t:
                        if p in bad:
                            p -= 1
                        else:
                            p -= t
                            successes += 1
                    assert 4*t*successes >= g
                    tests += 1
    random = Random(419422)
    comparisons = 0
    for g in (32, 64, 128):
        for _ in range(60):
            uses = sorted(random.sample(range(20000), 3*g))
            exponents = [0]
            for i in range(1, 3*g):
                exponents.append(exponents[-1]+random.choice((0, 1, 1, 2, 5)))
            t = g//8
            for p in range(g, len(uses)):
                failures = sum(exponents[k]-exponents[k-t] <= 1
                               for k in range(p-g+1, p-g//2+1) if k >= t)
                if failures > g//8:
                    continue
                for lag in (1, 2, g//8, g//4):
                    w = 1 << ((uses[p]-uses[p-lag]).bit_length()-1)
                    b = uses[p]//w
                    left = bisect_left(uses, (b-2)*w)
                    right = bisect_left(uses, (b+1)*w)
                    assert p-lag >= left
                    if right-left <= g//2:
                        assert p-g//2 < left
                        assert 4*t*(exponents[left]-exponents[p-g]) >= g
                        comparisons += 1
    assert comparisons > 0
    return tests, comparisons


def chains():
    """不限制横距比，逐段核验凹链中点的弦高与秩。"""
    tests = 0
    for xs in (list(range(9)), [0]+[1 << (i*i) for i in range(1, 9)],
               [-(1 << (i*i)) for i in range(8, 0, -1)]+[0]):
        for drops in product((1, 7), repeat=len(xs)-2):
            ys = [0]
            s = 4
            for i in range(1, len(xs)):
                ys.append(ys[-1]+s*(xs[i]-xs[i-1]))
                if i < len(xs)-1:
                    s -= drops[i-1]
            for i, j, k in combinations(range(len(xs)), 3):
                def residual(t):
                    return ((ys[t]-ys[i])*(xs[k]-xs[i])
                            - (xs[t]-xs[i])*(ys[k]-ys[i]))

                value = residual(j)
                assert value > 0
                segment = (range(i, j+1) if 2*xs[j] <= xs[i]+xs[k]
                           else range(j, k+1))
                assert len(segment) >= min(j-i, k-j)+1
                assert all(0 <= residual(t) <= 2*value for t in segment)
                tests += 1
    assert Q(50, 32)**9 > 16
    assert Q(1, 3)/2 == Q(1, 6)
    return tests


if __name__ == "__main__":
    print("行束通过，三元组、计费、无块内项穿越数", pencils())
    print("极短弦及整行外推通过", chord())
    print("长窗口与多档同时回退通过", lag_walks())
    print("严格凹链的秩与弦高通过", chains())
