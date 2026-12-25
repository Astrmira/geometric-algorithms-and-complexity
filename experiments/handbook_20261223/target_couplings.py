"""核对位逆序例子的层权、指定终点差距以及双终点运输对偶。"""

from fractions import Fraction
from itertools import permutations, product
from random import Random


def reverse_bits(a, d):
    return int(format(a, f"0{d}b")[::-1], 2)


def reverse_table():
    cells = edges = points = 0
    for d in range(6, 11):
        n = 1 << d
        y = [reverse_bits(i, d) for i in range(n)]
        total = [0] * (n * n)
        for length in range(2, d // 2 + 1):
            # 本轮取满端点乘积，权重先按该层单位计数。
            grid = [0] * ((n + 1) ** 2)
            seen = set()
            width = n + 1
            for pos in range(d - length + 1):
                mask = ((1 << length) - 1) << pos
                ends = ((1 << (length - 1)) + 1) << pos
                for a in range(n):
                    if a & mask:
                        continue
                    cells += 1
                    inside = [a + (j << (pos + 1)) for j in range(1 << (length - 2))]
                    for i, low in product(inside, repeat=2):
                        j = low + ends
                        assert i < j and y[i] < y[j]
                        assert (i, j) not in seen
                        seen.add((i, j))
                        grid[i * width + y[i]] += 1
                        grid[(j + 1) * width + y[i]] -= 1
                        grid[i * width + y[j] + 1] -= 1
                        grid[(j + 1) * width + y[j] + 1] += 1
            count = d - length + 1
            assert len(seen) * 16 == count * n * (1 << length)
            edges += len(seen)
            for i in range(n):
                h = 0
                for j in range(n):
                    k = i * width + j
                    h += grid[k]
                    grid[k] = h + (grid[k - width] if i else 0)
                    assert 0 <= grid[k] <= count * 4 ** (length - 2)
                    index = i * n + j
                    total[index] += grid[k] << (d - length)
                    assert 8 * total[index] <= d * (1 << (length + d))
            points += n * n
    print("位逆序各层的格数、边数、逐点覆盖权", cells, edges, points)


def extreme_prices():
    counts = selected = 0
    for d in range(16, 149):
        u = "11" + ("10" * d)[:d - 2]
        for length in range(5, d // 2 + 1, 2):
            valid = 0
            for start in range(2, d - length + 1):
                bit = u[start:start + length]
                if bit[:2] != "10" or bit[-2:] != "01":
                    continue
                valid += 1
                left = "0" + "1" * (length - 2) + "0"
                right = "11" + "0" * (length - 4) + "11"
                assert left < bit < right and left[::-1] < bit[::-1] < right[::-1]
            assert valid * 8 >= d
            gain = Fraction(valid * (1 << (length - 5)), d)
            assert gain * 256 >= 1 << length
            counts += 1
            selected += valid
    print("指定极值终点的参数组合、二进制段", counts, selected)


def meet(p, q):
    return min(p[0], q[0]), min(p[1], q[1])


def below(p, q):
    return p[0] <= q[0] and p[1] <= q[1]


def dual(cost):
    """由最优排列的差分约束生成整势，返回对称势的两倍。"""
    n = len(cost)
    value, perm = max((sum(cost[i][v] for i, v in enumerate(seq)), seq)
                      for seq in permutations(range(n)))
    right = [0] * n
    for _ in range(n):
        for i in range(n):
            j = perm[i]
            for k in range(n):
                right[k] = max(right[k], right[j] + cost[i][k] - cost[i][j])
    price = [cost[i][perm[i]] - right[perm[i]] + right[i] for i in range(n)]
    assert min(price) >= 0 and sum(price) == value
    assert all(price[i] + price[j] >= 2 * cost[i][j] for i in range(n) for j in range(n))
    return value, price


def coupling():
    rng = Random(1476)
    samples = visits = families = 0
    for n in range(1, 7):
        for seq in permutations(range(n)):
            targets = list(enumerate(seq))
            selected = [(a, z, rng.randrange(1, 8)) for z in targets
                        for a in product(range(z[0] + 1), range(z[1] + 1))
                        if rng.randrange(4) == 0]
            cost = [[sum(w for p, t, w in selected if below(p, meet(z, y)) and below(meet(z, y), t))
                     for y in targets] for z in targets]
            value, price = dual(cost)
            assert value >= sum(cost[i][i] for i in range(n))
            for x, y in product(range(n), repeat=2):
                active = [(t, w) for p, t, w in selected if below(p, (x, y)) and below((x, y), t)]
                if not active:
                    continue
                tx = min(t for t, w in active)
                ty = min((t for t, w in active), key=lambda t: t[1])
                assert 2 * sum(w for t, w in active) <= price[tx[0]] + price[ty[0]]
                families += 1
            visits += n * n
            samples += 1
    print("六阶以内排列、最小值配对费用、相交子族对偶不等式", samples, visits, families)


if __name__ == "__main__":
    reverse_table()
    extreme_prices()
    coupling()
