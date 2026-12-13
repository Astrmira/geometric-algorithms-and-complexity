"""Grouped switch paths, layout tests and conditional counts from note 100."""

from collections import Counter
from itertools import combinations, product
from math import prod

from permuted_paths import require, switch


def parts(d):
    for m in range(1 << (d-1)):
        yield [0] + [i+1 for i in range(d-1) if m >> i & 1] + [d]


def row(a, t, step):
    return a-a % step+t % step


def grouped(states, sizes):
    n = sizes[-1]
    pos = [{v: i for i, v in enumerate(s)} for s in states]
    routes = {(a, t): [s[row(a, t, z)] for s, z in zip(states, sizes, strict=True)]
              for a, t in product(range(n), repeat=2)}
    switches = edges = paths = 0
    for mask in range(1, 1 << n):
        kept = {v for v in range(n) if mask >> v & 1}
        layout = [{pos[i][v] for v in kept} for i in range(len(sizes))]
        for cuts in parts(len(states)-1):
            available, graph = set(), []
            for low, high in zip(cuts, cuts[1:]):
                arcs = set()
                for x, y in combinations(sorted(kept), 2):
                    p, q = pos[low][x], pos[high][y]
                    if p // sizes[high] != q // sizes[high] or p % sizes[low] != q % sizes[low]:
                        continue
                    interior = range(low+1, high)
                    via_layout = all(
                        row(p, q, sizes[i]) not in layout[i]
                        or pos[high][x] % sizes[i] == q % sizes[i]
                        or pos[low][y] // sizes[i] == p // sizes[i] for i in interior)
                    actual = all(routes[x, pos[-1][y]][i] not in kept-{x, y} for i in interior)
                    require(via_layout == actual, "wrong interior occupancy")
                    if actual:
                        arcs.add((x, y))
                    edges += 1
                graph.append(arcs)
            for (a, t), r in routes.items():
                chain = [r[i] for i in cuts]
                if all(x in kept for x in chain) and all(
                        x == y or (x, y) in g for x, y, g in zip(chain, chain[1:], graph)):
                    require({v for v in r if v in kept and v >= a} == set(chain), "extra hit")
                    available.add(sum(1 << v for v in set(chain)))
                    paths += 1
            sub = mask
            while sub:
                score = {v: 1 for v in kept if sub >> v & 1}
                for arcs in graph:
                    prev = score.copy()
                    for x, y in arcs:
                        if x in prev and y in prev:
                            score[y] = max(score[y], 1+prev[x])
                expected = max(v.bit_count() for v in available if sub & v == v)
                require(max(score.values()) == expected, "grouped longest path")
                switches += 1
                sub = (sub-1) & mask
    return edges, paths, switches


def networks():
    sizes = [1, 2, 4, 8]
    masks = (0b00000011, 0b01011001, 0b11110111, 0b11111111)
    laws = {m: Counter() for m in masks}
    for n in range(4096):
        bits = iter((n >> i) & 1 for i in range(12))
        states = [list(range(8))]
        for p in range(3):
            s, _ = switch(states[-1], sizes, p, lambda a: a[::-1] if next(bits) else a)
            states.append(s)
        if n in (53, 735, 3034):
            print(n, "arcs tested, routes, subsets:", grouped(states, sizes))
        for m, counts in laws.items():
            layout = tuple(tuple(m >> v & 1 for v in s) for s in states)
            counts[layout] += 1
    checks = 0
    for counts in laws.values():
        for layout, count in counts.items():
            factors = []
            for l, z in enumerate(sizes[:-1]):
                for base, low in product(range(0, 8, 2*z), range(z)):
                    a = base+low
                    factors.append(2 if layout[l][a] == layout[l][a+z] else 1)
            require(prod(factors) == count, "layout did not factor by switch")
            checks += 1
    print("distinct layouts:", checks)


if __name__ == "__main__":
    networks()
