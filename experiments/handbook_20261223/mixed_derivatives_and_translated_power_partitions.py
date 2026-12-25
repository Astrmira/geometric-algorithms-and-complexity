"""平移幂秩、非平直水平集、局部重标与相位扰动的有限复算。"""

from fractions import Fraction as F
from itertools import product
from math import comb
from random import Random


def rank_mod_prime(table, p):
    a = [[x % p for x in row] for row in table]
    r = 0
    for j in range(len(a[0])):
        t = next((k for k in range(r, len(a)) if a[k][j]), None)
        if t is None:
            continue
        a[r], a[t] = a[t], a[r]
        inv = pow(a[r][j], -1, p)
        work = [(inv*x) % p for x in a[r][j:]]
        for k in range(r+1, len(a)):
            c = a[k][j]
            if c:
                a[k][j:] = [(x-c*y) % p for x, y in zip(a[k][j:], work)]
        r += 1
    return r


def check_power_ranks():
    # 整数单形上的模素数满秩给出实秩下界，上界用二项展开。
    runs = 0
    for s in range(5):
        for m in range(1, 5):
            indices = [v for v in product(range(m+1), repeat=s+1) if sum(v) <= m]
            r = comb(s+m+1, m)
            assert len(indices) == r
            matrix = [[(u[-1]+v[-1]+sum(x*y for x, y in zip(u[:-1], v[:-1])))**m
                       for v in indices] for u in indices]
            assert rank_mod_prime(matrix, 1000003) == r
            runs += 1
    for d, e in [(1, 1), (3, 1), (4, 2), (7, 2), (8, 3),
                 (12, 3), (13, 4), (18, 4), (19, 5), (25, 5)]:
        assert comb(e+2, 2) <= d+2 < comb(e+3, 2)
        runs += 1
    return runs


def check_level_sets(rng):
    # 函数为 (u+z)^2/(1+v+w)，两边都用两个变量，混合秩为一。
    def f(u, v, z, w):
        return (u+z)**2 / (1+v+w)

    count = 0
    for _ in range(350):
        a, c = (F(rng.randint(-9, 9), 12) for _ in range(2))
        v, w = (F(rng.randint(-8, 8), 100) for _ in range(2))
        p, q = (F(rng.randint(-5, 5), 200) for _ in range(2))
        slope = a+c
        u, z = a+slope*v, c+slope*w
        assert (u+z)/(1+v+w) == (a+z)/(1+w) == (u+c)/(1+v) == slope
        for du, dz in [(F(0), F(0)), (p, q)]:
            value = (f(u+du, v, z+dz, w) - f(u+du, v, c, 0)
                     - f(a, 0, z+dz, w) + f(a, 0, c, 0))
            residual = (du+dz)**2/(1+v+w) - du**2/(1+v) - dz**2/(1+w)
            assert value == residual
            assert abs(value) <= 8*max(abs(du), abs(dz))**2
            count += 1
        # 交替重建两侧水平集的基点，不读取对方的自由变量。
        left = right = F(0)
        for j in range(6):
            left, right = u-(left+right)*v, z-(left+right)*w
            assert max(abs(left-a), abs(right-c)) <= F(4, 25)**(j+1)
            count += 1
    return count


def interpolate(values, grid, x):
    acc = F(0)
    for i, a in enumerate(grid):
        part = F(values[i])
        for j, b in enumerate(grid):
            if j != i:
                part *= (x-b)/(a-b)
        acc += part
    return acc


def check_translations(rng):
    runs = 0
    for m in range(1, 6):
        for _ in range(80):
            t = rng.randint(10, 10000)
            f, a, b, z = (rng.randint(-t, t) for _ in range(4))
            w = rng.randint(1, 4*t)
            u, v = (F(rng.randint(-3, 3), 3) for _ in range(2))
            shift1, shift2 = -a+w*u, -b+z+w*v
            assert max(abs(shift1), abs(shift2)) <= 6*t
            grid = [F(t*(2*k-m), m) for k in range(m+1)]
            weight = F(rng.choice([-1, 1])*rng.randint(1, 9), 10)
            table = [[weight*(f+i+j)**m for j in grid] for i in grid]
            value = interpolate([interpolate(row, grid, shift2) for row in table],
                                grid, shift1)/w**m
            target = F(f-a-b+z, w)+u+v
            assert value == weight*target**m
            rounded = round(shift1)+round(shift2)+f
            assert abs(rounded-w*target) <= 1
            assert abs(rounded**m-(w*target)**m) <= m*(1+abs(w*target))**(m-1)
            runs += 1
    return runs


def check_phase_noise():
    count = 0
    for k in range(1, 7):
        n = 1 << k
        h = [[1-2*((i & j).bit_count() % 2) for j in range(n)] for i in range(n)]
        for i, a in enumerate(h):
            for j, b in enumerate(h):
                assert sum(x*y for x, y in zip(a, b)) == n*(i == j)
                count += 1
    return count


def main():
    rng = Random(1564)
    print("平移秩和维数、水平集和收缩、逐对带权平移、相位正交核验数",
          check_power_ranks(), check_level_sets(rng), check_translations(rng),
          check_phase_noise())


if __name__ == "__main__":
    main()
