"""有限核验覆盖、恢复树的指定位置、两向转移、名单拼接和模一读出。"""
from collections import Counter
from fractions import Fraction as Q
from itertools import product
from math import ceil, floor
from random import Random


def mask_cost(mask, k):
    # 下标 1 为根，叶位从 k 开始。先找满子树，再补父亲的入边。
    full = {k + i for i in range(k) if mask & (1 << i)}
    for i in range(k - 1, 0, -1):
        if 2 * i in full and 2 * i + 1 in full:
            full.add(i)
    positions = full | {i // 2 for i in full if i >= 2}
    return len(positions - {1})


def fan_and_cost():
    tested = 0
    for k in (2, 4, 8, 16):
        for mask in range(1, 1 << k):
            cost = mask_cost(mask, k)
            assert k * cost >= (2 * k - 2) * mask.bit_count()
            tested += 1
    for i in range(1, 60):
        x = Q(i, 20)
        eps = min(3 - x, x) / 21
        # 两组激活的下界严格超过四步路所容许的行数。
        assert 7 - 2*x - 2*eps > 2*(5 - x) - 4
        assert 3 - x - 2*eps > 0 and x/4 > eps
    return tested


def rectangles():
    cases = 0
    for k in (2, 3):
        for xi, ti, di in product(range(1, 81), range(10), range(1, 10)):
            x, t, delta = Q(xi, 16), Q(ti, 10), Q(di, 10)
            lam = min(Q(1), x / k)
            if lam <= delta or t > lam - 3*delta/4:
                continue
            z = lam - t - delta/2
            v = x - t
            assert 0 < z < 1 and v - k*z >= k*delta/2
            u = min(v, k - k*delta/4)
            assert k*z < u < 3
            a, w = (u, u-z) if k == 3 else (u-z, u)
            assert 1 - 2*a - 3*w + 4*u == 1 - u + k*z < 1
            cases += 1
    return cases


def transfer(z, k):
    return z - min(Q(1), z/k)


def lists():
    z = Q(5)
    for k in (2, 3, 2):
        z = transfer(z, k)
    assert z == 2
    first = []
    for i in range(40):
        next_z = transfer(2*transfer(z, 3), 2)
        if z <= Q(3, 2):
            assert next_z == 2*z/3
        first.append(next_z)
        z = next_z
    assert first[:3] == [Q(5, 3), Q(11, 9), Q(22, 27)]
    assert z < Q(1, 1000000)
    # 在一个不规则小图上独立求联合名单和转移核边际。
    rows = ((0, 1, 2, 3), (1, 4, 5), (0, 4, 6), (2, 5, 6), (3, 6, 7))
    near = [[i for i, row in enumerate(rows) if p in row] for p in range(8)]
    for p, inc in enumerate(near):
        joint = Counter()
        uncoupled = Counter()
        for i in inc:
            row = rows[i]
            w = Q(1, len(inc)*len(row)**2)
            for q in row:
                for a in near[q]:
                    uncoupled[a] += w*len(row)/len(near[q])
                for r in row:
                    if len({p, q, r}) < 3:
                        continue
                    for a, b in product(near[q], near[r]):
                        joint[a, b] += w/(len(near[q])*len(near[r]))
        assert sum(uncoupled.values()) == 1
        for a in uncoupled:
            for s in range(2):
                assert sum(v for pair, v in joint.items() if pair[s] == a) <= uncoupled[a]
    return len(first)


def encode(table, word, times, alphabet):
    t = sum(x*y for x, y in zip(word, times))
    n = alphabet**3
    return [tuple(Q(floor((y*t % 1)*n), n) for y in row) for row in table]


def dist(x):
    return abs(x - round(x))


def dot(a, v):
    return sum(x*y for x, y in zip(a, v))


def torus():
    rng = Random(2257)
    alphabet, levels = 8, 3
    gap = 2**22
    # 安排实际读数的两个巨大公共项及不同正负号的短差。
    table, edges, times = [], [], []
    for i in range(levels):
        common = Q(10**70 + rng.randrange(10**8), 97)
        gap_i = (-1)**i * Q(gap**i, 103)
        a, b = (3, -5), (7, 1)
        p = (common, Q(1, 7))
        q = (Q(13, 5), dot(a, p) - 7*Q(13, 5) - gap_i)
        assert dot(a, p) - dot(b, q) == gap_i
        table.extend([p, q])
        edges.append((a, b, gap_i))
        times.append(Q(1, alphabet*abs(gap_i)))
    decoded = 0
    for word in product(range(alphabet), repeat=levels):
        code = encode(table, word, times, alphabet)
        prefix = Q(0)
        for i, (a, b, delta) in enumerate(edges):
            value = dot(a, code[2*i]) - dot(b, code[2*i+1]) - prefix*delta
            letter = min(range(alphabet), key=lambda j: dist(value - times[i]*delta*j))
            assert letter == word[i]
            prefix += times[i]*letter
            decoded += 1
    return decoded


if __name__ == "__main__":
    print("覆盖比较及指定叶位掩码通过，掩码数", fan_and_cost())
    print("两向矩形分批的参数组数", rectangles())
    print("名单联合分布与截断递推通过，轮数", lists())
    print("逐字母模一恢复次数", torus())
