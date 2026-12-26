"""核验最小稠密子图的选取顺序、双向删边、普通距离传播和并行调度。"""

from fractions import Fraction as Q
from random import Random

from closure_labels_and_slow_growth import advance, bits, edge_count, make_graph


def peel(adj, mask, d):
    while True:
        next_mask = sum(1 << i for i in bits(mask) if (adj[i] & mask).bit_count() >= d)
        if next_mask == mask:
            return mask
        mask = next_mask


def ordered(adj, mask, d):
    """枚举短表，按基数再按二进制编号排序。"""
    good = []
    sub = mask
    while sub:
        if sub.bit_count() >= 2*d and peel(adj, sub, d) == sub:
            good.append(sub)
        sub = (sub-1) & mask
    good.sort(key=lambda x: (x.bit_count(), x))
    out = []
    for s in good:
        if s & mask == s:
            out.append(s)
            mask ^= s
    assert peel(adj, mask, d) == 0
    return out


def spread(adj, mask, known, rounds):
    for _ in range(rounds):
        known = advance(adj, known) & mask
    return known


def verify_pruning(adj, d, rounds, cap):
    full = (1 << len(adj))-1
    groups = ordered(adj, full, d)
    reach = [groups]
    for _ in range(rounds):
        reach.append([advance(adj, g) for g in reach[-1]])
    labels = [[{k for k, s in enumerate(row) if s >> i & 1}
               for i in range(len(adj))] for row in reach]
    erased = [0]*len(adj)
    effective = 0
    alive = full
    for i in bits(full):
        if len(labels[-1][i]) >= cap:
            alive ^= 1 << i
        for t in range(rounds):
            requests = set()
            for j in bits(adj[i]):
                need = labels[t][j] - labels[t+1][i]
                if need:
                    k = min(need)
                    assert k not in requests
                    requests.add(k)
                    erased[i] |= 1 << j
                    erased[j] |= 1 << i
                    effective += 1
            if len(requests) >= cap:
                alive &= ~(1 << i)
    pruned = [row & ~removed & alive for row, removed in zip(adj, erased, strict=True)]
    members, balls, removed_edges = 0, 0, 0
    edges0 = edge_count(pruned, alive)
    for i, s in enumerate(groups):
        rem = peel(pruned, alive, d)
        removed_edges += edge_count(pruned, alive)-edge_count(pruned, rem)
        base = s & rem
        ball = base
        if base:
            for t in range(rounds+1):
                assert ball & ~reach[t][i] == 0
                if t == rounds:
                    break
                near = ball
                for v in bits(ball):
                    near |= pruned[v] & rem
                assert 2*edge_count(pruned, near) >= d*ball.bit_count()
                ball = near
            members += ball.bit_count()
            balls += 1
        alive = rem & ~s
        removed_edges += edge_count(pruned, rem)-edge_count(pruned, alive)
    assert peel(pruned, alive, d) == 0
    assert removed_edges+edge_count(pruned, alive) == edges0
    assert members <= sum(len(z) for z in labels[-1] if len(z) < cap)
    return effective, balls, members


def check_parallel(adj, rng):
    """先按批次顺序安排，再从全部内层起点并行执行和补做普通轮。"""
    full = (1 << len(adj))-1
    missing = full
    batches = []
    seeds = skipped = 0
    while missing:
        if rng.randrange(2):
            after = full & ~advance(adj, full ^ missing)
            if after != missing:
                skipped += 1
                missing = after
                continue
        d = rng.choice([1, 2])
        groups = ordered(adj, missing, d)
        if groups:
            block = groups[rng.randrange(len(groups))]
        else:
            block = missing & -missing
        turns = rng.randrange(1, 4)
        active = spread(adj, missing, block, turns)
        batches.append((missing, block, turns, active))
        seeds |= block
        missing &= ~active
    known = spread(adj, full, seeds, max(b[2] for b in batches))
    for _, _, _, paid in batches:
        assert paid & ~known == 0
    assert spread(adj, full, known, skipped) == full
    return len(batches), skipped


def main():
    rng = Random(1704)
    tests = 0
    counts = [0]*5
    for n, masks in ((3, range(512)), (4, [rng.getrandbits(16) for _ in range(140)]),
                     (5, [rng.getrandbits(25) for _ in range(80)])):
        for mask in masks:
            graph = make_graph(n, mask)
            for d in (1, 2):
                a = verify_pruning(graph, d, 1+rng.randrange(4), 2+rng.randrange(4))
                b = check_parallel(graph, rng)
                for i, num in enumerate(a+b):
                    counts[i] += num
                tests += 1
    assert min(counts) > 0
    assert Q(7, 4)*Q(5, 8)-1 == Q(3, 32)
    # 目标覆盖率和编号数各用一次度数比例，再计四分之三次幂和子问题的三次方。
    price = (2+Q(3, 4)+3*Q(3, 4))*Q(1, 8)
    assert price == Q(5, 8) and 1/(1-price) == Q(8, 3)
    assert Q(1, 2)*(Q(1, 10)-Q(1, 128)) > Q(1, 25)
    print("最小子图与删边核验组合数", tests)
    print("有效入边、非空起步块、邻域成员总数", *counts[:3])
    print("并行批数、后置普通轮数", *counts[3:])
    print("最低编号数幂、累计成本积分及保留比例通过")


if __name__ == "__main__":
    main()
