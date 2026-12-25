"""用有理数复核第 1480 篇。以幂表示对数质量，避免浮点计算。"""
from fractions import Fraction as F
from itertools import combinations, permutations
from math import prod


def grid(order, s):
    n = len(order)
    base = 1+s
    points = list(enumerate(order, 1))
    # 各元为 exp(质量 / k)，其中 k = 1 / ln(1+s)。
    z = [[F(1)]*(n+1) for _ in range(n+1)]
    marks = {}
    tests = regions = 0
    for x in range(1, n+1):
        for y in range(1, n+1):
            inside = [(i, j) for i, j in points if i <= x and j <= y]
            z[x][y] = F(1)+sum(s*z[i-1][j-1] for i, j in inside)
            brute = sum(
                s**size for size in range(len(inside)+1)
                for chain in combinations(inside, size)
                if all(u[1] < v[1] for u, v in zip(chain, chain[1:]))
            )
            assert z[x][y] == brute
            val = z[x-1][y]*z[x][y-1]/(z[x-1][y-1]*z[x][y])
            if (x, y) in points:
                val *= base
            assert val >= 1
            if val > 1:
                assert order[x-1] < y and order.index(y)+1 < x
            marks[x, y] = val
            for i, j in inside:
                count = sum(a >= i and b >= j for a, b in inside)
                total = prod((v for (a, b), v in marks.items() if i <= a <= x and j <= b <= y), start=F(1))
                left = z[i-1][y]
                bottom = z[x][j-1]
                start = z[i-1][j-1]
                assert total*base**count == base**(2*count)*left*bottom/(start*z[x][y])
                # exp(1/4)<4/3。此处放宽阈值后直接检测两轴之一增长。
                if total*base**count < F(4, 3):
                    assert max(left, bottom)*4 >= z[x][y]
                    assert min(left, bottom)*3 <= 16*start
                regions += 1
            tests += 1
    for i in range(1, n+1):
        r = prod(marks[i, j] for j in range(1, n+1))
        c = prod(marks[j, i] for j in range(1, n+1))
        assert 1 <= r <= base and r == base*z[i-1][n]/z[i][n]
        assert 1 <= c <= base and c == base*z[n][i-1]/z[n][i]
    return tests, regions


def alternating():
    cases = 0
    # 用 s=1/k0 的有理版本，k=1/ln(1+1/k0)。每组低点之间的增长至少二倍。
    for k0 in range(1, 21):
        b = F(k0+1, k0)
        for m in (1, 3, 5, 10, 17, 48):
            w = [(b-1)*b**(i*k0) for i in range(m)]
            low = b**(k0*m)
            total = low+sum(w)
            for i in range(m):
                d = b**(i*k0)
                a = d+sum(w[:i])
                c = low+sum(w[i+1:])
                mass = b*a*c/(total*d)
                assert a <= b*d and 1 <= mass <= b*b
                cases += 1
    return cases


def main():
    calls = cells = regions = 0
    for n in range(1, 7):
        for order in permutations(range(1, n+1)):
            for s in (F(1), F(1, 9), F(1, 32)):
                a, b = grid(order, s)
                calls += 1
                cells += a
                regions += b
    print("链生成函数表、网格混合差分、角点矩形、交错反链高点", calls, cells, regions, alternating())


if __name__ == "__main__":
    main()
