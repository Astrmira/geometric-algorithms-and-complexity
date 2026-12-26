"""核验小稠密集的停层规则、按边端收费、补点、局部传播及消元指数。"""

from fractions import Fraction as Q
from random import Random

from closure_labels_and_slow_growth import advance, bits, edge_count, make_graph
from ordered_cores_and_label_growth import peel, spread


def subsets(mask):
    current = mask
    while current:
        yield current
        current = (current-1) & mask


def volume(adj, block, part):
    return sum((adj[i] & block).bit_count() for i in bits(part))


def process(adj, a, b, cap, threshold):
    """停层后用原图数相接边，未停时按实际余图计费。"""
    full = (1 << len(adj))-1
    initial = peel(adj, full, a)
    if not initial:
        return (0,)*7
    n = initial.bit_count()
    e = edge_count(adj, initial)
    choices = sorted((s for s in subsets(initial) if s.bit_count() <= cap
                      and all((adj[i] & s).bit_count() >= b for i in bits(s))),
                     key=lambda s: (s.bit_count(), s))
    used = 0
    for sub in choices:
        if sub & used:
            continue
        assert a*used.bit_count() < 2*threshold
        used |= sub
        charge = e-edge_count(adj, initial ^ used)
        assert charge == volume(adj, initial, used)-edge_count(adj, used)
        if charge >= threshold:
            assert a*(used.bit_count()-cap) < 2*threshold
            assert volume(adj, initial, used) >= threshold
            return 1, 0, 0, 0, 0, 0, 0

    remaining = initial ^ used
    removed = e-edge_count(adj, remaining)
    assert removed < threshold
    assert not any(s & remaining == s for s in choices)
    for s in subsets(remaining):
        if s.bit_count() <= cap:
            assert edge_count(adj, s) < b*s.bit_count()
    stack = [remaining]
    paid = [0]*len(adj)
    leaf_edges = peeled = split = total_cost = 0
    leaves = cuts = trials = adds = balls = 0
    while stack:
        before = stack.pop()
        block = peel(adj, before, a)
        loss = edge_count(adj, before)-edge_count(adj, block)
        assert loss <= a*(before ^ block).bit_count()
        peeled += loss
        if not block:
            continue
        assert block.bit_count() > cap
        vol = 2*edge_count(adj, block)
        for s in subsets(block):
            if 2*s.bit_count() > block.bit_count():
                continue
            side = volume(adj, block, s)
            cross = side-2*edge_count(adj, s)
            if 2*cross < min(side, vol-side):
                split += cross
                total_cost += side
                cuts += 1
                for i in bits(s):
                    paid[i] += 1
                    assert 2**paid[i] * s.bit_count() <= n
                stack.extend((s, block ^ s))
                break
        else:
            leaves += 1
            leaf_edges += vol//2
            for known in subsets(block):
                if known == block:
                    continue
                value = volume(adj, block, known)
                cross = value-2*edge_count(adj, known)
                assert 2*cross >= min(value, vol-value)
                nxt = advance(adj, known) & block
                assert volume(adj, block, nxt ^ known) >= cross-(block ^ known).bit_count()
                rest = block ^ spread(adj, block, known, 2)
                assert spread(adj, block, known | rest, 2) == block
                trials += 1
                adds += rest.bit_count()
            for i in bits(block):
                reach = 1 << i
                while reach.bit_count() <= cap:
                    wide = reach
                    for j in bits(reach):
                        wide |= adj[j] & block
                    assert a*reach.bit_count() <= 2*edge_count(adj, wide)
                    if wide.bit_count() <= cap:
                        assert a*reach.bit_count() < 2*b*wide.bit_count()
                    balls += 1
                    if wide == reach:
                        break
                    reach = wide

    assert e == removed+peeled+split+leaf_edges
    assert 2*split <= total_cost
    assert total_cost <= sum((adj[i] & initial).bit_count()*paid[i] for i in bits(initial))
    return 0, int(bool(used)), leaves, cuts, trials, adds, balls


def exponents():
    a, b, cap = Q(99, 100), Q(19, 20), Q(1, 4)
    target, jump, d = Q(3, 4), Q(11, 10), Q(299, 100)
    first = 3-max(0, min(a-target, cap))-b*d
    second = 3*jump-target-a*d
    assert first == -Q(161, 2000)
    assert max(first, second) < -Q(7, 100) < -jump/20
    assert a-b > Q(1, 50) and b+cap == Q(6, 5)
    assert (1+3)*Q(1, 8)+cap == Q(3, 4) < 1-Q(1, 20)
    return first, second


def main():
    rng = Random(1706)
    data = [(3, s) for s in range(1 << 9)]
    data += [(size, rng.getrandbits(size*size)) for size in (4, 5) for _ in range(70)]
    # 两个四圈以一条边连接，可分别触发停层与稀疏割。
    data.append((4, 0b1100110000110111))
    counts = [0]*7
    trials = 0
    for size, edges in data:
        adj = make_graph(size, edges)
        assert sum(1 for _ in subsets((1 << (2*size))-1)) == 2**(2*size)-1
        for params in ((1, 1, 2, 3), (1, 1, 2, 100), (2, 2, 3, 5),
                       (2, 2, 4, 5), (2, 2, 4, 100), (3, 2, 4, 8)):
            trials += 1
            for j, value in enumerate(process(adj, *params)):
                counts[j] += value
    assert min(counts) > 0
    print("小图与门槛组合、提前停层、永久删集、普通块、稀疏割", trials, *counts[:4])
    print("补点核验、补入顶点、邻域计数", *counts[4:])
    print("终块与小子块的种子费用指数", *exponents())


if __name__ == "__main__":
    main()
