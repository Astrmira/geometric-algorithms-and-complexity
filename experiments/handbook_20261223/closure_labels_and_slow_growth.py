"""核验互不相交子图的替换、编号传播、局部增长与两档次数预算。"""

from collections import defaultdict
from fractions import Fraction as Q
from functools import cache
from itertools import combinations
from random import Random


def bits(mask):
    while mask:
        bit = mask & -mask
        yield bit.bit_length()-1
        mask ^= bit


def make_graph(n, edges):
    adj = [0]*(2*n)
    for k in bits(edges):
        i, j = divmod(k, n)
        adj[i] |= 1 << (n+j)
        adj[n+j] |= 1 << i
    return adj


def advance(adj, known):
    return known | sum(1 << i for i, a in enumerate(adj)
                       if (a & known).bit_count() >= 2)


def edge_count(adj, mask):
    return sum((adj[i] & mask).bit_count() for i in bits(mask))//2


def packing_solver(adj, d):
    """先找包含极小的子图，再逐个顶点决定是否使用所在子图。"""
    n = len(adj)
    choices = [[] for _ in adj]
    for mask in range(1, 1 << n):
        if mask.bit_count() < 2*d:
            continue
        if not all((adj[i] & mask).bit_count() >= d for i in bits(mask)):
            continue
        if any(s & mask == s for i in bits(mask) for s in choices[i]):
            continue
        for i in bits(mask):
            choices[i].append(mask)

    @cache
    def best(mask):
        if not mask:
            return ()
        i = next(bits(mask))
        result = best(mask ^ (1 << i))
        for s in choices[i]:
            if s & mask == s:
                other = best(mask ^ s)
                if len(other) + 1 > len(result):
                    result = other + (s,)
        return result
    return best


def check_labels(adj, d):
    full = (1 << len(adj))-1
    solve = packing_solver(adj, d)
    orig = solve(full)
    assert sum(s.bit_count() for s in orig) == sum(orig).bit_count()
    active = orig
    cases = [0, 0, 0, 0]
    for _ in range(len(adj)+1):
        after = tuple(advance(adj, s) for s in active)
        labels = [frozenset(k for k, s in enumerate(active) if s >> i & 1)
                  for i in range(len(adj))]
        stable = [all((a >> i & 1) == (b >> i & 1)
                      for a, b in zip(active, after, strict=True))
                  for i in range(len(adj))]
        groups = defaultdict(int)
        for i, label in enumerate(labels):
            groups[label] |= 1 << i
        for label, mask in groups.items():
            met = {k for k, s in enumerate(orig) if s & mask}
            assert met <= label and len(solve(mask)) <= len(met)
            cases[0] += 1
        for i, row in enumerate(adj):
            if not stable[i]:
                continue
            request = {}
            for j in bits(row):
                if labels[j] <= labels[i]:
                    continue
                code = min(labels[j]-labels[i])
                assert code not in request
                request[code] = j
                cases[1] += 1
            for x, y in combinations(request, 2):
                assert advance(adj, active[x] | active[y]) >> i & 1
                cases[2] += 1
        cases[3] += int(active != after)
        if after == active:
            return cases
        active = after
    raise AssertionError("编号传播超过顶点总数")


def check_growth(adj):
    full = (1 << len(adj))-1
    edges = edge_count(adj, full)
    total = 0
    for u in range(1, full+1):
        v = advance(adj, u)
        volume = sum(adj[i].bit_count() for i in bits(u))
        e = edge_count(adj, v)
        assert 2*e >= volume-(full ^ v).bit_count()
        if v.bit_count()**10 < len(adj)*u.bit_count()**9:
            assert v.bit_count()**20 < len(adj)**2*u.bit_count()**18
            total += 1
        assert edges >= e
    return total


def check_powers():
    # 计算两种慢方案中保留的负幂，不计固定常数及二重对数。
    assert 2*Q(121, 100)-3 == -Q(29, 50)
    assert 22-100 == -78
    assert 4*Q(9, 10)-3 == Q(3, 5)
    assert 1-20*Q(3, 5) == -11
    assert 1-3*Q(1, 10) == Q(7, 10)
    # 检验抽到至少两个不同编号的概率下界。
    for k in range(8, 2049):
        assert 2*(k-4)**(k-1)*(5*k-4) < k**k
    # 同样的方程次数下，改变最后读数不会改变乘法矩阵阶数。
    for q in (2, 5, 17):
        for r in (1, 2, 4, 12):
            size = (q+1)**r
            for depth in (0, 3, 9, 31):
                read = q << depth
                assert r*q+read <= (r+1)*read
                assert size*(r*q+read+1)*(q+1) <= (r+2)*read*(q+1)**(r+1)
    print("两类慢方案的净幂、选择概率与方程次数核验通过")


def main():
    rng = Random(1701)
    cases = [0]*4
    growth = 0
    count = 0
    for n, samples in ((3, range(512)), (4, [rng.getrandbits(16) for _ in range(150)]),
                       (5, [rng.getrandbits(25) for _ in range(125)])):
        for mask in samples:
            adj = make_graph(n, mask)
            for d in range(1, min(3, n)+1):
                for j, x in enumerate(check_labels(adj, d)):
                    cases[j] += x
                count += 1
            growth += check_growth(adj)
    assert min(cases) > 0 and growth > 0
    print("图与度数下界组合数", count)
    print("编号组、入边见证、双编号激活、非平稳轮数", *cases)
    print("未过九成幂增长门槛的非空集数", growth)
    check_powers()


if __name__ == "__main__":
    main()
