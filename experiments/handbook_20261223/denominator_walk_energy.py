"""有限核对交替和的支撑、能量、互异标记路径和分母维数指数。"""

from collections import Counter, defaultdict
from fractions import Fraction as Q
from functools import lru_cache
from itertools import product
from math import factorial, prod


@lru_cache(None)
def sum_data(shifts, k):
    alternating, positive, distinct = Counter(), Counter(), Counter()
    multisets = {}
    unique = True
    for x in product(shifts, repeat=k):
        z = sum(x[::2])-sum(x[1::2])
        alternating[z] += 1
        if len(set(x)) == k:
            distinct[z] += 1
        positive[sum(x)] += 1
        key = tuple(sorted(x))
        if multisets.setdefault(sum(x), key) != key:
            unique = False
    energy = sum(q*q for q in alternating.values())
    assert energy == sum(q*q for q in positive.values())
    if unique:
        assert max(distinct.values(), default=0) <= factorial(k//2)*factorial((k+1)//2)
    return len(alternating), energy, unique


def check_graph(edges):
    # 用熵的乘积形式整数核对，比直接取标号数更强。
    p = len(edges)
    m = max(len({x for x, d in edges}), len({x+d for x, d in edges}))
    shifts = tuple(sorted({d for _, d in edges}))
    b = len(shifts)
    a = Counter(x-d for x, d in edges)
    divisor = prod(f**f for f in a.values())

    def check(r, weight, rhs):
        assert p**((r+weight)*p) <= divisor**r * rhs**p

    for k in range(2, 5):
        s, energy, unique = sum_data(shifts, k)
        check(k-1, k*k-1, m**(k*k+k-2)*b**(k*k-2)*s)
        check(1, k*k+2*k, m**(k*k+2*k+2)*b**(k*k)*energy)
        r, weight = 6-k, 40-k*k
        check(r, weight, m**(r+weight+1)*b**(weight-2*k)*energy)
        if unique:
            assert p**k <= (8*k)**k*m**(k+1)


def check_walks():
    count = 0
    for k in range(2, 6):
        # 选大于项数的进制，正和无进位。
        shifts = tuple((k+1)**i for i in range(6))
        assert sum_data(shifts, k)[2]
        for first in [0, 1]:
            graph = defaultdict(list)
            for x, d in product(range(9), shifts):
                graph[0, x].append((d, (1, x+d)))
                graph[1, x+d].append((d, (0, x)))
            # 额外构造允许大量不同排列的双向路径。
            for v in product(shifts, repeat=k):
                if len(set(v)) != k:
                    continue
                x = first, 0
                for d in v:
                    y = 1-x[0], x[1]+(-1 if x[0] else 1)*d
                    if (d, y) not in graph[x]:
                        graph[x].append((d, y))
                    if (d, x) not in graph[y]:
                        graph[y].append((d, x))
                    x = y
            assert all(len({d for d, _ in row}) == len(row) for row in graph.values())
            paths = [((first, 0), ())]
            for _ in range(k):
                paths = [(y, u+(d,)) for x, u in paths for d, y in graph[x] if d not in u]
            targets = Counter(y for y, _ in paths)
            assert len(paths) == factorial(6)//factorial(6-k)
            assert max(targets.values()) == factorial(k//2)*factorial((k+1)//2)
            for (_, y), u in paths:
                assert y == (-1 if first else 1)*(sum(u[::2])-sum(u[1::2]))
                count += 1
    return count


def check_parameters():
    exponent = Q(217, 88)
    c = Q(3, 88)
    for k, support, energy in [(2, Q(15, 11), Q(29, 11)),
                               (3, Q(73, 44), Q(191, 44)),
                               (4, Q(83, 44), Q(269, 44))]:
        r, weight = 6-k, 40-k*k
        low = 1+(k-1)*(exponent-2)-(k*k-1)*c
        high = 2-r*(exponent-2)+weight*c
        assert high == low == support
        assert 2*k-support == energy
        assert (r+weight)*exponent == 2*(r+weight+1)+Q(weight, 2)-2*k+energy
    assert Q(4, 2)/Q(19, 2) == Q(4, 19)
    assert Q(9, 2)/22 == Q(9, 44)
    for k in range(2, 101):
        a = 2+Q(4*(k+1), k*(4*k+5))
        b = 2*(2+Q(2, k)-a)
        assert (3*k+3)*a == 6*k+8+(k+2)*b/2
        if k in [3, 4]:
            assert 1/(2*a) == {3: Q(51, 236), 4: Q(21, 94)}[k]
        assert 2 < a < 2+Q(1, k)


if __name__ == "__main__":
    pairs = list(product(range(3), [-2, 0, 1, 4]))
    for bits in range(1, 1 << len(pairs)):
        check_graph([pair for i, pair in enumerate(pairs) if bits >> i & 1])
    print("均匀边熵和三组支撑、能量不等式核对通过，非空图数", 2**len(pairs)-1)
    print("双向无重复标记路径及终点重数核对通过，路径数", check_walks())
    check_parameters()
    print("临界支撑和能量的指数及第 2 至 100 项唯一和公式核对通过")
