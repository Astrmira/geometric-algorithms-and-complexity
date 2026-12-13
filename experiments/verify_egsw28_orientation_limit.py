"""Check all assignments of the 54 tangent tests in note 58. Standard library."""

from csv import reader
from fractions import Fraction
from itertools import combinations
from pathlib import Path

from verify_egsw28_all_m import HEADS, base_sites, require, sq, tangent_disk


def center_allowed(pts, i, payload, sign):
    """Eliminate y, then test strict upper and lower bounds on x.

    Every inequality is a*x + b*y + d < 0. The reference site i lies on
    the circle. Exactly the six sites of payload must be strictly inside.
    """
    low, high, along = [], [], [(-sign, 0)]
    p = pts[i]
    for k, q in enumerate(pts):
        if k == i:
            continue
        s = 1 if k in payload else -1
        a = 2*s*(p[0]-q[0])
        b = 2*s*(p[1]-q[1])
        d = s*(sq(q)-sq(p))
        if b == 0:
            along.append((a, d))
        elif b < 0:
            low.append((a, b, d))
        else:
            high.append((a, b, d))
    for u, v, w in low:
        for a, b, d in high:
            along.append((u*b-v*a, w*b-v*d))
    if any(a == 0 and d >= 0 for a, d in along):
        return False
    left = max((Fraction(-d, a) for a, d in along if a < 0), default=None)
    right = min((Fraction(-d, a) for a, d in along if a > 0), default=None)
    return left is None or right is None or left < right


def sets_and_signs():
    pts = base_sites()
    require(len(pts) == len(HEADS) == 28, "base sites")
    sets, signs = {}, {}
    for i, heads in enumerate(HEADS):
        for j in heads:
            require(i != j and (i, j) not in sets, "duplicate edge")
            seven = tangent_disk(pts, i, j)[2] | {i}
            require(j in seven and len(seven) == 7, "critical support")
            for x, y in ((i, j), (j, i)):
                payload = seven - {x}
                sets[x, y] = payload
                possible = {s for s in (-1, 1) if center_allowed(pts, x, payload, s)}
                require(possible, "empty region")
                signs.setdefault(payload, set()).update(possible)
    require(len(sets) == 108 and len(signs) == 72, "wrong table size")
    # Membership of each index changes at most once on an affine line.
    for i in range(28):
        family = [sets[i, j] for j in range(28) if (i, j) in sets]
        for a, b, c in combinations(family, 3):
            for x, y, z in ((a, b, c), (b, c, a), (c, a, b)):
                require(not (x & z <= y <= x | z), "possible middle region")
    return sets, signs


def charts(signs):
    path = Path(__file__).with_name("egsw28_balanced_covers.csv")
    with path.open(encoding="ascii", newline="") as stream:
        rows = reader(stream)
        columns = [frozenset(map(int, key.split("-"))) for key in next(rows)]
        require(len(columns) == len(signs) and set(columns) == set(signs), "header")
        claims = [0]*len(columns)
        count = 0
        for row in rows:
            weights = list(map(int, row))
            require(len(weights) == len(columns) and min(weights) >= 0, "weights")
            total = sum(weights)
            require(total > 0, "empty certificate")
            loads = [0]*28
            sides = {-1: 0, 1: 0}
            for i, (group, w) in enumerate(zip(columns, weights, strict=True)):
                if not w:
                    continue
                claims[i] |= 1 << count
                for v in group:
                    loads[v] += w
                for s in sides:
                    if signs[group] == {s}:
                        sides[s] += w
            require(all(14*x == 3*total for x in loads), "unbalanced label")
            require(all(14*x >= 3*total for x in sides.values()), "unbalanced sign")
            count += 1
    return {s: i for i, s in enumerate(columns)}, claims, count


def bits(mask):
    while mask:
        low = mask & -mask
        yield low.bit_length()-1
        mask ^= low


def assignments(table):
    """Assign the unresolved pairs at one vertex, keeping the exact unused slots."""
    neighbors = [sum(1 << j for j in range(28) if (i, j) in table) for i in range(28)]
    slots = [2]*28

    def enumerate_from(remaining, spare, present):
        if remaining == 0:
            yield present
            return
        # Prefer a forced vertex. Empty slots must force all of its edges away.
        i = min(bits(remaining), key=lambda v:
                (-1 if not slots[v] else (neighbors[v] & remaining).bit_count()-slots[v]))
        rest = remaining ^ (1 << i)
        incident = neighbors[i] & rest
        need = slots[i]
        for size in range(max(0, need-spare), min(need, incident.bit_count())+1):
            for inward in combinations(bits(incident), size):
                outward = incident ^ sum(1 << j for j in inward)
                if any(not slots[j] for j in bits(outward)):
                    continue
                new = present
                for j in inward:
                    new |= 1 << table[i, j]
                for j in bits(outward):
                    slots[j] -= 1
                    new |= 1 << table[j, i]
                yield from enumerate_from(rest, spare-need+size, new)
                for j in bits(outward):
                    slots[j] += 1

    yield from enumerate_from((1 << 28)-1, 56-len(table)//2, 0)


def verify():
    sets, signs = sets_and_signs()
    indices, claims, count = charts(signs)
    table = {e: indices[y] for e, y in sets.items()}
    whole = (1 << len(indices))-1
    valid = (1 << count)-1
    total = 0
    for present in assignments(table):
        usable = valid
        for i in bits(whole ^ present):
            usable &= ~claims[i]
        require(usable != 0, "no compatible balanced certificate")
        total += 1
    require(total == 186820, "unexpected orientation count")
    print(f"{len(sets)//2} edges, {len(indices)} payloads, {count} balanced certificates")
    print(f"{total} assignments checked, all have a compatible certificate")


if __name__ == "__main__":
    verify()
