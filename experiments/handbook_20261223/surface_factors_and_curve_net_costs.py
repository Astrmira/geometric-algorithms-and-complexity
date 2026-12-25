"""检验 1543–1546 的重数分层、加权元组、曲面点块与指数。"""

from fractions import Fraction as F
from itertools import product
from math import comb


def multiplicities():
    """沿直线逐点展开两个带重数的平面，验算共用正则偏导和升阶例外。"""
    count = 0
    for r, s in product(range(1, 8), repeat=2):
        # 两平面为 z=0、z=x。沿固定方向 (1,0,3) 求导。
        def coefficients(x, z):
            row = [0]*(r+s+1)
            for i, j in product(range(r+1), range(s+1)):
                row[i+j] += (comb(r, i)*comb(s, j)*z**(r-i)
                             * (z-x)**(s-j)*3**i*2**j)
            return row

        for flag, slope in product(range(3), range(-3, 4)):
            orders = []
            for t in range(-6, 7):
                x = t if flag != 2 else 0
                z = x if flag == 1 else 0
                y = slope*t if flag != 2 else t
                row = coefficients(x, z)
                order = next(j for j, v in enumerate(row) if v)
                orders.append(order)
                assert order == (r+s if x == 0 else (r if z == 0 else s))
                assert row[order-1] == 0 and order*row[order] != 0
                assert z**r * (z-x)**s == 0 and y == int(y)
                count += 1
            assert sum(val > min(orders) for val in orders) == int(flag < 2)
    return count


def ordered_distinct(values, s):
    """从低阶到高阶累加有序相异元组的乘积质量。"""
    dp = [1]+[0]*s
    for x in values:
        for j in range(s, 0, -1):
            dp[j] += j*x*dp[j-1]
    return dp[-1]


def marked_rows():
    """在高重数点对的二次曲线表中按格计费，使用三点的唯一性。"""
    curves = list(product(range(-3, 4), range(-2, 3), range(4)))
    rows, masses = [], {}
    for a, b, c in curves:
        row = []
        for t in range(64):
            key = (t, a*t*t+b*t+c)
            masses[key] = 1+(3*t+key[1]) % 3
            row.append(key)
        rows.append(row)
    # 前两位置相同不强制同一曲线，任意三处不同横坐标才会。
    first = [row[:2] for row in rows]
    assert len({tuple(pair) for pair in first}) < len(first)
    for i, row in enumerate(rows):
        for other in rows[:i]:
            assert len(set(row).intersection(other)) <= 2
    checked = 0
    for cells in (1, 2, 4, 8):
        lists = [[] for _ in range(cells)]
        charged = []
        for row in rows:
            pieces = []
            for j in range(cells):
                vals = [masses[v] for v in row if v[0] % cells == j]
                mass = sum(vals)
                if mass >= 18:
                    tuples = ordered_distinct(vals, 3)
                    assert 8*tuples >= mass**3
                    lists[j].append(tuples)
                    pieces.append(mass)
                    checked += 1
            charged.append(sum(pieces)**3)
            assert charged[-1] <= cells**2*sum(v**3 for v in pieces)
        total = 0
        for j in range(cells):
            vals = [w for v, w in masses.items() if v[0] % cells == j]
            assert sum(lists[j]) <= ordered_distinct(vals, 3) <= sum(vals)**3
            total += sum(vals)**3
        assert sum(charged) <= 8*cells**2*total
    return checked


def bounds():
    """用分数检查分块、原子上限与反向曲线数三个指数。"""
    count = 0
    for d in range(1, 101):
        b, h, limit = 16*d*d, 16*d**4, 1024*(d+1)**6
        assert limit > max(b*b*d, b*b, b*h)
        assert 2*(limit-1) > d**4
    for s in range(2, 302):
        beta = F(3*s-2, 2*s-1)
        assert F(4, 3) <= beta < F(3, 2)
        assert 3*s-2-(2*s-2)*beta == beta
        assert 3*s-2-(2*s-2)*F(3, 2) == 1
        q = F(5, 4)+F(1, 4*s-4)
        assert -F(3, 2)*F(s-1, 2*s-1)+q*F(2*s-2, 2*s-1) == F(1, 2)
        assert q <= F(3, 2)
        count += 1
    return count


def incidence_grid():
    """固定底层图的合法曲线与指定点，复算网格关联总量。"""
    count = 0
    for n in range(2, 11):
        for d in range(1, 6):
            sites = set()
            flags = 0
            for a, b in product(range(1, n+1), range(1, n*n+1)):
                for x in range(1, n+1):
                    v = a*x+b
                    y, z = x**d+v, v**d
                    assert z == (y-x**d)**d and 1 <= v <= 2*n*n
                    sites.add((x, y, z))
                    flags += 1
            assert len(sites) <= 2*n**3 and flags == n**4
            count += 1
    return count


if __name__ == "__main__":
    if not __debug__:
        raise RuntimeError("请保留断言")
    print("奇异点升阶与正则偏导通过，位置数", multiplicities())
    print("三点重数与单格乘积质量通过，重片数", marked_rows())
    print("因子次数、弱网幂次与曲线数下界通过，重数参数数目", bounds())
    print("最高次曲面的有限关联格通过，例数", incidence_grid())
    print("有限核验不代替一般证明。")
