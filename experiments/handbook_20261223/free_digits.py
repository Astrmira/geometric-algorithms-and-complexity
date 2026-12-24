"""逐线自由位、整点提升、尾数隔离和法向标记的有限复算。"""

from collections import Counter, defaultdict
from fractions import Fraction
from itertools import combinations, product
from math import comb


def check_clock(positions, moving):
    # 把各普通坐标除以自己的正速度，再与时钟同乘公共分母。
    size = len(positions)
    bound = positions[-1]
    grid = 4**bound
    units = tuple(4**(bound-u) for u in positions)
    labels = {sum(x*y for x, y in zip(bits, units)): bits
              for bits in product(range(2), repeat=size)}
    assert len(labels) == 2**size
    lines = defaultdict(list)
    counts, checked = Counter(), Counter()
    for entry in product(labels, repeat=moving+1):
        key = tuple(x-entry[0] for x in entry[1:])
        lines[key].append(entry[0])
        free = tuple(j for j in range(size)
                     if len({labels[x][j] for x in entry}) == 1)
        counts[len(free)] += 1
    for width in range(size+1):
        assert counts[width] == comb(size, width)*2**width*(2**(moving+1)-2)**(size-width)
    for key, clocks in lines.items():
        start = min(clocks)
        initial = [start]+[start+x for x in key]
        free = tuple(j for j in range(size)
                     if len({labels[x][j] for x in initial}) == 1)
        expected = {start+sum(units[j] for j in chosen)
                    for count in range(len(free)+1) for chosen in combinations(free, count)}
        assert set(clocks) == expected
        checked["原线"] += 1
        for p in range(1, len(free)+1):
            prefix, suffix = free[:p], free[p:]
            speed = 4**positions[prefix[-1]]
            spacing = grid//speed
            # 独立求出直线与整数高度相容的全部标号。
            residues = defaultdict(set)
            for clock in clocks:
                residues[clock % spacing].add(clock)
            assert len(residues) == 2**len(suffix)
            active = {sum(u*units[i] for u, i in zip(word, prefix))
                      for word in product(range(2), repeat=p)}
            assert len(active) == 2**p
            assert all(value % spacing == 0 for value in active)
            for bucket in residues.values():
                anchor = min(bucket)
                assert {anchor+x for x in active} == bucket
                assert 3*(anchor-start) <= spacing
                assert max(active)//spacing < grid
                # 整数起点的不同取值只会给出不同截距，检验端点和中间值。
                for height in (0, grid//2, grid-1):
                    intercept = height*spacing-anchor
                    lifted = {(x, (intercept+x)//spacing) for x in clocks
                              if (intercept+x) % spacing == 0
                              and 0 <= (intercept+x)//spacing < 2*grid}
                    assert lifted == {(anchor+x, height+x//spacing) for x in active}
                    checked["提升"] += 1
            times = sorted(active)
            for j, unit in enumerate(units):
                # 闭区间最大容量可让左端点恰好是一个时刻。
                covered = max(sum(x <= y <= x+2*unit for y in times) for x in times)
                in_prefix = sum(i <= j for i in prefix)
                assert covered <= 3*2**(p-in_prefix)
                checked["窗口"] += 1
            if suffix:
                # 不加末坐标，两个不同尾数仍在同一条原线上。
                assert len(residues) >= 2 and len(clocks) > 2**p
                checked["确需分离"] += 1
    return checked


def check_height():
    tested = 0
    for a, b, c, z, t in product((1, 2, 4, 9), repeat=5):
        s = a+b+c
        w = Fraction(a*a-b*b-c*c, t)
        q1, q2 = -t*z, -(a-b-c)*z
        assert s*q2-w*q1 == 2*b*c*z
        slope = w/s
        normal = q2-slope*q1
        assert normal > 0
        for j in (2, 3):
            clock = (0, 1, 4**j, 4**j+1)
            for distances in combinations(clock, 3):
                # 取非平凡有理重心及不在时刻表上的展开中心。
                offsets = [Fraction(3*r-1, 3*4**(j+1)) for r in distances]
                weights = (Fraction(1, 7), Fraction(2, 7), Fraction(4, 7))
                u = sum(h*(s*x+q1*x*x) for x, h in zip(offsets, weights))
                v = sum(h*(w*x+q2*x*x) for x, h in zip(offsets, weights))
                radius2 = (v-slope*u)/normal
                assert radius2 == sum(h*x*x for x, h in zip(offsets, weights))
                assert min(x*x for x in offsets) <= radius2 <= 1
                tested += 1
    return tested


def check_counts():
    # 只检查整数递推、取整、余量和有效前缀。大参数不显式生成点集。
    initial, scale, denominator = 2**512, 2**128, 2**100
    for exponent in (2048, 4096, 8192, 16000, 33000, 65000):
        x = 2**exponent
        target = 2**(exponent//2)*exponent**3
        factors, volumes, total = [], [1], 1
        while total < target:
            step = len(factors)+1
            n = max(256, min(initial*total//(scale*(step+1)**2),
                             (target+total-1)//total))
            total *= n
            factors.append(n)
            volumes.append(total)
        k = len(factors)+1
        assert target <= total < 256*target
        last = 1
        while (last+1)**3 <= 2**k:
            last += 1
        div = initial*total*last
        n = (scale*x+div-1)//div
        factors.append(n)
        volumes.append(total*n)
        assert n > last**2
        assert scale*x <= initial*volumes[-1]*last <= 2*scale*x
        count, loss, previous = initial, Fraction(), 0
        for j, n in enumerate(factors, 1):
            assert 256 <= n <= initial*volumes[j-1]//(scale*(j+1)**2)
            previous += n
            assert previous*scale <= count
            assert count >= initial*2**(j-1)
            assert 4*denominator*(1024+8*previous) <= count
            loss += Fraction(4*denominator, count)
            if j == k:
                count += initial*((volumes[j]+last*last-1)//(last*last))*last**3
            else:
                count += initial*((volumes[j]+(j+1)**2-1)//(j+1)**2)
        assert count >= 24*denominator*x
        assert loss+Fraction(4*denominator, count) <= Fraction(1, 4)
        print(f"对数参数 {exponent}，层数 {k}，末层每轴选 {last} 种平移，前缀余量通过。")


def main():
    if not __debug__:
        raise RuntimeError("请保留断言")
    checks = Counter()
    for positions in ((1, 2, 3, 4), (1, 3, 4, 6), (2, 3, 5, 6), (1, 2, 4, 7, 9)):
        for moving in (1, 2):
            checks.update(check_clock(positions, moving))
    print(f"原线 {checks['原线']} 条，提升后完整点迹 {checks['提升']} 组，"
          f"窗口 {checks['窗口']} 组，需分离尾数 {checks['确需分离']} 组。")
    print(f"二次法向与有理凸组合 {check_height()} 组。")
    check_counts()
    print("通过。有限核验不替代一般的自由位引理、删重和几何证明。")


if __name__ == "__main__":
    main()
