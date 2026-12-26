"""有限核对球壳、扇区和轻线的指数，以及两段共点筛选的格点例子。"""

from collections import defaultdict
from fractions import Fraction as Q


def shell_powers():
    # 以 x=r^d 为底。设 u=r^a，t=r^b，范围 t≥r/u。
    half = Q(1, 2)
    count = 0
    for j in range(1, 41):
        d = Q(j, 20) if j < 40 else Q(19999, 10000)
        eta = min(Q(1, 8), (2-d)/(4*d))
        beta = eta/3
        assert 0 < beta < eta/2 and d*(half+eta) < 1
        for i in range(17):
            a = Q(i, 16)
            target = (1+a)/2
            for h in range(17-i):
                b = Q(h, 16)
                shell_mass, sector_mass = (a+b)/2, 1-b
                assert shell_mass + sector_mass/2 == target
                assert shell_mass + half + eta > target
                assert 1+eta > target and 1+eta - sector_mass > 0
                # 轻线两段分别在分界处取得最弱的保证。
                cut = d*beta/4
                gain = d*beta/8
                if b >= cut:
                    assert b + sector_mass/2 >= half+gain
                else:
                    assert 1+beta-2*b/d >= 1+beta/2
                    assert b+(1+beta/2)/2 >= half+gain
                assert (1+half+gain)*Q(2, 3) - 1 == d*beta/12
                count += 1
    print("有理数核对球壳及分段质量指数，组合数", count)


def grid(m):
    # 真实直线格只测间距、冲突及两段度数，不模拟严格凹性或历史假设。
    # 点 (i/m,j/m²) 与斜率 k/m 的直线相交，截距分子为 j-ki。
    assert m % 12 == 0
    rows = defaultdict(list)
    kept = defaultdict(list)
    pencil_conflicts = 0
    for i in range(m):
        for j in range(m*m, 2*m*m):
            for k in range(m):
                row = k, j-k*i
                rows[row].append(i)
                if (i-k) % 6 == 0:
                    kept[row].append(i)
            ks = [k for k in range(m) if (i-k) % 6 == 0]
            assert sum(k < m//2 for k in ks) == len(ks)//2 == m//12
            assert all(v-u > 4 for u, v in zip(ks, ks[1:]))
            pencil_conflicts += sum(min(4, m-1-k) for k in range(m))
    assert sum(map(len, rows.values())) == m**4
    assert sum(map(len, kept.values())) == m**4//6
    for xs in kept.values():
        assert all(v-u > 4 for u, v in zip(xs, xs[1:]))
    row_conflicts = sum(1 for xs in rows.values() for j, u in enumerate(xs)
                        for v in xs[j+1:j+5] if v-u <= 4)
    assert row_conflicts + pencil_conflicts <= 8*m**4
    # 相邻斜率格和截距格内的行数，以及逐点带与斜率窗口的交。
    bins = defaultdict(int)
    for k, intercept in rows:
        bins[k, intercept//m] += 1
    assert max(bins.values()) <= m
    tests = 0
    for i in range(0, m, 3):
        for j in range(m*m, 2*m*m, m):
            for k0 in range(0, m, 6):
                for h in (1, 2, m//4, m):
                    size = sum((k, j-k*i+t) in rows
                               for k in range(max(0, k0-h), min(m, k0+h+1))
                               for t in range(-m, m+1))
                    assert 0 < size <= 9*m*h
                    tests += 1
    print("格点参数", m, "保留旗数", m**4//6, "每点每段度数", m//12,
          "原冲突对数", row_conflicts+pencil_conflicts, "扇区数", tests)


if __name__ == "__main__":
    shell_powers()
    for degree in (12, 24):
        grid(degree)
