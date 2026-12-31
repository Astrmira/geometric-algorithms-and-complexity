"""核验小行族计数、两面旗确定十步和分段的掩码费用。"""
from collections import Counter
from fractions import Fraction as Q
from itertools import product
from math import ceil
from random import Random


def paths():
    rng = Random(2279)
    trials = 0
    for _ in range(8):
        rows = []
        for i in range(140):
            row = set(rng.sample(range(17), 3))
            if all(len(row & other) < 2 for other in rows):
                rows.append(row)
            if len(rows) == 12:
                break
        adj = [[] for _ in range(17+len(rows))]
        for i, row in enumerate(rows, 17):
            adj[i] = list(row)
            for v in row:
                adj[v].append(i)
        count4 = Counter()
        split = Counter()
        deg = Counter(v for row in rows for v in row)
        for start in range(len(adj)):
            cur = [(start,)]
            for t in range(1, 11 if start >= 17 else 5):
                cur = [z+(v,) for z in cur for v in adj[z[-1]]
                       if len(z) < 2 or v != z[-2]]
                if t == 4:
                    count4.update((start, z[-1]) for z in cur)
            if start >= 17:
                for z in cur:
                    assert deg[z[5]] >= 2 and deg[z[9]] >= 2
                    split[start, z[4], z[5], z[9], z[10]] += 1
                    trials += 1
        for (r, a, b, c, d), n in split.items():
            assert n <= count4[r, a]*count4[b, c]
        assert sum(min(1, v-1) for v in deg.values()) <= sum(v-1 for v in deg.values())
    return trials


def costs(x, n):
    ell = min(x, (1+x)/3)
    peak = 1-x+ell
    two = [Q()]
    b2 = Q()
    for h in range(1, n+1):
        two.append((h//2)*x+(h%2)*ell)
        z = 1-x+two[-1]-two[-2]
        d = 2**h-1
        b2 = max(b2, (two[h]-2*z/5)/d, (two[h]-2*(z-peak/3)/5)/(4*d))
    assert b2 <= max(x/5, (3*x-1)/5)
    five = [Q()]
    for h in range(1, n+1):
        v = min(five[h-i] + w for i, w in ((1, ell), (2, x), (5, 2*x+b2)) if i <= h)
        assert 0 <= v-five[-1] <= ell
        assert v <= two[h]
        if x <= Q(1, 3):
            assert (2*x/5)*h <= v <= (2*x+b2)*(h+2)/5
        five.append(v)
    return two, five, b2


def check_dp(x, d, n, loss, height_weight):
    # 同一深度下，记录每个状态中缺额扣掉逐叶费用后的最大值。
    # 满子树只有一个状态。其他状态区分连续长度和剩余指数。
    empty, full = (0, Q()), (-1, 3-x)
    states = {empty: Q(), full: 2-loss}
    checks = 0
    for j in range(1, n+1):
        nxt = {}
        for (left, a), (right, b) in product(states.items(), repeat=2):
            z = max(left[1], right[1])
            if left == full and right == full:
                out, charge = full, Q(2)
            elif left == full or right == full:
                prev = right if left == full else left
                h = prev[0]+1
                charge = 2-d[h]+d[h-1]
                out = (h, 3-x-charge)
            else:
                charge = 2*z/3
                out = (0, z/3)
            total = a+b-charge
            if out != full:
                assert total <= height_weight(j)*out[1], (x, out, j, total)
            if out not in nxt or nxt[out] < total:
                nxt[out] = total
            checks += 1
        states = nxt
    return checks


def run():
    checked = 0
    sharp = 0
    for i in range(101):
        x = Q(i, 100)
        two, five, b2 = costs(x, 128)
        if i in (0, 10, 30, 50, 70, 100):
            checked += check_dp(x, two, 9, b2, lambda j: Q(2, 5))
            checked += check_dp(x, five, 9, b2, lambda j: Q(2, 5))
        if x in (Q(1), Q(1, 2)):
            assert b2 == max(x/5, (3*x-1)/5)
        if 0 < x <= Q(1, 3):
            h = ceil(1/x+1)
            z = 1-x+five[h]-five[h-1]
            assert five[h]-2*z/5 >= 2*x/5
            sharp += 1
    for denominator in (3, 4, 5, 8, 12, 16):
        x = Q(1, denominator)
        two, five, b2 = costs(x, 128)
        speed = (2*x+b2)/5
        # 取正文中经化简的有理上界。
        checked += check_dp(x, five, 2*denominator+5, 15*x/2**denominator,
                            lambda j: min(Q(2, 5), speed*(j+2)/(1-x)))
    return checked, sharp


if __name__ == "__main__":
    print("按两面重复旗分组的十步路径数", paths())
    checks, sharp = run()
    print("两种分段算法的状态合并核验数", checks)
    print("过渡高度处只漏一片叶的核验组数", sharp)
