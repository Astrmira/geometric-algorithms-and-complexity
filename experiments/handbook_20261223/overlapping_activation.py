"""核验重叠子图中独立编号的传播、按输出移除、预算和格点例。"""

from fractions import Fraction as Q
from itertools import combinations
from random import Random

from closure_labels_and_slow_growth import advance, bits, edge_count, make_graph
from ordered_cores_and_label_growth import peel, spread
from small_dense_sets_and_local_rank import subsets


def start_lists(adj, d, rng):
    full = remaining = (1 << len(adj))-1
    candidates = sorted((s for s in subsets(full) if s.bit_count() >= 2*d
                         and peel(adj, s, d) == s), key=lambda s: (s.bit_count(), s))
    blocks = []
    seen = total = overlap = 0
    for s in candidates:
        if s & ~remaining:
            continue
        size = s.bit_count()
        seeds = sum(1 << i for i in rng.sample(list(bits(s)), rng.randint((size+2)//3, size)))
        part = advance(adj, seeds) & s
        assert 3*part.bit_count() >= size and not part & ~remaining
        blocks.append((remaining, s, seeds, part))
        overlap += int(bool(s & seen))
        seen |= s
        total += size
        remaining ^= part
    assert peel(adj, remaining, d) == 0
    assert total <= 3*(full ^ remaining).bit_count()
    return blocks, overlap


def verify(adj, d, rounds, cap, rng):
    """分别用位集和直接枚举检查每次选取清单并行时出现的新顶点。"""
    full = (1 << len(adj))-1
    blocks, overlap = start_lists(adj, d, rng)
    reach = [[p for _, _, _, p in blocks]]
    for _ in range(rounds):
        reach.append([advance(adj, p) for p in reach[-1]])
    labels = [[sum(1 << i for i, p in enumerate(row) if p >> v & 1)
               for v in bits(full)] for row in reach]
    keep = adj.copy()
    high = hit = checks = balls = 0
    for v in bits(full):
        for t in range(rounds):
            witnesses = 0
            for w in bits(adj[v]):
                diff = labels[t][w] & ~labels[t+1][v]
                if diff:
                    assert not witnesses & diff
                    witnesses |= diff & -diff
                    keep[v] &= ~(1 << w)
                    keep[w] &= ~(1 << v)
            if witnesses.bit_count() >= cap:
                high |= 1 << v
            if witnesses.bit_count() >= 2:
                for i, j in combinations(bits(witnesses), 2):
                    seeds = blocks[i][2] | blocks[j][2]
                    assert spread(adj, full, seeds, t+2) >> v & 1
                    hit += 1
    for pick in subsets((1 << len(blocks))-1):
        seeds = generated = 0
        for i in bits(pick):
            seeds |= blocks[i][2]
            generated |= reach[-1][i]
        assert not generated & ~spread(adj, full, seeds, rounds+1)
        checks += 1
    alive = full ^ high
    assert edge_count(adj, alive)-edge_count(keep, alive) <= rounds*(cap-1)*alive.bit_count()
    threshold = d+1
    removed = sizes = 0
    initial = edge_count(keep, alive)
    for i, (u, _, _, p) in enumerate(blocks):
        assert not alive & ~u
        core = peel(keep, alive, threshold)
        removed += edge_count(keep, alive)-edge_count(keep, core)
        base = ball = p & core
        sizes += base.bit_count()
        if base:
            for t in range(rounds):
                enlarged = ball
                for v in bits(ball):
                    enlarged |= keep[v] & core
                assert not enlarged & ~reach[t+1][i]
                assert 2*edge_count(keep, enlarged) >= threshold*ball.bit_count()
                ball = enlarged
            balls += 1
        alive = core ^ base
    assert peel(keep, alive, threshold) == 0
    removed += edge_count(keep, alive)
    assert removed <= (threshold-1)*(full.bit_count()-sizes)
    assert initial <= removed+sizes*max(map(int.bit_count, adj))
    return overlap, hit, checks, balls


def grid(m):
    """按截距和斜率逐条插入，记住已经共同落在一条线上的每对点。"""
    rows = [set() for _ in range(3*m**3)]
    seen = set()
    for s in range(1, m+1):
        for b in range(1, m*m+1):
            line = 2*m**3+(s-1)*m*m+b-1
            points = [(x-1)*2*m*m+s*x+b-1 for x in range(1, m+1)]
            for p in points:
                assert 0 <= p < 2*m**3
                rows[p].add(line)
                rows[line].add(p)
            for pair in combinations(points, 2):
                assert pair not in seen
                seen.add(pair)
    assert sum(map(len, rows)) == 2*m**4
    todo = [v for v, row in enumerate(rows) if 4*len(row) < m]
    while todo:
        v = todo.pop()
        for w in rows[v]:
            rows[w].remove(v)
            if 4*len(rows[w]) < m <= 4*(len(rows[w])+1):
                todo.append(w)
        rows[v].clear()
    assert all(4*len(row) >= m for row in rows if row)
    assert 2*sum(map(len, rows)) >= m**4
    return sum(bool(row) for row in rows)


def main():
    rng = Random(170809)
    graphs = [(n, e) for n in (1, 2, 3) for e in range(1 << (n*n))]
    graphs.extend((n, rng.getrandbits(n*n)) for n in (4, 5) for _ in range(96))
    stats = [0]*4
    count = 0
    for n, e in graphs:
        adj = make_graph(n, e)
        for d in (1, 2):
            for rounds, cap in [(1, 2), (2, 3), (3, 5)]:
                output = verify(adj, d, rounds, cap, rng)
                stats = [x+y for x, y in zip(stats, output, strict=True)]
                count += 1
    assert min(stats) > 0
    print(f"已核验 {count} 组，重复用点的子图 {stats[0]} 个，双编号命中 {stats[1]} 次，"
          f"并行子集 {stats[2]} 组，含起点的余图邻域 {stats[3]} 个。")
    gain = -Q(1, 10000)+Q(9999, 10000)*(Q(3, 4)*Q(299, 100)+Q(1, 4)*Q(2999, 1000))
    assert gain > Q(299, 100)
    assert 3-Q(24, 100)-Q(19, 20)*Q(299, 100) < 0
    assert Q(33, 10)-Q(7, 10)-Q(99, 100)*Q(299, 100) < 0
    power = Q(19, 20)*Q(7, 10)-Q(3, 20)+1
    assert 1-power*Q(7, 10) == -Q(121, 2000)
    assert 1/(1-Q(4, 10)) == Q(5, 3)
    print("已核对递归增益、两类终止费用、删边余量和积分预算。")
    sizes = [grid(m) for m in (8, 9, 12, 15, 16, 20, 24)]
    print("格点例按四分之一门槛剥离后，剩余顶点数依次为", sizes)


if __name__ == "__main__":
    main()
