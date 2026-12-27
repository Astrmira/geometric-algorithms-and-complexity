"""精确复算插值概率、退化根的保留规则与回到早期表的次数。"""

from collections import defaultdict
from fractions import Fraction as Q
from itertools import combinations, permutations, product
from math import ceil, comb


def check_exponents():
    """计入不同目标共享同一输入对时的项。"""
    for r in range(10, 81):
        d = 2**r + 8*r - 4
        size = d + 2
        gap = size - 2**r
        assert Q(gap, d) <= Q(78, 1100)
        assert Q(5, 2) + Q(1, 2*d) - Q(4*gap, d) > Q(11, 5)
        for i in range(r):
            k, loss = 2**i, 2*i + 1
            marginal = k - size
            joint = 2*marginal + loss
            nxt = size + 2*marginal
            assert nxt == 2*k - size
            same = [size + 1 + marginal + joint, 2*size + 2*joint]
            assert max(same) < nxt
            different = [2 + 2*marginal, size + 1 + marginal + joint, 2*k + 2 + joint]
            assert max(different) == 2*nxt + loss + 2
    return sum(range(10, 81))


def weighted_check():
    """在三阶仿射平面删除部分插值方向，精确遍历两份初次报告。"""
    vertices = list(range(9))
    coords = list(product(range(3), repeat=2))
    rows = [tr for tr in combinations(vertices, 3)
            if all(sum(coords[x][j] for x in tr) % 3 == 0 for j in range(2))]
    assert len(rows) == 12
    witnesses = defaultdict(set)
    seed = {}
    for row in rows:
        for u, v, x in permutations(row):
            assert (u, v) not in seed
            if (2*u + v + 3*x) % 7:
                witnesses[x].add((u, v))
                seed[u, v] = frozenset(row)
            else:
                seed[u, v] = frozenset([u, v])
    assert len(seed) == 72
    trials = defaultdict(Q)
    for first, second in product(seed.values(), repeat=2):
        z = frozenset(x for x in vertices
                      if any(u in first and v in second for u, v in witnesses[x]))
        trials[z] += Q(1, len(seed)**2)
    assert sum(trials.values()) == 1
    expected = sum(len(z)*p for z, p in trials.items())
    k = ceil(expected)
    new = defaultdict(Q)
    for z, p in trials.items():
        w = max(1, Q(len(z), k))
        h = min(len(z), k)
        for subset in combinations(z, h):
            new[frozenset(subset)] += p*w/comb(len(z), h)
    norm = sum(new.values())
    assert 1 < norm <= 2 and max(map(len, new)) == k
    for size in (1, 2):
        for pair in combinations(vertices, size):
            before = sum(p for z, p in trials.items() if z.issuperset(pair))
            after = sum(p for z, p in new.items() if z.issuperset(pair))/norm
            assert after <= before
            if size == 1:
                assert before/2 <= after == before/norm
    return len(trials), k, norm


def specialization():
    """两个输入均取零或一。零分支上整个目标方程消失。"""
    # 在四种输入上消去 U=u(vY-3)，保留最低非零辅助次数。
    coeff = {(0, 0): 1}
    for u, v in product((0, 1), repeat=2):
        out = defaultdict(int)
        for (s, y), c in coeff.items():
            out[s+1, y] += c
            out[s, y+1] += c*u*v
            out[s, y] -= 3*c*u
        coeff = {j: c for j, c in out.items() if c}
    low = min(s for s, y in coeff)
    poly = {y: c for (s, y), c in coeff.items() if s == low}
    assert low == 2 and poly == {0: 9, 1: -3}
    assert sum(c*3**i for i, c in poly.items()) == 0
    for d in range(2, 101):
        n = 1000*d**5
        assert d**3 * (3*n*d + 1)**2 < (n+1)**3
    return low, tuple(sorted(poly.items()))


if __name__ == "__main__":
    print("核对各层概率指数的次数", check_exponents())
    print("候选报告数、截取上限与重新配权的归一因子", *weighted_check())
    print("保留的最低辅助次数及一元式的各项", *specialization())
