"""1011–1018 的短圈、平均迹数、不等概率独立抽取和两表传递。"""
from fractions import Fraction as F
from itertools import combinations
from math import comb
from random import Random


def rank(rows):
    """在二元域做列基消去。"""
    basis = {}
    for row in rows:
        while row:
            i = row.bit_length()
            if i not in basis:
                basis[i] = row
                break
            row ^= basis[i]
    return len(basis)


def bitmasses(probabilities):
    n = len(probabilities)
    weights = {0: F(1)}
    for i, q in enumerate(probabilities):
        weights = {w | (b << i): mass * z
                   for w, mass in weights.items()
                   for b, z in enumerate((1-q, q)) if z}
    assert sum(weights.values()) == 1 and all(0 <= w < 1 << n for w in weights)
    return weights


def test_ghost():
    rng = Random(1013)
    checked = 0
    samples = 0
    for rep in range(64):
        n = 4 + (rep % 3)
        qs = [F((i+rep) % 5, 4) if rep % 2 == 0 else F(1+(i+rep) % 5, 6)
              for i in range(n)]
        law = bitmasses(qs)
        d = rng.randrange(1, n+1)
        rows = [rng.randrange(1 << n) for _ in range(d)]
        offset = rng.randrange(1 << n)
        family = {offset}
        for row in rows:
            family |= {x ^ row for x in family}
        family = {x for x in sorted(family) if rng.randrange(4) or x == offset}
        diffs = {x ^ y for x in family for y in family}
        traces = {v: len({x & v for x in family}) for v in range(1 << n)}
        rs = {v: rank([x & v for x in rows]) for v in law}
        mean_rank = sum(rs[v]*mass for v, mass in law.items())
        for j in range(1, n+1):
            assert sum(comb(rs[v], j)*mass for v, mass in law.items()) <= mean_rank**j
        for v in law:
            assert traces[v] <= 2**rs[v]
            # 逐列贪心选主列，各迹在主列上仍相异。
            piv = 0
            for i in range(n):
                y = piv | (v & (1 << i))
                if rank([x & y for x in rows]) > piv.bit_count():
                    piv = y
            assert piv.bit_count() == rs[v] and traces[piv] == traces[v]
        conditional = {}
        for w, pw in law.items():
            unseen = [d for d in diffs if not w & d]
            for z, pz in law.items():
                u = z | w
                assert traces[u] <= traces[w]*traces[z]
                peak = max((z & d).bit_count() for d in unseen)
                mass, moment = conditional.get(u, (0, 0))
                conditional[u] = (mass + pw*pz, moment + pw*pz*(2**peak))
                samples += 1
        for u, (mass, moment) in conditional.items():
            count = len({x & u for x in diffs})
            # 给定并集的命中数矩。空迹已包含在差分表中。
            assert moment <= mass*count and count <= traces[u]**2
            checked += 1
    return checked, samples


def test_walk():
    # 将相交图按一个非零二元记录提升到两层。求最短奇闭步并核对循环距离。
    rng = Random(1011)
    tested, pairs = 0, 0
    for rep in range(120):
        n = 5 + rep % 23
        graph = [{} for _ in range(n)]
        for i in range(n):
            j = (i+1) % n
            graph[i][j] = graph[j][i] = int(j == 0)
        for i, j in combinations(range(n), 2):
            if j not in graph[i] and rng.randrange(1+n) < rep % 4:
                graph[i][j] = graph[j][i] = rng.randrange(2)
        dist = []
        best = None
        for root in range(n):
            queue, routes = [(root, 0)], {(root, 0): (root,)}
            for x, parity in queue:
                for y, bit in graph[x].items():
                    key = (y, bit ^ parity)
                    if key not in routes:
                        routes[key] = routes[(x, parity)] + (y,)
                        queue.append(key)
            dist.append([min(len(routes[v, p]) for p in (0, 1))-1 for v in range(n)])
            cycle = routes[root, 1][:-1]
            if best is None or len(cycle) < len(best):
                best = cycle
        for i, j in combinations(range(len(best)), 2):
            assert min(j-i, len(best)+i-j) <= 1 + dist[best[i]][best[j]]
            pairs += 1
        balls = [{x for x in range(n) if dist[v][x] <= 2} for v in best]
        for i in range(n):
            assert sum(i in b for b in balls) <= 11
            if any(dist[v][i] <= 1 for v in best):
                assert all(any(i in b and j in b for b in balls) for j in graph[i])
        tested += 1
    return tested, pairs


def test_law():
    count = 0
    for n in range(4, 95):
        for r in range(2, n//2+1):
            p = F(r, n)
            p0 = p/2
            f = (1-p0)/(2*(1-p))
            t = f/(2-f)
            b = (1-p)*p/2
            # 大表取值为 A、B、G、表外，小表列次序相同。
            joint = ((p/2, 0, 0, p/2), (0, b*f, b*(1-f)*t, b*(1-f)*(1-t)),
                     (0, 0, b*t, b*(1-t)), (0, 0, 0, (1-p)**2))
            assert all(x >= 0 for row in joint for x in row)
            marg = [sum(col) for col in zip(*joint)]
            assert marg == [p0, (1-p0)*p0/2, (1-p0)*p0/2, (1-p0)**2]
            assert joint[1][2]/marg[2] == (1-f)/(2-f) >= F(1, 5)
            for j in (2, 3):
                q = (joint[0][j]+joint[1][j])/marg[j]
                mu = p + 1 - joint[3][j]/marg[j]
                assert mu <= 10*q and mu+q <= 16*(p0+(j == 2))
            count += 1
    return count


def main():
    walks, distances = test_walk()
    conditional, samples = test_ghost()
    rates = test_law()
    print(f"核对 {walks} 张二层图的最短奇闭步、{distances} 对循环位置及半径二的覆盖。")
    print(f"核对 {samples} 对独立限制和 {conditional} 个并集条件下的差分矩，含主列与秩的阶乘矩。")
    print(f"核对 {rates} 组整数抽取参数的两表边缘律及条件权。")


if __name__ == "__main__":
    main()
