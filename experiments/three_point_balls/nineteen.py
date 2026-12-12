"""Exact optima on four nested samples for note 57. Standard library only."""

from fractions import Fraction
from itertools import combinations
from math import comb

from lower import dot, require, trace, witnesses


SITES = (
    (393, -287, 4), (-322, 200, 251), (-119, 1319, 139), (195, 198, -399),
    (279, -162, 136), (139, 112, 147), (344, 257, -547), (-193, -14, -56),
    (-265, -18, 13), (-90, 25, -139), (-2205, -927, 988), (124, 117, -345),
    (107, 361, -90), (884, -923, 117), (-38, 83, -125), (143, 99, 147),
    (361, -155, -391), (319, -214, 98), (-53, -62, 39),
)
DELETE = (3, 8, 10)
HOLES = (2, 4, 7, 12, 16)

# Positive indices are two sites that cannot occur in an open ball avoiding
# all negative indices. These four pairs meet every triple on HOLES.
BLOCKERS = (
    {4: 410679, 5: -50858, 7: 195990, 17: -266511, 18: -289300},
    {0: -1080, 4: 6121, 5: -2982, 12: 1000, 17: -3059},
    {2: 79422, 6: -278197, 9: -60673, 16: 403012, 17: -143564},
    {1: -342707, 7: 1413337, 9: -1348111, 12: 356115, 14: -78634},
)

# A three-block uses its triple with multiplicity three. A four-block uses
# all four of its triples once. In both cases every site has total load three.
PARTITIONS = {
    16: ((0, 2, 4, 6), (1, 5, 12), (7, 9, 14), (11, 15, 16), (13, 17, 18)),
    17: ((0, 2, 4, 6), (1, 5, 10, 13), (7, 9, 11), (12, 14, 15), (16, 17, 18)),
    18: ((0, 2, 4), (1, 5, 8), (6, 7, 10), (9, 11, 16), (12, 14, 15), (13, 17, 18)),
    19: ((0, 2, 4, 6), (1, 5, 8), (3, 7, 9), (10, 11, 16), (12, 14, 15), (13, 17, 18)),
}


def continuous_upper(active):
    omitted = set(HOLES)
    selected = set(active)-omitted
    require(omitted <= set(active) and len(omitted) == 5, "wrong omission")
    forced = []
    for weights in BLOCKERS:
        pos = {i for i, w in weights.items() if w > 0}
        neg = {i for i, w in weights.items() if w < 0}
        require(len(pos) == 2 and pos <= omitted and neg <= selected, "wrong support")
        require(sum(weights.values()) == 0, "unbalanced masses")
        for axis in range(3):
            require(sum(w*SITES[i][axis] for i, w in weights.items()) == 0,
                    "unbalanced first moments")
        require(sum(w*dot(SITES[i], SITES[i]) for i, w in weights.items()) > 0,
                "wrong norm order")
        forced.append(pos)
    for triple in combinations(HOLES, 3):
        require(any(pair <= set(triple) for pair in forced), f"missing blocker: {triple}")
    return len(selected)


def verify():
    require(len(set(SITES)) == len(SITES) == 19, "need nineteen distinct sites")
    balls = witnesses(SITES, 3)
    require(len(balls) == 272, "unexpected number of witnesses")
    for n, blocks in PARTITIONS.items():
        active = tuple(i for i in range(19) if i not in DELETE[:19-n])
        sample = tuple(SITES[i] for i in active)
        triples = set()
        for ball in balls.values():
            hit = trace(ball, sample)
            if len(hit) == 3:
                triples.add(tuple(active[i] for i in hit))
        for six in combinations(active, 6):
            require(any(t in triples for t in combinations(six, 3)), f"free six-set: {six}")
        tau = continuous_upper(active)
        require(tau == n-5, "upper and lower bounds differ")
        require(sorted(i for block in blocks for i in block) == list(active), "not a partition")
        for block in blocks:
            require(len(block) in (3, 4), "wrong block size")
            require(all(triple in triples for triple in combinations(block, 3)), "absent trace")
        print(f"N={n}: {len(triples)} strict triples, {comb(n, 6)} six-sets, "
              f"tau={tau}, LP={Fraction(n, 3)}, gap={Fraction(3*tau, n)}")


if __name__ == "__main__":
    verify()
