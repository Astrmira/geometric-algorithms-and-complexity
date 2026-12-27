"""核验自由位提升、带标记轴的进位以及首层区间合并。"""
from collections import defaultdict
from fractions import Fraction as Q
from itertools import combinations, product

from optimal_gaussian_and_gram_shells import Box, log


def values(places):
    """用整数倍的四进网格表示指定位置的所有子集和。"""
    result = [0]
    for x in places:
        result += [v + x for v in result]
    return result


def fibers():
    """按时钟和普通轴的截距穷举底线，验证自由位与尾数分离。"""
    points = rows = pairs = 0
    for places, dim, p in [((1, 2, 3, 4, 5, 6), 1, 2),
                           ((1, 3, 5, 9, 14), 2, 2),
                           ((2, 5, 6, 18), 2, 1)]:
        den = 4 ** places[-1]
        powers = [den // 4**k for k in places]
        grid = values(powers)
        lines = defaultdict(list)
        for x in product(grid, repeat=dim + 1):
            lines[tuple(v - x[0] for v in x[1:])].append(x)
            points += 1
        for base, fiber in lines.items():
            origin = min(fiber)
            free = [i for i, a in enumerate(powers)
                    if all(v // a % 4 == 0 for v in origin)]
            assert {x[0] for x in fiber} == {origin[0] + t
                                            for t in values([powers[i] for i in free])}
            if len(free) < p:
                continue
            selected = free[:p]
            cut = places[selected[-1]]
            speed = 4**cut
            times = values([powers[i] for i in selected])
            assert all(speed*t % den == 0 and 0 <= speed*t // den < den for t in times)
            starts = [origin[0] + t for t in values([powers[i] for i in free[p:]])]
            rows += len(starts)
            assert len(starts) * len(times) == len(fiber)
            for u, v in combinations(starts, 2):
                assert 0 < 3*speed*abs(u-v) <= den
                assert (u-v)*speed % den != 0
                pairs += 1
            for k in range(1, len(places)+1):
                # 检查任意长为两倍网格步长的闭区间。
                limit = 2 * powers[k-1]
                cnt = sum(i < k for i in selected)
                assert cnt == min(p, sum(i < k for i in free))
                assert all(sum(left <= u <= left+limit for u in times) * 2**cnt
                           <= 3*len(times) for left in times)
    assert pairs > 0
    print(f"底层共 {points} 个点，得到 {rows} 个尾数起点，逐对分离检查 {pairs} 组。")


def carries():
    """用每段确切可行起点比例核验进位上界，允许乘积项重叠。"""
    cases = multi = disjoint = 0
    for p in range(1, 5):
        b = 1
        while 4**b < 1000*p*p:
            b += 1
        for clock in combinations((0, 1, 4, 17, 22, 50), p):
            for length in range(1, p+1):
                for tag in combinations((0, 1, 4, 15, 23, 50), length):
                    places = [u+w for u in clock for w in tag]
                    reserve = sorted({x+j for x in places for j in range(b+1)})
                    blocks = []
                    for x in reserve:
                        if blocks and blocks[-1][-1] + 1 == x:
                            blocks[-1].append(x)
                        else:
                            blocks.append([x])
                    multi += len(set(places)) < len(places)
                    disjoint += len(blocks) > p
                    good = Q(1)
                    for block in blocks:
                        used = [x for x in places if x in block]
                        capacity = 4**len(block)
                        maximum = sum(4**(x-block[0]) for x in used)
                        assert 0 < maximum*4**b <= len(used)*capacity
                        good *= 1-Q(maximum, capacity)
                    assert good >= 1-Q(p*p, 4**b)
                    assert good**4 >= Q(1, 2)
                    cases += 1
    assert multi and disjoint
    print(f"进位核验 {cases} 组，含 {multi} 组数字叠加、{disjoint} 组连续段数超过已选时刻位数。")


def interval():
    """直接检查负号槽与标记段同时延长，覆盖首段和后段两种情况。"""
    count = 0
    for r in (5, 8, 11, 17, 29):
        for t in (1, 2, r//2):
            for b in (0, 1, r//2, r):
                for width in (0, r//2, r):
                    base = {-j-2*k for j in range(r) for k in range(t)}
                    expanded = {a-u+v for a in base for u in range(width+1) for v in range(b+1)}
                    assert len(expanded) == r+2*t-2+width+b <= 4*r
                    for span in (1, 4):
                        shifted = {x-64*z for x in expanded for z in range(span+1)}
                        assert len(shifted) <= len(expanded)*(span+1)
                    count += 1
    beta = Box("1.94007", "1.94008")
    power = 1 + 3*log(2)/log(3) + beta*13/12
    assert Q("4.9944") < power.l and power.h < Q("4.9946")
    print(f"首层区间合并通过 {count} 组核验，费用指数在 4.9944 与 4.9946 之间。")


if __name__ == "__main__":
    fibers()
    carries()
    interval()
