"""逐项检查三元组覆盖的两个全局计数和局部延拓条件。"""

from itertools import product
from math import comb
from fractions import Fraction as Q
from collections import Counter


def verify_cycles():
    totals = []
    for size in (4, 6, 8):
        by_weight = Counter()
        minima = set()
        for state in product((0, 1), repeat=2 * size):
            types = [state[i] + state[(i + 1) % size] + state[size + i] for i in range(size)]
            if min(types) == 0:
                continue
            by_weight[sum(state)] += 1
            if sum(state) == size // 2:
                minima.add(state)
        assert min(by_weight) == size // 2
        assert minima == {tuple((i + b) % 2 for i in range(size)) + (0,) * size for b in range(2)}
        totals.append(sum(by_weight.values()))
    assert totals == [161, 2041, 25889]
    print("长度为四、六、八的循环覆盖赋值数", *totals)


def arm_profiles(old):
    profiles = set()
    for state in product((0, 1), repeat=8):
        w, x, i, j, l, m, u, v = state
        types = (w+i+j, x+l+m, old+w+u, w+x+v)
        if min(types) > 0 and sum(state) == 2:
            profiles.add((x, types.count(2), types.count(3)))
    return profiles


def local_profile(bits):
    results = set()
    for arms in product(*(arm_profiles(b) for b in bits)):
        a, b, c = (r[0] for r in arms)
        for u in range(2):
            for v, l, m, i, j in product((0, 1), repeat=5):
                if v+l+m+i+j != 1:
                    continue
                types = (a+b+u, u+c+v, (1-u)+(1-u)+v, v+l+m, v+i+j)
                if min(types) == 0:
                    continue
                r = types.count(2) + sum(x[1] for x in arms)
                t = types.count(3) + sum(x[2] for x in arms)
                results.add((r, r + 2*t))
    best = (int(sum(bits) % 2 == 0), 1 + sum(bits))
    assert best in results
    assert all(a >= best[0] and b >= best[1] for a, b in results)
    return results


def verify_costs():
    table = {bits: local_profile(bits) for bits in product((0, 1), repeat=3)}
    for n, edges in [(4, [tuple(j for j in range(4) if j != i) for i in range(4)]),
                     (7, [tuple((i+j) % 7 for j in (0, 1, 3)) for i in range(7)])]:
        assert len(edges) == n and all(sum(i in row for row in edges) == 3 for i in range(n))
        profile = set()
        direct = set()
        states = 0
        for x in product((0, 1), repeat=n):
            costs = {(0, 0)}
            for row in edges:
                values = table[tuple(x[i] for i in row)]
                costs = {(a+c, b+d) for a, b in costs for c, d in values}
            states += len(costs)
            parity = sum(sum(1-x[i] for i in row) % 2 for row in edges)
            assert (parity, 3 * sum(x) + n) in costs
            assert all(a >= parity and b >= 3 * sum(x) + n for a, b in costs)
            profile.update(costs)
            direct.add((parity, n - sum(x)))
        for w, t in product(range(n+1), repeat=2):
            assert (any(a <= t and b >= w for a, b in direct) ==
                    any(a <= t and b <= 3*(n-w) + n for a, b in profile))
        print("顶点数、标号赋值数、可达计数状态数、全部预算对数", n, 2**n, states, (n+1)**2)


def verify_probabilities():
    p = Q(13, 25)
    q = 1-p
    f = [1 - (-q/p)**j for j in range(4)]
    assert all(q*f[j] + p*f[j+1] == 1 for j in range(3))
    assert [comb(3, j)*p**j*q**(3-j)*f[j] for j in range(4)] == [Q(i, 625) for i in (0, 432, 36, 157)]
    print("四类极限比例及三种固定端点的条件均值均已核对")


if __name__ == "__main__":
    verify_cycles()
    verify_costs()
    verify_probabilities()
