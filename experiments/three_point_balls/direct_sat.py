"""Generate a direct SAT proof obligation for 11 convex points in R^4.

This implementation has no facet-table input and uses only the standard library.
See note 39 for the geometric argument. Produce one DIMACS file per maximum
edge valence m=3,...,9. Any SAT solver and DRAT proof checker may be used.
"""

import argparse
from itertools import combinations, product
from pathlib import Path

VERTICES = range(11)


def ordered(*vertices):
    return tuple(sorted(vertices))


def formula(m, break_symmetry=True):
    if m not in range(3, 10):
        raise ValueError("maximum edge valence must be in 3..9")
    clauses = []
    last = 0

    def variable():
        nonlocal last
        last += 1
        return last

    def disjunction(terms):
        flag = variable()
        clauses.append([-flag, *terms])
        for x in terms:
            clauses.append([flag, -x])
        return flag

    def parity(i):
        return 1 if i % 2 == 0 else -1

    minor = {f: variable() for f in combinations(VERTICES, 5)}
    cut = {t: variable() for t in combinations(VERTICES, 3)}
    facet = {f: variable() for f in combinations(VERTICES, 4)}

    def sides(f):
        return [parity(sum(i > x for i in f))*minor[ordered(*f, x)]
                for x in VERTICES if x not in f]

    for f, exists in facet.items():
        clauses.append([cut[t] for t in combinations(f, 3)])
        signs = sides(f)
        for x in signs[1:]:
            clauses.extend(([-exists, -signs[0], x], [-exists, signs[0], -x]))
        for t in combinations(f, 3):
            clauses.append([-exists, cut[t]])

    # Both overall signs of a circuit give the same partition.
    for six in combinations(VERTICES, 6):
        orient = [parity(i)*minor[six[:i]+six[i+1:]] for i in range(6)]
        for signs in product((-1, 1), repeat=6):
            if signs[0] < 0:
                continue
            a, b = (tuple(x for x, s in zip(six, signs) if s == v) for v in (1, -1))
            side = min((a, b), key=len)
            f = [s*y for s, y in zip(signs, orient)]
            g = [-x for x in f]
            if len(side) <= 1:
                clauses.extend((f, g))
            elif len(side) == 3:
                for t in (a, b):
                    clauses.extend((f+[-cut[t]], g+[-cut[t]]))
            else:
                for x in VERTICES:
                    if x not in six:
                        c = cut[ordered(*side, x)]
                        clauses.extend((f+[-c], g+[-c]))

    # Forbid all nonzero sign patterns with three equal signed products.
    bad = [s for s in product((1, -1), repeat=6) if s[0]*s[1] == -s[2]*s[3] == s[4]*s[5]]
    for t in cut:
        for a, b, c, d in combinations([v for v in VERTICES if v not in t], 4):
            pairs = ((a,b), (c,d), (a,c), (b,d), (a,d), (b,c))
            ids = [minor[ordered(*t, i, j)] for i, j in pairs]
            for signs in bad:
                clauses.append([x*s for x, s in zip(ids, signs)])

    # Facet iff all other points lie strictly to one side.
    for f, exists in facet.items():
        signs = sides(f)
        clauses.extend(([exists, *signs], [exists]+[-x for x in signs]))

    triangle = {}
    for t in cut:
        found = [facet[ordered(*t, x)] for x in VERTICES if x not in t]
        triangle[t] = disjunction(found)
        # A ridge occurs in zero or two facets.
        for x in found:
            clauses.append([-x]+[y for y in found if y != x])
        for triple in combinations(found, 3):
            clauses.append([-x for x in triple])

    edge = {}
    for e in combinations(VERTICES, 2):
        found = [triangle[ordered(*e, x)] for x in VERTICES if x not in e]
        edge[e] = disjunction(found)
        # Each edge occurs in at least three and at most m triangles.
        for pair in combinations(found, 2):
            clauses.append([-edge[e]]+[x for x in found if x not in pair])
        for too_many in combinations(found, m+1):
            clauses.append([-x for x in too_many])

    for t, chosen in cut.items():
        graph = [edge[e] for e in combinations(t, 2)]
        for x, y in combinations(graph, 2):
            clauses.append([-chosen, x, y])
        clauses.append([-chosen, triangle[t]]+[-x for x in graph])

    for six in combinations(VERTICES, 6):
        orient = [parity(i)*minor[six[:i]+six[i+1:]] for i in range(6)]
        for a, b in combinations(range(6), 2):
            pattern = [x if i in (a,b) else -x for i, x in enumerate(orient)]
            e = edge[six[a], six[b]]
            clauses.extend(([-e, *pattern], [-e]+[-v for v in pattern]))

    # Put a maximum-valence edge first and number its polygonal link in order.
    for i in range(m):
        clauses.append([facet[ordered(0, 1, 2+i, 2+(i+1) % m)]])
    for x, y, z in combinations(range(2, 2+m), 3):
        clauses.append([minor[0, 1, x, y, z]])

    # Label a new vertex via the first known triple that can be extended.
    for j in range(m+2, 11):
        seen = None
        for t in sorted(combinations(range(j), 3), key=lambda a: a[::-1]):
            f = facet[(*t, j)]
            seen = disjunction([f, seen]) if seen else f
            for k in range(j+1, 11):
                clauses.append([-facet[(*t, k)], seen])
        clauses.append([seen])

    if break_symmetry:
        # Relabel the polygon by a rotation or reflection, and optionally
        # swap the edge endpoints. Maximize the truth word lexicographically
        # before labelling the other vertices. This uses only face data.
        def word(start, step, swap):
            bound = m+2
            rim = [2+(start+step*i) % m for i in range(m)]
            order = [swap, 1-swap, rim[0]]
            for k in range(1, m):
                order.append(rim[(k+1)//2] if k % 2 else rim[-(k//2)])
            result = []
            for depth in range(4, bound+1):
                for relation, size in ((facet, 4), (triangle, 3), (edge, 2)):
                    for prefix in combinations(order[:depth-1], size-1):
                        result.append(relation[ordered(*prefix, order[depth-1])])
            return result

        base = word(0, 1, 0)
        for start, step, swap in product(range(m), (-1, 1), (0, 1)):
            equal = None
            for x, y in zip(base, word(start, step, swap)):
                if x == y:
                    continue
                guard = [-equal] if equal else []
                clauses.append([*guard, x, -y])
                # Equality so far forces the next guard on when x == y.
                # After a strict win the remaining guards may all be false.
                equal = variable()
                clauses.extend(([*guard, -x, -y, equal], [*guard, x, y, equal]))

    return last, clauses


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("valence", type=int, choices=range(3, 10))
    parser.add_argument("output", type=Path)
    parser.add_argument("--plain", action="store_true",
                        help="do not compare the polygon's dihedral orderings")
    args = parser.parse_args()
    last, clauses = formula(args.valence, break_symmetry=not args.plain)
    with args.output.open("w", encoding="ascii", newline="\n") as output:
        print("p cnf", last, len(clauses), file=output)
        for clause in clauses:
            print(*clause, 0, file=output)
    print(f"m={args.valence}: {last} variables, {len(clauses)} clauses")


if __name__ == "__main__":
    main()
