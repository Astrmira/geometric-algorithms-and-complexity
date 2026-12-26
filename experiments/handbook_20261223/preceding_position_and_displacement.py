"""用交替转移概率的共同分母逐步核对前置位置估计。"""

from collections import Counter, defaultdict
from fractions import Fraction as Q
from math import lcm
from itertools import product
from opposite_walks_and_intersecting_strips import entropy_power


def check_one(edges, steps=6):
    neighbors = [defaultdict(list), defaultdict(list)]
    for b, c in edges:
        neighbors[0][b].append(c)
        neighbors[1][c].append(b)
    factors = [lcm(*(len(row) for row in side.values())) for side in neighbors]
    # 按各侧相对方的度数补齐同分母下的路径数，保留起点与当前位置。
    current = [Counter(edges), Counter((c, b) for b, c in edges)]
    m = max(len(side) for side in neighbors)
    d = entropy_power(Counter(c-b for b, c in edges))
    a = entropy_power(Counter(2*b-c for b, c in edges))
    gap = d*Q(m, len(edges))**len(edges)
    for j in range(1, steps+1):
        flags = current[1]
        scale = sum(flags.values())//len(edges)
        assert sum(flags.values()) == len(edges)*scale
        if j % 2 == 1:
            assert flags == Counter({(b, c): v for (c, b), v in current[0].items()})
        dist = Counter()
        for (x, y), f in flags.items():
            dist[y-x] += f
        h = entropy_power(dist)
        power_m = m**(len(edges)*scale)
        # 两边同时平方使半整数系数变成整数。
        assert h**2*a**(2*scale) <= power_m**4*gap**((5*j+6)*scale)
        assert a**(2*j)*d**2 <= m**((2*j+2)*len(edges))*gap**(2*j*j+5*j+4)
        for i in range(2):
            side = (i+j) % 2
            nxt = Counter()
            for (x, y), w in current[i].items():
                row = neighbors[side][y]
                for z in row:
                    nxt[x, z] += w*(factors[side]//len(row))
            current[i] = nxt
    # 两步时用非归一化整数权直接验证两行和共同移位的熵组合。
    f = factors[1]
    full, rows, shifts = Counter(), Counter(), Counter()
    for b, c in edges:
        for r in neighbors[1][c]:
            weight = f//len(neighbors[1][c])
            full[2*b-c, 2*r-c, c-b] += weight
            rows[2*b-c, 2*r-c] += weight
            shifts[c-r, c-b] += weight
    lhs = entropy_power(full)/entropy_power(rows)*entropy_power(shifts)**2
    assert lhs*gap**(29*f)*m**(4*len(edges)*f) >= d**(6*f)*a**(3*f)
    return steps


if __name__ == "__main__":
    cases = 0
    for x, y in [([0, 1, 2], [0, 1, 2]), ([-3, 1, 5], [0, 2, 6])]:
        candidates = list(product(x, y))
        for bits in range(1, 1 << len(candidates)):
            edges = [p for i, p in enumerate(candidates) if bits >> i & 1]
            # 较长的链用度数至多二的图，控制精确整数的位数。
            peak = max(max(Counter(p[j] for p in edges).values()) for j in [0, 1])
            cases += check_one(edges, 6 if peak <= 2 else 3)
    print("前置位置、奇数步反向和位移上下界核对通过，图与步数的组合数", cases)
    print("两步移位熵的新系数核对通过，非空图数", 2*((1 << 9)-1))
    assert Q(34, 167)-Q(23, 113) == Q(1, 18871)
    assert 2+Q(31, 68) == Q(167, 68)
    assert (2+22-Q(17, 2))/34 == Q(31, 68)
    print("维数指数 34/167 及增量核对通过")
